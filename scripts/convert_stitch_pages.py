#!/usr/bin/env python3
"""Convert approved Stitch screen HTML into React page components."""

from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "reference" / "stitch_enterprise_intelligence_hub_website"
OUT = ROOT / "src" / "pages"

PAGES = [
    ("ei_m01_homepage", "HomePage"),
    ("ei_u01_understand_enterprise_intelligence", "UnderstandEIPage"),
    ("ei_s01_the_science_behind_enterprise_intelligence_mvp", "ScienceBehindEIPage"),
    ("ei_e01_enterprise_intelligence_engineering", "EngineerEIPage"),
    ("ei_e02_structured_context_engineering", "StructuredContextEngineeringPage"),
    ("ei_p01_people_transformation", "PeopleTransformationPage"),
    ("ei_c01_start_a_conversation", "StartConversationPage"),
    ("ei_i01_insights", "InsightsPage"),
]

VOID = {
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
}

BOOLEAN = {
    "checked", "disabled", "readonly", "required", "hidden", "open",
    "selected", "multiple", "controls", "autoplay", "loop", "muted",
    "playsinline", "novalidate", "nomodule", "reversed", "allowfullscreen",
    "default", "inert", "itemscope",
}

SPECIAL = {
    "class": "className",
    "for": "htmlFor",
    "tabindex": "tabIndex",
    "autocomplete": "autoComplete",
    "maxlength": "maxLength",
    "minlength": "minLength",
    "readonly": "readOnly",
    "novalidate": "noValidate",
    "colspan": "colSpan",
    "rowspan": "rowSpan",
    "rowspan": "rowSpan",
    "viewbox": "viewBox",
    "preserveaspectratio": "preserveAspectRatio",
    "playsinline": "playsInline",
    "autoplay": "autoPlay",
    "crossorigin": "crossOrigin",
    "srcset": "srcSet",
    "datetime": "dateTime",
    "enctype": "encType",
    "inputmode": "inputMode",
    "formnovalidate": "formNoValidate",
    "xlink:href": "xlinkHref",
    "xmlns:xlink": "xmlnsXlink",
    "xml:space": "xmlSpace",
    "accept-charset": "acceptCharset",
    "http-equiv": "httpEquiv",
    "accent-height": "accentHeight",
    "alignment-baseline": "alignmentBaseline",
    "arabic-form": "arabicForm",
    "baseline-shift": "baselineShift",
    "cap-height": "capHeight",
    "clip-path": "clipPath",
    "clip-rule": "clipRule",
    "color-interpolation": "colorInterpolation",
    "color-interpolation-filters": "colorInterpolationFilters",
    "dominant-baseline": "dominantBaseline",
    "enable-background": "enableBackground",
    "fill-opacity": "fillOpacity",
    "fill-rule": "fillRule",
    "flood-color": "floodColor",
    "flood-opacity": "floodOpacity",
    "font-family": "fontFamily",
    "font-size": "fontSize",
    "font-stretch": "fontStretch",
    "font-style": "fontStyle",
    "font-variant": "fontVariant",
    "font-weight": "fontWeight",
    "glyph-name": "glyphName",
    "glyph-orientation-horizontal": "glyphOrientationHorizontal",
    "glyph-orientation-vertical": "glyphOrientationVertical",
    "horiz-adv-x": "horizAdvX",
    "horiz-origin-x": "horizOriginX",
    "image-rendering": "imageRendering",
    "letter-spacing": "letterSpacing",
    "lighting-color": "lightingColor",
    "marker-end": "markerEnd",
    "marker-mid": "markerMid",
    "marker-start": "markerStart",
    "overline-position": "overlinePosition",
    "overline-thickness": "overlineThickness",
    "paint-order": "paintOrder",
    "panose-1": "panose1",
    "pointer-events": "pointerEvents",
    "rendering-intent": "renderingIntent",
    "shape-rendering": "shapeRendering",
    "stop-color": "stopColor",
    "stop-opacity": "stopOpacity",
    "strikethrough-position": "strikethroughPosition",
    "strikethrough-thickness": "strikethroughThickness",
    "stroke-dasharray": "strokeDasharray",
    "stroke-dashoffset": "strokeDashoffset",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "stroke-miterlimit": "strokeMiterlimit",
    "stroke-opacity": "strokeOpacity",
    "stroke-width": "strokeWidth",
    "text-anchor": "textAnchor",
    "text-decoration": "textDecoration",
    "text-rendering": "textRendering",
    "underline-position": "underlinePosition",
    "underline-thickness": "underlineThickness",
    "unicode-bidi": "unicodeBidi",
    "unicode-range": "unicodeRange",
    "units-per-em": "unitsPerEm",
    "v-alphabetic": "vAlphabetic",
    "v-hanging": "vHanging",
    "v-ideographic": "vIdeographic",
    "v-mathematical": "vMathematical",
    "vector-effect": "vectorEffect",
    "vert-adv-y": "vertAdvY",
    "vert-origin-x": "vertOriginX",
    "vert-origin-y": "vertOriginY",
    "word-spacing": "wordSpacing",
    "writing-mode": "writingMode",
    "x-height": "xHeight",
}

DROP_EXACT = {
    "data-route",
    "data-status",
    "data-component-id",
    "data-component-type",
    "data-component-variant",
    "data-design-text-token",
    "data-stitch-vh",
}


def jsx_name(name):
    if name in SPECIAL:
        return SPECIAL[name]
    if name.startswith("aria-") or name.startswith("data-") or name.startswith("xmlns"):
        return name
    if "-" in name:
        parts = name.split("-")
        return parts[0] + "".join(part.capitalize() for part in parts[1:])
    return name


def escape_attr(value):
    return (
        value.replace("&", "&amp;")
        .replace('"', "&quot;")
        .replace("<", "&lt;")
        .replace("{", "&#123;")
        .replace("}", "&#125;")
    )


def escape_text(value):
    return (
        value.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace("{", "&#123;")
        .replace("}", "&#125;")
    )


class JsxParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = {"type": "el", "tag": "fragment", "attrs": [], "children": []}
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = {"type": "el", "tag": tag, "attrs": attrs, "children": []}
        self.stack[-1]["children"].append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        node = {"type": "el", "tag": tag, "attrs": attrs, "children": []}
        self.stack[-1]["children"].append(node)

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index]["tag"] == tag:
                del self.stack[index:]
                return

    def handle_data(self, data):
        if data:
            self.stack[-1]["children"].append({"type": "text", "text": data})


def should_drop(name):
    return name in DROP_EXACT or name.startswith("data-design-")


def render(node):
    if node["type"] == "text":
        return escape_text(node["text"])

    if node["tag"] == "fragment":
        return "".join(render(child) for child in node["children"])

    attrs = node["attrs"]
    href = None
    for key, value in attrs:
        if key == "href":
            href = value
    use_link = (
        node["tag"] == "a"
        and isinstance(href, str)
        and href.startswith("/")
        and not href.startswith("//")
    )
    tag = "Link" if use_link else node["tag"]
    parts = []
    for key, value in attrs:
        if should_drop(key):
            continue
        if use_link and key == "href":
            parts.append(f'to="{escape_attr(href)}"')
            continue
        name = jsx_name(key)
        if value is None:
            if key == "value":
                parts.append(f'{name}=""')
            elif key in BOOLEAN:
                parts.append(name)
            else:
                parts.append(f'{name}=""')
        else:
            parts.append(f'{name}="{escape_attr(value)}"')

    attr_text = (" " + " ".join(parts)) if parts else ""
    children = "".join(render(child) for child in node["children"])
    if node["tag"] in VOID:
        return f"<{tag}{attr_text} />"
    return f"<{tag}{attr_text}>{children}</{tag}>"


def convert(folder, component):
    html = (SOURCE / folder / "code.html").read_text(encoding="utf-8")
    start = html.find("<main")
    end = html.rfind("</main>")
    if start < 0 or end < 0:
        raise SystemExit(f"No main element in {folder}")
    fragment = html[start:end + len("</main>")]
    parser = JsxParser()
    parser.feed(fragment)
    parser.close()
    jsx = render(parser.root).strip()
    extra_import = ""
    if component == "StartConversationPage":
        jsx = jsx.replace(
            "<form ",
            "<form onSubmit={handleEnquirySubmit} ",
            1,
        )
        extra_import = 'import { handleEnquirySubmit } from "../services/enquiryForm";\n'
    contents = (
        "import { Link } from 'react-router-dom';\n"
        f"{extra_import}\n"
        f"export default function {component}() {{\n"
        "  return (\n"
        f"    {jsx}\n"
        "  );\n"
        "}\n"
    )
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{component}.jsx").write_text(contents, encoding="utf-8")
    print(f"wrote {component}.jsx ({len(contents)} bytes)")


if __name__ == "__main__":
    for folder, component in PAGES:
        convert(folder, component)

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PAGE_META = {
  "/": {
    title: "Enterprise Intelligence Hub | EI First. AI Next.",
    description:
      "EIH helps organisations make the knowledge already embedded in their people, processes and systems structured, accessible and usable by both people and AI.",
  },
  "/understand-ei": {
    title: "Understand Enterprise Intelligence | Enterprise Intelligence Hub",
    description:
      "Organisations accumulate valuable knowledge throughout their operations. Enterprise Intelligence makes that organisational knowledge structured, connected and usable.",
  },
  "/science-behind-ei": {
    title: "The Science Behind Enterprise Intelligence | Enterprise Intelligence Hub",
    description:
      "AI can reason, generate and automate. Applying those capabilities to a complex organisation requires an understanding that must be engineered.",
  },
  "/engineer-ei": {
    title: "Enterprise Intelligence Engineering | Enterprise Intelligence Hub",
    description:
      "EIH helps discover, structure and operationalise organisational knowledge as Enterprise Intelligence.",
  },
  "/structured-context-engineering": {
    title: "Structured Context Engineering | Enterprise Intelligence Hub",
    description:
      "Structured Context Engineering transforms fragmented organisational knowledge into structured, connected, governed and reusable context.",
  },
  "/people-transformation": {
    title: "People Transformation | Enterprise Intelligence Hub",
    description:
      "EIH helps organisations develop the systems thinking, modelling and engineering capability required for dependable AI-enabled systems.",
  },
  "/insights": {
    title: "Insights | Enterprise Intelligence Hub",
    description:
      "Perspectives, engineering principles and practical frameworks for organisations navigating Enterprise Intelligence, people and Artificial Intelligence.",
  },
  "/insights/videos": {
    title: "Video Library | Enterprise Intelligence Hub",
    description:
      "Executive briefings and technical walkthroughs exploring Enterprise Intelligence, structured context engineering, systems thinking and dependable AI adoption.",
  },
  "/start-a-conversation": {
    title: "Start a Conversation | Enterprise Intelligence Hub",
    description:
      "Tell us about your organisation and the Enterprise Intelligence or AI questions you want to explore. The enquiry backend is not yet connected.",
  },
  "/insights/videos/watch": {
    title: "Video Briefing | Enterprise Intelligence Hub",
    description: "An Enterprise Intelligence Hub video briefing.",
  },
};

export default function PageMeta() {
  const location = useLocation();
  const path = location.pathname;
  const meta = PAGE_META[path] || {
    title: "Page not found | Enterprise Intelligence Hub",
    description: "The requested Enterprise Intelligence Hub page could not be found.",
  };

  useEffect(() => {
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", meta.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", `${window.location.origin}${path}${location.search}`);
    }
  }, [meta.title, meta.description, path, location.search]);

  return null;
}

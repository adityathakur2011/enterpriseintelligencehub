export const VIDEO_CATEGORIES = [
  "Enterprise Intelligence",
  "The Science Behind EI",
  "Enterprise Intelligence Engineering",
  "Structured Context Engineering",
  "People Transformation",
  "AI & Agentic Systems",
];

/**
 * Illustrative catalogue from the approved video screens.
 * Playback URLs are placeholders until S3 or CloudFront paths are returned by the API.
 * Replace this module by setting VITE_VIDEO_API_BASE_URL. Do not treat these records as production assets.
 */
export const mockVideos = [
  {
    videoId: "vid-001",
    slug: "the-enterprise-intelligence-gap",
    title: "Closing the Enterprise Intelligence Gap",
    description:
      "Why acquiring Artificial Intelligence outpaces organisational readiness when domain rules, semantics and operational experience remain fragmented.",
    category: "Enterprise Intelligence",
    tags: ["Enterprise Intelligence", "AI Readiness", "Knowledge Foundation"],
    duration: "08:40",
    publishedAt: "2026-11-18",
    thumbnailUrl: "https://cdn.enterpriseintelligencehub.example/thumbnails/the-enterprise-intelligence-gap.jpg",
    playbackUrl: "https://cdn.enterpriseintelligencehub.example/videos/the-enterprise-intelligence-gap.mp4",
    relatedPages: [
      { label: "Understand EI", route: "/understand-ei" },
      { label: "Start a Conversation", route: "/start-a-conversation" },
    ],
    featured: true,
  },
  {
    videoId: "vid-002",
    slug: "limits-of-human-working-memory",
    title: "Working Memory Limits in Complex Systems",
    description:
      "How cognitive constraints make it difficult for individuals to hold interconnected business rules and cross-system dependencies in mind at once.",
    category: "The Science Behind EI",
    tags: ["Cognition", "Complexity", "Working Memory"],
    duration: "07:15",
    publishedAt: "2026-11-12",
    thumbnailUrl: "https://cdn.enterpriseintelligencehub.example/thumbnails/limits-of-human-working-memory.jpg",
    playbackUrl: "https://cdn.enterpriseintelligencehub.example/videos/limits-of-human-working-memory.mp4",
    relatedPages: [
      { label: "The Science Behind EI", route: "/science-behind-ei" },
      { label: "Understand EI", route: "/understand-ei" },
    ],
    featured: false,
  },
  {
    videoId: "vid-003",
    slug: "engineering-organisational-knowledge",
    title: "Discovering and Governing Organisational Knowledge",
    description:
      "An engineering walkthrough of how EIH discovers, validates, structures and governs tacit and explicit knowledge as an enterprise asset.",
    category: "Enterprise Intelligence Engineering",
    tags: ["Discovery", "Governance", "EI Engineering"],
    duration: "11:20",
    publishedAt: "2026-11-04",
    thumbnailUrl: "https://cdn.enterpriseintelligencehub.example/thumbnails/engineering-organisational-knowledge.jpg",
    playbackUrl: "https://cdn.enterpriseintelligencehub.example/videos/engineering-organisational-knowledge.mp4",
    relatedPages: [
      { label: "Enterprise Intelligence Engineering", route: "/engineer-ei" },
      { label: "Structured Context Engineering", route: "/structured-context-engineering" },
    ],
    featured: false,
  },
  {
    videoId: "vid-004",
    slug: "why-ai-needs-structured-context",
    title: "Beyond Retrieval: Why AI Needs Structured Context",
    description:
      "Why entities, relationships, constraints, states and transitions are essential for dependable enterprise reasoning alongside document retrieval.",
    category: "Structured Context Engineering",
    tags: ["Structured Context", "Domain Models", "Semantics"],
    duration: "09:50",
    publishedAt: "2026-10-27",
    thumbnailUrl: "https://cdn.enterpriseintelligencehub.example/thumbnails/why-ai-needs-structured-context.jpg",
    playbackUrl: "https://cdn.enterpriseintelligencehub.example/videos/why-ai-needs-structured-context.mp4",
    relatedPages: [
      { label: "Structured Context Engineering", route: "/structured-context-engineering" },
      { label: "The Science Behind EI", route: "/science-behind-ei" },
    ],
    featured: false,
  },
  {
    videoId: "vid-005",
    slug: "systems-engineering-for-the-ai-era",
    title: "Systems Engineering for the AI Era",
    description:
      "Why AI changes how work is executed without removing the need for people to understand, model and engineer the underlying systems.",
    category: "People Transformation",
    tags: ["Systems Thinking", "Capability", "Engineering"],
    duration: "08:05",
    publishedAt: "2026-10-19",
    thumbnailUrl: "https://cdn.enterpriseintelligencehub.example/thumbnails/systems-engineering-for-the-ai-era.jpg",
    playbackUrl: "https://cdn.enterpriseintelligencehub.example/videos/systems-engineering-for-the-ai-era.mp4",
    relatedPages: [
      { label: "People Transformation", route: "/people-transformation" },
      { label: "Start a Conversation", route: "/start-a-conversation" },
    ],
    featured: false,
  },
  {
    videoId: "vid-006",
    slug: "grounding-agentic-workflows",
    title: "Grounding Agentic Workflows in Enterprise Context",
    description:
      "How external foundation models, agentic orchestration and structured organisational context work together to support reliable outcomes.",
    category: "AI & Agentic Systems",
    tags: ["Agentic Systems", "AI Architecture", "Orchestration"],
    duration: "10:30",
    publishedAt: "2026-10-10",
    thumbnailUrl: "https://cdn.enterpriseintelligencehub.example/thumbnails/grounding-agentic-workflows.jpg",
    playbackUrl: "https://cdn.enterpriseintelligencehub.example/videos/grounding-agentic-workflows.mp4",
    relatedPages: [
      { label: "Enterprise Intelligence Engineering", route: "/engineer-ei" },
      { label: "Structured Context Engineering", route: "/structured-context-engineering" },
    ],
    featured: false,
  },
];

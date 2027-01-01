export const contact = {
  email: "qdzhangxiangyun@gmail.com",
  github: "https://github.com/Albert52233",
  linkedin: "https://www.linkedin.com/in/xiangyunzhang/",
};

export const projects = [
  {
    slug: "cloud-gallery",
    number: "01",
    title: "Collaborative Cloud Gallery",
    category: "Full-stack",
    period: "Jun – Dec 2024",
    summary:
      "A shared image workspace built around real-time collaboration, efficient uploads, and responsive retrieval.",
    tags: ["Java", "Spring Boot", "Redis", "WebSocket", "MyBatis"],
    focus: "Concurrency · Caching · Object storage",
    problem:
      "An image workspace needs to handle large uploads and repeated reads while keeping multiple editors in sync. Storage, query performance, and concurrent edits each introduce a different engineering challenge.",
    decisions: [
      {
        title: "Separate files from application data",
        text: "COS object storage holds images while the application manages metadata through Spring Boot and MyBatis. The upload pipeline includes deduplication and chunked, resumable transfers.",
      },
      {
        title: "Keep popular reads close",
        text: "A Caffeine and Redis caching strategy serves frequently accessed data. Redisson locks coordinate cache rebuilding to avoid many requests rebuilding the same entry at once.",
      },
      {
        title: "Coordinate concurrent editing",
        text: "Authenticated WebSocket sessions carry collaboration events. Edit locks resolve simultaneous edits, with Disruptor-based messaging used for event processing.",
      },
    ],
    flow: [
      "Gallery client",
      "Spring Boot APIs + WebSocket",
      "Redis + MySQL + COS",
    ],
    takeaway:
      "This project brings together API design, data storage, caching, and concurrency in one full-stack application.",
    source: "https://github.com/Albert52233/yu-picture-backend",
    frontend: null,
    evidence:
      "The architecture description reflects the project scope in my résumé. The linked public backend repository is an earlier snapshot; it demonstrates the API and upload foundations and do not contain every component described here.",
  },
  {
    slug: "api-platform",
    number: "02",
    title: "Distributed API Platform",
    category: "Backend",
    period: "Jan – Apr 2025",
    summary:
      "An API management platform with a dedicated gateway, service discovery, usage quotas, and an analytics dashboard.",
    tags: ["Java", "Spring Cloud", "Dubbo", "MySQL", "React"],
    focus: "Microservices · API gateway · Observability",
    problem:
      "An API platform needs a consistent entry point for authentication and traffic controls, while its services and administration tools evolve independently.",
    decisions: [
      {
        title: "Put shared controls at the gateway",
        text: "Spring Cloud Gateway handles routing, API key authentication, request and response logging, and rate limiting at the application boundary.",
      },
      {
        title: "Decouple service communication",
        text: "Apache Dubbo provides RPC between Spring Boot services, with Nacos handling service discovery. This structure allows services to scale independently.",
      },
      {
        title: "Make usage visible and manageable",
        text: "MySQL and MyBatis-Plus persist API configuration and per-user quotas, with Redis for caching. A React and TypeScript dashboard uses Ant Design Pro and ECharts for management and analytics.",
      },
    ],
    flow: [
      "React dashboard / API client",
      "Gateway → Dubbo services",
      "Nacos + Redis + MySQL",
    ],
    takeaway:
      "The project connects distributed service design with the practical tools needed to operate an API platform.",
    source: null,
    frontend: null,
    evidence:
      "This project overview is based on my résumé. A public source repository or live deployment is not linked here.",
  },
  {
    slug: "serenichat",
    number: "03",
    title: "SereniChat",
    category: "AI / ML",
    period: "May – Aug 2024 · Internship",
    summary:
      "Conversational AI work spanning retrieval, multi-model integration, tool-calling workflows, and gesture recognition.",
    tags: ["Spring AI", "LangChain4j", "PGVector", "React", "PyTorch"],
    focus: "Retrieval · Tool calling · Model integration",
    problem:
      "An assistant needs relevant context and useful actions beyond a single model response. This internship explored retrieval, multi-turn conversations, planning tools, and real-time gesture recognition.",
    decisions: [
      {
        title: "Support multiple model providers",
        text: "Spring Boot 3, Spring AI, and LangChain4j integrate hosted LLM APIs and local Ollama models for multi-turn conversations.",
      },
      {
        title: "Retrieve context before generation",
        text: "A PGVector knowledge base uses token-aware splitting and multi-query expansion. My résumé reports a 40% improvement in context relevance for this work.",
      },
      {
        title: "Connect conversation to actions",
        text: "React workflows expose tool-calling capabilities for web search, mapping, and PDF generation. Related PyTorch work classifies hand and facial gestures in real time.",
      },
    ],
    flow: [
      "React conversation interface",
      "Model orchestration + tools",
      "PGVector retrieval + LLMs",
    ],
    takeaway:
      "The internship combined full-stack product work with applied machine learning and retrieval systems.",
    source: "https://github.com/Albert52233/SereniChat",
    frontend: null,
    evidence:
      "This overview describes my internship work as documented in my résumé. The public SereniChat repository is a research snapshot and does not contain the full stack described here.",
  },
] as const;

export type Project = (typeof projects)[number];

export const experience = [
  {
    company: "Shujin Digital Finance",
    role: "Backend Software Engineer Intern",
    date: "Jun – Aug 2025",
    location: "Qingdao, China",
    text: "Built payment-risk infrastructure and tools for compliance teams, working across Spring Boot services, Kafka events, gRPC, and Oracle DB.",
    achievements: [
      "Extracted sanctions logic into a dedicated service; reported a 30% reduction in risk assessment latency.",
      "Built a Vue and Spring Boot monitoring console; reported a 95% reduction in compliance report generation time.",
      "Integrated a Spring Boot adapter with a Go team’s distributed ledger for 10,000+ daily transactions.",
    ],
    tags: ["Java", "Spring Boot", "Kafka", "gRPC", "Vue"],
  },
  {
    company: "SereniChat · Morgan State University",
    role: "Full-Stack Engineer Intern",
    date: "May – Aug 2024",
    location: "Baltimore, MD",
    text: "Developed conversational AI, retrieval, and planning workflows alongside gesture recognition models.",
    achievements: [
      "Integrated hosted and local models with Spring AI and LangChain4j for multi-turn conversations.",
      "Built PGVector retrieval with token-aware splitting and multi-query expansion.",
      "Developed React tool-calling workflows and trained PyTorch gesture recognition models.",
    ],
    tags: ["React", "Spring AI", "PGVector", "PyTorch"],
  },
] as const;

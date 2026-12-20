const GITHUB = "https://github.com/tanhoangkhoanguyen"

export const PROJECTS = [
  {
    title: "CostPilot",
    description: "A budget firewall for LLM APIs that stops overspend before it happens. Every call clears a 12ms p99 budget check, while a pgvector semantic cache and cheaper-model routing cut inference spend 92%.",
    tags: ["Java 21", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "pgvector"],
    link: "https://github.com/khangpt2k6/CostPilot",
  },
  {
    title: "Slipstream",
    description: "Mirrors every Postgres write into ClickHouse in real time without touching production: 2.3M+ change events streamed with zero lost or duplicated rows and 56% lower replication latency.",
    tags: ["Go", "Debezium", "Kafka", "ClickHouse", "PostgreSQL"],
    // CDC version; main is being rebuilt as a search engine
    link: "https://github.com/khangpt2k6/Slipstream_CDC/tree/v1-cdc",
  },
  {
    title: "VidStream",
    description: "Turns hours of research footage in Box into labeled, versioned ML datasets. Crash-proof workers clip video at 41× real time, and each dataset gets its own Label Studio that sleeps when idle.",
    tags: ["Java 25", "GCP", "Kubernetes", "Terraform", "PostgreSQL", "Spring Boot", "gRPC", "ffmpeg"],
    link: `${GITHUB}/VidStream`,
  },
  {
    title: "SignStream",
    description: "Cast Jujutsu Kaisen domain expansions with your hands. A multithreaded C++ pipeline goes from webcam frame to screen in 30.5ms p99, with training and serving sharing one preprocessing spec.",
    tags: ["C++", "Python", "ONNX Runtime", "PyTorch"],
    link: `${GITHUB}/SignStream`,
  },
  {
    title: "LLMGuard",
    description: "One OpenAI-compatible endpoint in front of any LLM provider. Admission control, rate limits, retries and circuit breakers keep 65 requests/s succeeding under 8× overload.",
    tags: ["Go", "Redis", "nginx", "OpenTelemetry", "ClickHouse", "Docker"],
    link: `${GITHUB}/LLMGuard`,
  },
  {
    title: "DocuMedAI",
    description: "Ask your medical documents questions in plain language and get grounded answers. A multi-agent orchestrator runs subtasks in parallel across nested worker pools, cutting orchestration latency 47%.",
    tags: ["Python", "LangGraph", "CrewAI", "Qdrant", "MongoDB", "Docker"],
    link: `${GITHUB}/DocuMedAI`,
  },
  {
    title: "VectorBench",
    description: "Which vector database should you self-host? Pits Qdrant, Milvus, Weaviate, Vespa and ChromaDB head-to-head, comparing latency only at equal recall so no engine wins by searching less.",
    tags: ["Python", "Qdrant", "Milvus", "Weaviate", "Vespa", "ChromaDB", "Docker"],
    link: `${GITHUB}/VectorBench`,
  },
]

/** Skill group (a skills.js title) for project tags not listed in skills.js; unmapped tags sort last. */
export const TAG_GROUPS = {
  "Java 21": "Languages",
  "Java 25": "Languages",
  CrewAI: "Frameworks",
  Milvus: "Databases & Messaging",
  Weaviate: "Databases & Messaging",
  Vespa: "Databases & Messaging",
  ChromaDB: "Databases & Messaging",
  nginx: "Cloud & DevOps",
  OpenTelemetry: "Cloud & DevOps",
}

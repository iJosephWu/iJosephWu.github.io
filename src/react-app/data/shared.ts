export const shared = {
  name: "Joseph Wu",
  email: "josephwu90@gmail.com",
  phone: "+18287153599",
  phoneDisplay: "+1 828 715 3599",
  portrait: "/images/joseph-portrait.jpg",
} as const;

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/joseph-wu" },
  { label: "GitHub", href: "https://github.com/iJosephWu" },
  { label: "Twitter", href: "https://x.com/iJosephWu" },
  { label: "Telegram", href: "https://t.me/iJosephWu" },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/33238406/ijosephwu" },
] as const;

export const sectionIds = [
  "home",
  "about",
  "expertise",
  "experience",
  "projects",
  "philosophy",
  "education",
  "contact",
] as const;

export const stackRows = [
  [
    "Python",
    "LangGraph",
    "Azure OpenAI",
    "MCP",
    "RAG",
    "pgvector",
    "PyTorch",
    "Hugging Face",
    "LoRA",
    "MLflow",
    "XGBoost",
  ],
  [
    "FastAPI",
    "TypeScript",
    "Node.js",
    "React",
    "PostgreSQL",
    "Redis",
    "PySpark",
    "Docker",
    "Kubernetes",
    "AWS",
    "Solidity",
  ],
] as const;

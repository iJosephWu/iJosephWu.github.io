// Imported (not in public/) so each build gives the file a content-hashed URL and browsers never show a stale copy.
import portrait from "../assets/joseph-portrait.jpg";

export const shared = {
  name: "Joseph Wu",
  email: "josephwu90@gmail.com",
  phone: "+17543283594",
  phoneDisplay: "+1 754 328 3594",
  portrait,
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

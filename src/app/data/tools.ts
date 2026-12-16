
import {
  Braces,
  ShieldCheck,
  Minimize2,
  FileSpreadsheet,
  Binary,
  Link,
  KeyRound,
  Fingerprint,
  Regex,
  Clock,
  RefreshCw,
  Code2,
  type LucideIcon,
} from "lucide-react";

export interface Tool {
  name: string;
  description: string;
  slug: string;
  category: string;
  icon: LucideIcon;
  color: string;
  popular?: boolean;
}

export const tools: Tool[] = [
  {
    name: "JSON Formatter",
    description: "Format messy JSON into clean, readable code.",
    slug: "json-formatter",
    category: "JSON Tools",
    icon: Braces,
    color: "violet",
    popular: true,
  },
  {
    name: "JSON Validator",
    description: "Validate JSON syntax and identify errors.",
    slug: "json-validator",
    category: "JSON Tools",
    icon: ShieldCheck,
    color: "blue",
    popular: true,
  },
  {
    name: "JSON Minifier",
    description: "Remove unnecessary spaces from JSON.",
    slug: "json-minifier",
    category: "JSON Tools",
    icon: Minimize2,
    color: "cyan",
  },
  {
    name: "JSON to CSV",
    description: "Convert JSON data into CSV format.",
    slug: "json-to-csv",
    category: "JSON Tools",
    icon: FileSpreadsheet,
    color: "green",
  },
  {
    name: "Base64 Encoder",
    description: "Encode and decode Base64 strings.",
    slug: "base64",
    category: "Encoding",
    icon: Binary,
    color: "orange",
    popular: true,
  },
  {
    name: "URL Encoder",
    description: "Encode and decode URLs safely.",
    slug: "url-encoder",
    category: "Encoding",
    icon: Link,
    color: "blue",
  },
  {
    name: "JWT Decoder",
    description: "Decode JWT headers and payloads.",
    slug: "jwt-decoder",
    category: "Security",
    icon: KeyRound,
    color: "violet",
    popular: true,
  },
  {
    name: "SHA-256 Generator",
    description: "Generate SHA-256 hashes from text.",
    slug: "sha256",
    category: "Security",
    icon: Fingerprint,
    color: "pink",
  },
  {
    name: "Regex Tester",
    description: "Test regular expressions instantly.",
    slug: "regex-tester",
    category: "Developer Tools",
    icon: Regex,
    color: "orange",
    popular: true,
  },
  {
    name: "Timestamp Converter",
    description: "Convert Unix timestamps into dates.",
    slug: "timestamp",
    category: "Developer Tools",
    icon: Clock,
    color: "cyan",
  },
  {
    name: "UUID Generator",
    description: "Generate unique UUID identifiers.",
    slug: "uuid-generator",
    category: "Developer Tools",
    icon: RefreshCw,
    color: "green",
  },
  {
    name: "HTML Entity Converter",
    description: "Encode and decode HTML entities.",
    slug: "html-entities",
    category: "Developer Tools",
    icon: Code2,
    color: "pink",
  },
];

export const categories = [
  "All Tools",
  "JSON Tools",
  "Encoding",
  "Security",
  "Developer Tools",
];

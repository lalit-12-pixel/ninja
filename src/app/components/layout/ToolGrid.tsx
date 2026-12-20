import Link from "next/link";
import {
  Braces,
  CheckCircle,
  Minimize2,
  FileSpreadsheet,
  Binary,
  Link as LinkIcon,
  KeyRound,
  Hash,
  Regex,
  Clock,
  Code,
  ShieldCheck,
} from "lucide-react";

const tools = [
  {
    id: "json-formatter",
    title: "JSON Formatter",
    description: "Format and beautify JSON data.",
    href: "/tools/json-formatter",
    icon: Braces,
  },
  {
    id: "json-validator",
    title: "JSON Validator",
    description: "Validate JSON syntax and identify errors.",
    href: "/tools/json-formatter",
    icon: CheckCircle,
  },
  {
    id: "json-minifier",
    title: "JSON Minifier",
    description: "Remove unnecessary whitespace from JSON.",
    href: "/tools/json-minifier",
    icon: Minimize2,
  },
  {
    id: "json-to-csv",
    title: "JSON to CSV Converter",
    description: "Convert JSON arrays into CSV files.",
    href: "/tools/json-to-csv",
    icon: FileSpreadsheet,
  },
  {
    id: "base64",
    title: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings.",
    href: "/tools/base64",
    icon: Binary,
  },
  {
    id: "url-encoder",
    title: "URL Encoder/Decoder",
    description: "Encode and decode URL components.",
    href: "/tools/url-encoder",
    icon: LinkIcon,
  },
  {
    id: "jwt-decoder",
    title: "JWT Decoder",
    description: "Decode JWT headers and payloads.",
    href: "/tools/jwt-decoder",
    icon: KeyRound,
  },
  {
    id: "sha256",
    title: "SHA-256 Generator",
    description: "Generate SHA-256 hashes from text.",
    href: "/tools/sha256",
    icon: Hash,
  },
  {
    id: "regex-tester",
    title: "Regex Tester",
    description: "Test regular expressions against text.",
    href: "/tools/regex-tester",
    icon: Regex,
  },
  {
    id: "timestamp",
    title: "Unix Timestamp Converter",
    description: "Convert timestamps to readable dates.",
    href: "/tools/timestamp",
    icon: Clock,
  },
  {
    id: "uuid-generator",
    title: "UUID Generator",
    description: "Generate unique UUID identifiers.",
    href: "/tools/uuid-generator",
    icon: Code,
  },
  {
    id: "html-entities",
    title: "HTML Entity Encoder/Decoder",
    description: "Encode and decode HTML entities.",
    href: "/tools/html-entities",
    icon: ShieldCheck,
  },
];

export default function ToolGrid() {
  return (
    <div
      id="tool-grid"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {tools.map((tool) => {
        const Icon = tool.icon;

        return (
          <Link
            key={tool.id}
            id={`tool-card-${tool.id}`}
            href={tool.href}
            className="group rounded-xl border border-white/10 bg-[#151C32] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/60 hover:shadow-lg hover:shadow-purple-500/10"
          >
            <div
              id={`tool-icon-container-${tool.id}`}
              className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10 text-[#A78BFA] transition-colors group-hover:bg-purple-500/20"
            >
              <Icon
                id={`tool-icon-${tool.id}`}
                size={24}
              />
            </div>

            <h2
              id={`tool-title-${tool.id}`}
              className="mb-2 text-lg font-semibold text-white"
            >
              {tool.title}
            </h2>

            <p
              id={`tool-description-${tool.id}`}
              className="text-sm leading-6 text-[#94A3B8]"
            >
              {tool.description}
            </p>

            <div
              id={`tool-action-${tool.id}`}
              className="mt-5 text-sm font-medium text-[#A78BFA]"
            >
              Open tool →
            </div>
          </Link>
        );
      })}
    </div>
  );
}
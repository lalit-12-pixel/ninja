
"use client";

import { useState } from "react";
import { Copy, Hash, RotateCcw, ShieldCheck } from "lucide-react";
import { generateSha256 } from "@/lib/sha256";
import  JsonStatus  from "../json-formatter/JsonStatus";

export default function Sha256Generator() {
  const [input, setInput] = useState("");
  const [hash, setHash] = useState("");
  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setHash("");
    setStatus("idle");
    setMessage("");

    const result = await generateSha256(input);

    if (result.success) {
      setHash(result.hash);
      setStatus("success");
      setMessage("SHA-256 hash generated successfully.");
    } else {
      setStatus("error");
      setMessage(result.error ?? "Unable to generate hash.");
    }

    setLoading(false);
  };

  const handleCopy = async () => {
    if (!hash) return;

    try {
      await navigator.clipboard.writeText(hash);
      setStatus("success");
      setMessage("Hash copied to clipboard.");
    } catch {
      setStatus("error");
      setMessage("Unable to copy. Check your browser permissions.");
    }
  };

  const handleSample = () => {
    setInput("Hello, DevKitHub! Generate my SHA-256 hash.");
    setHash("");
    setStatus("idle");
    setMessage("");
  };

  const handleClear = () => {
    setInput("");
    setHash("");
    setStatus("idle");
    setMessage("");
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-purple-400">
          <Hash size={20} />
          <span className="text-sm font-medium">Developer Tool</span>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          SHA-256 Hash Generator
        </h1>

        <p className="mt-3 max-w-2xl text-slate-400">
          Generate a secure 256-bit SHA-256 hash from your text.
          Fast, free, and processed directly in your browser.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="sha256-input"
            className="font-semibold text-white"
          >
            Enter your text
          </label>

          <button
            onClick={handleSample}
            className="text-sm text-purple-300 transition hover:text-purple-200"
          >
            Load Sample
          </button>
        </div>

        <textarea
          id="sha256-input"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setHash("");
            setStatus("idle");
            setMessage("");
          }}
          placeholder="Type or paste your text here..."
          rows={7}
          spellCheck={false}
          className="w-full resize-y rounded-xl border border-white/10 bg-[#0B1020] p-4 font-mono text-sm text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-purple-500"
        />

        <div className="mt-2 flex justify-between text-xs text-slate-500">
          <span>{input.length} characters</span>
          <span>{new TextEncoder().encode(input).length} bytes</span>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={handleGenerate}
            disabled={loading || !input.length}
            className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate SHA-256"}
          </button>

          <button
            onClick={handleClear}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5"
          >
            <RotateCcw size={15} />
            Clear
          </button>
        </div>

        <div className="mt-4">
          <JsonStatus status={status} message={message} />
        </div>
      </div>

      {hash && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">
                Generated SHA-256 Hash
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                256 bits · 64 hexadecimal characters
              </p>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-purple-300 transition hover:bg-white/5"
            >
              <Copy size={15} />
              Copy Hash
            </button>
          </div>

          <div className="break-all rounded-xl border border-white/10 bg-[#0B1020] p-4 font-mono text-sm leading-7 text-green-300">
            {hash}
          </div>
        </div>
      )}

      <div className="mt-6 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={19} className="text-purple-400" />
          <h2 className="font-semibold text-white">
            Privacy and Security
          </h2>
        </div>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Your text is processed locally using the browser's Web
          Crypto API. It is not uploaded to a server by this tool.
          SHA-256 is a one-way hash function, not encryption.
        </p>
      </div>

      <div className="mt-6 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <h2 className="font-semibold text-white">
          What is SHA-256?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic
          hash function that converts input data into a fixed-length
          256-bit digest. Even a small change in the input produces
          a different hash.
        </p>
      </div>
    </section>
  );
}

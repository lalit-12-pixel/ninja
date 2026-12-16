
"use client";

import { useState } from "react";
import {
  Braces,
  Check,
  Copy,
  Download,
  Minimize2,
  Play,
  Trash2,
} from "lucide-react";

import JsonEditor from "../json-formatter/JsonEditor";
import JsonStatus from "../json-formatter/JsonStatus";

import { sampleJson } from "@/lib/json/sample";
import { minifyJson } from "@/lib/json/minifier";

type Status = "idle" | "success" | "error";

export default function JsonMinifier() {
  const [input, setInput] = useState(sampleJson);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState(
    "Enter JSON data and click Minify JSON."
  );
  const [copied, setCopied] = useState(false);

  const handleMinify = () => {
    const result = minifyJson(input);

    if (!result.success) {
      setStatus("error");
      setMessage(result.error ?? "Invalid JSON.");
      setOutput("");
      return;
    }

    setOutput(result.output);
    setStatus("success");
    setMessage("JSON successfully minified!");
  };

  const handleSample = () => {
    setInput(sampleJson);
    setOutput("");
    setStatus("idle");
    setMessage("Sample JSON loaded. Click Minify JSON.");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStatus("idle");
    setMessage("Enter JSON data and click Minify JSON.");
  };

  const handleCopy = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setStatus("error");
      setMessage("Unable to copy. Check your browser clipboard permissions.");
    }
  };

  const handleDownload = () => {
    if (!output) return;

    const blob = new Blob([output], {
      type: "application/json;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "minified.json";
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput("");
    setStatus("idle");
    setMessage("Click Minify JSON to minify your input.");
    setCopied(false);
  };

  const inputSize = new Blob([input]).size;
  const outputSize = new Blob([output]).size;

  const savedBytes = Math.max(0, inputSize - outputSize);
  const savedPercentage =
    inputSize > 0 && output
      ? ((savedBytes / inputSize) * 100).toFixed(1)
      : "0.0";

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-sm text-slate-400">
          <span>Tools</span>
          <span>/</span>
          <span className="text-purple-400">JSON Minifier</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">
            <Braces size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              JSON Minifier
            </h1>
            <p className="mt-1 text-slate-400">
              Compress JSON by removing unnecessary whitespace.
            </p>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={handleMinify}
          disabled={!input.trim()}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 font-medium text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Play size={17} />
          Minify JSON
        </button>

        <button
          onClick={handleSample}
          className="rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-purple-500 hover:text-white"
        >
          Load Sample
        </button>

        <button
          onClick={handleCopy}
          disabled={!output}
          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-purple-500 hover:text-white disabled:opacity-50"
        >
          {copied ? <Check size={17} /> : <Copy size={17} />}
          {copied ? "Copied" : "Copy Output"}
        </button>

        <button
          onClick={handleDownload}
          disabled={!output}
          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-purple-500 hover:text-white disabled:opacity-50"
        >
          <Download size={17} />
          Download
        </button>

        <button
          onClick={handleClear}
          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-red-500 hover:text-red-400"
        >
          <Trash2 size={17} />
          Clear
        </button>
      </div>

      {/* Editors */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Input */}
        <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#151C32]">
          <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
            <span className="font-medium text-white">Input JSON</span>
            <span className="text-xs text-slate-400">
              {input.length} characters
            </span>
          </div>

          <JsonEditor
            value={input}
            onChange={handleInputChange}
            height="450px"
          />
        </div>

        {/* Output */}
        <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#151C32]">
          <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
            <span className="font-medium text-white">Minified Output</span>
            <span className="text-xs text-slate-400">
              {output.length} characters
            </span>
          </div>

          <JsonEditor
            value={output}
            onChange={() => {}}
            readOnly
            height="450px"
          />
        </div>
      </div>

      {/* Status */}
      <div className="mt-5">
        <JsonStatus status={status} message={message} />
      </div>

      {/* Compression statistics */}
      {output && (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-[#151C32] p-4">
            <p className="text-sm text-slate-400">Original size</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {inputSize.toLocaleString()} B
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#151C32] p-4">
            <p className="text-sm text-slate-400">Minified size</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {outputSize.toLocaleString()} B
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#151C32] p-4">
            <p className="text-sm text-slate-400">Space saved</p>
            <p className="mt-2 text-2xl font-semibold text-green-400">
              {savedPercentage}%
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {savedBytes.toLocaleString()} bytes saved
            </p>
          </div>
        </div>
      )}

      {/* Information */}
      <div className="mt-8 rounded-xl border border-slate-800 bg-[#151C32] p-5">
        <h2 className="mb-2 text-lg font-semibold text-white">
          What is JSON Minification?
        </h2>

        <p className="text-sm leading-7 text-slate-400">
          JSON minification removes unnecessary spaces, indentation, and
          line breaks from JSON data. It reduces the size of JSON files,
          making them more efficient to store and transfer. The actual
          data and structure remain unchanged. Your JSON is processed
          locally in your browser.
        </p>
      </div>
    </section>
  );
}

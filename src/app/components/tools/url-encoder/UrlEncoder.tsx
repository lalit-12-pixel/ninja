
"use client";

import { useState } from "react";
import {
  ArrowDownUp,
  Check,
  Copy,
  Download,
  Link2,
  Trash2,
} from "lucide-react";

import JsonEditor from "../../tools/json-formatter/JsonEditor";
import JsonStatus from "../json-formatter/JsonStatus";

import {
  processUrl,
  type UrlAction,
  type UrlMode,
} from "@/lib/urlEncoder";

import { urlSampleText } from "@/lib/urlSample";

type Status = "idle" | "success" | "error";

export default function UrlEncoder() {
  const [action, setAction] = useState<UrlAction>("encode");
  const [mode, setMode] = useState<UrlMode>("component");

  const [input, setInput] = useState(urlSampleText);
  const [output, setOutput] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState(
    "Enter text or a URL and click Encode."
  );
  const [copied, setCopied] = useState(false);

  const handleProcess = () => {
    const result = processUrl(input, action, mode);

    if (!result.success) {
      setOutput("");
      setStatus("error");
      setMessage(result.error ?? "Unable to process input.");
      return;
    }

    setOutput(result.output);
    setStatus("success");
    setMessage(
      action === "encode"
        ? "Successfully encoded your input!"
        : "Successfully decoded your input!"
    );
  };

  const handleActionChange = (nextAction: UrlAction) => {
    setAction(nextAction);
    setInput("");
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage(
      nextAction === "encode"
        ? "Enter text or a URL and click Encode."
        : "Enter encoded text and click Decode."
    );
  };

  const handleModeChange = (nextMode: UrlMode) => {
    setMode(nextMode);
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage("Encoding mode changed. Process your input again.");
  };

  const handleSample = () => {
    setAction("encode");
    setMode("component");
    setInput(urlSampleText);
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage("Sample URL loaded. Click Encode.");
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage("Click Encode or Decode to process your input.");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage("Enter text or a URL to get started.");
  };

  const handleSwap = () => {
    if (!output) return;

    setInput(output);
    setOutput("");
    setAction((previous) =>
      previous === "encode" ? "decode" : "encode"
    );
    setStatus("idle");
    setCopied(false);
    setMessage("Input and action swapped. Process the new input.");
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
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = action === "encode"
      ? "encoded-url.txt"
      : "decoded-url.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-sm text-slate-400">
          <span>Tools</span>
          <span>/</span>
          <span className="text-purple-400">URL Encoder / Decoder</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">
            <Link2 size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              URL Encoder / Decoder
            </h1>
            <p className="mt-1 text-slate-400">
              Encode and decode URLs and special characters instantly.
            </p>
          </div>
        </div>
      </div>

      {/* Action selector */}
      <div className="mb-5 inline-flex rounded-xl border border-slate-700 bg-[#151C32] p-1">
        <button
          onClick={() => handleActionChange("encode")}
          className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
            action === "encode"
              ? "bg-purple-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Encode
        </button>

        <button
          onClick={() => handleActionChange("decode")}
          className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
            action === "decode"
              ? "bg-purple-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Decode
        </button>
      </div>

      {/* Encoding mode */}
      <div className="mb-5 max-w-md">
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Encoding mode
        </label>

        <select
          value={mode}
          onChange={(event) =>
            handleModeChange(event.target.value as UrlMode)
          }
          className="w-full rounded-lg border border-slate-700 bg-[#151C32] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
        >
          <option value="component">
            URL Component (encodeURIComponent)
          </option>
          <option value="full">
            Full URL (encodeURI)
          </option>
        </select>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          {mode === "component"
            ? "Encodes reserved URL characters too. Best for query parameter values."
            : "Preserves URL structure such as slashes, question marks and ampersands."}
        </p>
      </div>

      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={handleProcess}
          disabled={!input.trim()}
          className="rounded-lg bg-purple-600 px-5 py-2.5 font-medium text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {action === "encode" ? "Encode URL" : "Decode URL"}
        </button>

        <button
          onClick={handleSample}
          className="rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-purple-500 hover:text-white"
        >
          Load Sample
        </button>

        <button
          onClick={handleSwap}
          disabled={!output}
          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-purple-500 hover:text-white disabled:opacity-50"
        >
          <ArrowDownUp size={17} />
          Swap
        </button>

        <button
          onClick={handleCopy}
          disabled={!output}
          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-purple-500 hover:text-white disabled:opacity-50"
        >
          {copied ? <Check size={17} /> : <Copy size={17} />}
          {copied ? "Copied" : "Copy"}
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
        <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#151C32]">
          <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
            <span className="font-medium text-white">
              {action === "encode" ? "Original Input" : "Encoded Input"}
            </span>
            <span className="text-xs text-slate-400">
              {input.length} characters
            </span>
          </div>

          <JsonEditor
            value={input}
            onChange={handleInputChange}
            height="400px"
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#151C32]">
          <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
            <span className="font-medium text-white">
              {action === "encode" ? "Encoded Output" : "Decoded Output"}
            </span>
            <span className="text-xs text-slate-400">
              {output.length} characters
            </span>
          </div>

          <JsonEditor
            value={output}
            onChange={() => {}}
            readOnly
            height="400px"
          />
        </div>
      </div>

      {/* Status */}
      <div className="mt-5">
        <JsonStatus status={status} message={message} />
      </div>

      {/* Information */}
      <div className="mt-8 rounded-xl border border-slate-800 bg-[#151C32] p-5">
        <h2 className="mb-2 text-lg font-semibold text-white">
          What is URL Encoding?
        </h2>

        <p className="text-sm leading-7 text-slate-400">
          URL encoding, also called percent encoding, converts characters
          that have special meanings or cannot be safely used in URLs into
          percent-encoded representations. For example, a space becomes
          %20. Component encoding is useful for individual query parameter
          values, while full URL encoding preserves URL delimiters. Your
          input is processed locally in your browser.
        </p>
      </div>
    </section>
  );
}

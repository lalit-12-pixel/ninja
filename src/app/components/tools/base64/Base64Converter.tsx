
"use client";

import { useState } from "react";
import {
  ArrowDownUp,
  Check,
  Copy,
  Download,
  FileCode,
  RotateCcw,
  Trash2,
} from "lucide-react";

import JsonEditor from "../json-formatter/JsonEditor";
import JsonStatus from "../json-formatter/JsonStatus";

import { processBase64, type Base64Mode } from "@/lib/base64";
import { base64SampleText } from "@/lib/base64Sample";

type Status = "idle" | "success" | "error";

export default function Base64Converter() {
  const [mode, setMode] = useState<Base64Mode>("encode");
  const [input, setInput] = useState(base64SampleText);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState(
    "Enter text and click Encode."
  );
  const [copied, setCopied] = useState(false);

  const handleProcess = () => {
    const result = processBase64(input, mode);

    if (!result.success) {
      setOutput("");
      setStatus("error");
      setMessage(result.error ?? "Unable to process input.");
      return;
    }

    setOutput(result.output);
    setStatus("success");
    setMessage(
      mode === "encode"
        ? "Text successfully encoded to Base64!"
        : "Base64 successfully decoded to text!"
    );
  };

  const handleModeChange = (nextMode: Base64Mode) => {
    setMode(nextMode);
    setInput("");
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage(
      nextMode === "encode"
        ? "Enter text and click Encode."
        : "Enter Base64 data and click Decode."
    );
  };

  const handleSample = () => {
    setMode("encode");
    setInput(base64SampleText);
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage("Sample text loaded. Click Encode.");
  };

  const handleSwap = () => {
    if (!output) return;

    const nextMode: Base64Mode =
      mode === "encode" ? "decode" : "encode";

    setInput(output);
    setOutput("");
    setMode(nextMode);
    setStatus("idle");
    setCopied(false);
    setMessage(
      nextMode === "decode"
        ? "Output moved to input. Click Decode."
        : "Output moved to input. Click Encode."
    );
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage(
      mode === "encode"
        ? "Enter text and click Encode."
        : "Enter Base64 data and click Decode."
    );
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput("");
    setStatus("idle");
    setCopied(false);
    setMessage(
      mode === "encode"
        ? "Click Encode to convert your text."
        : "Click Decode to convert your Base64 input."
    );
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

    const filename =
      mode === "encode" ? "encoded-base64.txt" : "decoded-text.txt";

    const blob = new Blob([output], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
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
          <span className="text-purple-400">Base64 Encoder / Decoder</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">
            <FileCode size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              Base64 Encoder / Decoder
            </h1>
            <p className="mt-1 text-slate-400">
              Encode text to Base64 or decode Base64 into readable text.
            </p>
          </div>
        </div>
      </div>

      {/* Mode selector */}
      <div className="mb-5 inline-flex rounded-xl border border-slate-700 bg-[#151C32] p-1">
        <button
          onClick={() => handleModeChange("encode")}
          className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
            mode === "encode"
              ? "bg-purple-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Encode
        </button>

        <button
          onClick={() => handleModeChange("decode")}
          className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
            mode === "decode"
              ? "bg-purple-600 text-white"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Decode
        </button>
      </div>

      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={handleProcess}
          disabled={!input.trim()}
          className="rounded-lg bg-purple-600 px-5 py-2.5 font-medium text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mode === "encode" ? "Encode to Base64" : "Decode Base64"}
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
              {mode === "encode" ? "Plain Text Input" : "Base64 Input"}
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
              {mode === "encode" ? "Base64 Output" : "Decoded Text"}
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
          What is Base64 Encoding?
        </h2>

        <p className="text-sm leading-7 text-slate-400">
          Base64 is a binary-to-text encoding scheme that represents
          binary data using 64 ASCII characters. It is commonly used
          for transferring data in text-based formats, embedding small
          files, and working with APIs. Base64 is an encoding format,
          not encryption, so it does not protect sensitive information.
          Your text is processed locally in your browser.
        </p>
      </div>
    </section>
  );
}

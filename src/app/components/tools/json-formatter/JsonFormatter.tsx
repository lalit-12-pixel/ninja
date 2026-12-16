
"use client";

import { useState } from "react";
import { FileJson, ArrowRight, Sparkles } from "lucide-react";

import JsonEditor from "./JsonEditor";
import EditorToolbar from "./EditorToolbar";
import JsonStatus from "./JsonStatus";

import { processJson, type JsonAction } from "@/lib/json/formatter";
import { sampleJson } from "@/lib/json/sample";

type Status = "idle" | "success" | "error";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState(
    "Ready to process JSON"
  );

  const [processingAction, setProcessingAction] =
    useState<JsonAction | null>(null);

  const handleProcess = (action: JsonAction) => {
    const result = processJson(input, action);

    if (!result.success) {
      setStatus("error");
      setMessage(result.error || "Something went wrong.");
      setProcessingAction(null);
      return;
    }

    if (action !== "validate") {
      setOutput(result.output);
    }

    setStatus("success");
    setMessage(
      action === "format"
        ? "JSON formatted successfully."
        : action === "minify"
          ? "JSON minified successfully."
          : "Valid JSON! No syntax errors found."
    );

    setProcessingAction(action);
  };

  const handleCopy = async () => {
    if (!output) {
      setStatus("error");
      setMessage("There is no output to copy. Format or minify JSON first.");
      return;
    }

    try {
      await navigator.clipboard.writeText(output);
      setStatus("success");
      setMessage("Output copied to clipboard.");
    } catch {
      setStatus("error");
      setMessage("Clipboard access failed. Check browser permissions.");
    }
  };

  const handleDownload = () => {
    if (!output) {
      setStatus("error");
      setMessage("There is no output to download.");
      return;
    }

    const blob = new Blob([output], {
      type: "application/json;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "formatted.json";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);

    setStatus("success");
    setMessage("JSON file downloaded successfully.");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStatus("idle");
    setMessage("Editor cleared.");
    setProcessingAction(null);
  };

  const handleSample = () => {
    setInput(sampleJson);
    setOutput("");
    setStatus("idle");
    setMessage("Sample JSON loaded successfully.");
    setProcessingAction(null);
  };

  const handleInputChange = (value: string) => {
    setInput(value);

    setStatus("idle");
    setMessage("Input updated. Ready to process JSON.");
    setProcessingAction(null);
  };

  const handleAction = (action: JsonAction) => {
    handleProcess(action);
  };

  const isInputEmpty = !input.trim();

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">

      {/* Heading */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-violet-400">
          <FileJson size={17} />
          JSON Tools
          <ArrowRight size={14} />
          JSON Formatter
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          JSON Formatter
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
          Format, minify and validate JSON data instantly.
          A free online JSON formatter designed for developers.
        </p>
      </div>

      {/* Main workspace */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-2xl shadow-black/20">

        {/* Toolbar */}
        <EditorToolbar
          onFormat={() => handleAction("format")}
          onMinify={() => handleAction("minify")}
          onValidate={() => handleAction("validate")}
          onCopy={handleCopy}
          onDownload={handleDownload}
          onClear={handleClear}
          onSample={handleSample}
          disabled={isInputEmpty}
        />

        {/* Editors */}
        <div className="grid lg:grid-cols-2">

          {/* Input */}
          <div className="border-b border-white/10 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                <span className="text-sm font-semibold text-white">
                  Input JSON
                </span>
              </div>

              <span className="text-xs text-slate-500">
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
          <div>
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-sm font-semibold text-white">
                  Output JSON
                </span>
              </div>

              <span className="text-xs text-slate-500">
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

        {/* Status bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 bg-[#151C32] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

          <JsonStatus
            status={status}
            message={message}
          />

          <span className="text-xs text-slate-500">
            {processingAction
              ? `Last action: ${processingAction}`
              : "JSON processing ready"}
          </span>

        </div>
      </div>

      {/* Information */}
      <div className="mt-8 flex gap-3 rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
        <Sparkles
          size={19}
          className="mt-0.5 shrink-0 text-violet-400"
        />

        <div>
          <h3 className="text-sm font-semibold text-white">
            Privacy-friendly JSON processing
          </h3>

          <p className="mt-1 text-sm leading-6 text-slate-400">
            Your JSON is processed directly in your browser.
            The formatter does not send your input to our server.
          </p>
        </div>
      </div>

    </div>
  );
}

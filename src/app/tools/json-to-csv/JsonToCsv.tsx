
"use client";

import { useState } from "react";
import {
  Braces,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Play,
  Trash2,
} from "lucide-react";

import JsonEditor from "../../components/tools/json-formatter/JsonEditor";
import JsonStatus from "../../components/tools/json-formatter/JsonStatus";

import { csvSampleJson } from "@/lib/json/csvSample";
import { convertJsonToCsv } from "@/lib/json/csvConverter";

type Status = "idle" | "success" | "error";

export default function JsonToCsv() {
  const [input, setInput] = useState(csvSampleJson);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState(
    "Enter a JSON array of objects and click Convert to CSV."
  );
  const [copied, setCopied] = useState(false);
  const [rowCount, setRowCount] = useState(0);
  const [columnCount, setColumnCount] = useState(0);

  const handleConvert = () => {
    const result = convertJsonToCsv(input);

    if (!result.success) {
      setOutput("");
      setRowCount(0);
      setColumnCount(0);
      setStatus("error");
      setMessage(result.error ?? "Unable to convert JSON.");
      return;
    }

    setOutput(result.output);
    setRowCount(result.rows);
    setColumnCount(result.columns);
    setStatus("success");

    setMessage(
      result.rows === 0
        ? "Valid JSON array, but no records were found."
        : "Successfully converted JSON to CSV!"
    );
  };

  const handleSample = () => {
    setInput(csvSampleJson);
    setOutput("");
    setRowCount(0);
    setColumnCount(0);
    setStatus("idle");
    setCopied(false);
    setMessage("Sample JSON loaded. Click Convert to CSV.");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setRowCount(0);
    setColumnCount(0);
    setStatus("idle");
    setCopied(false);
    setMessage("Enter a JSON array of objects to convert.");
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput("");
    setRowCount(0);
    setColumnCount(0);
    setStatus("idle");
    setCopied(false);
    setMessage("Click Convert to CSV to process your input.");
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

    const blob = new Blob(["\uFEFF", output], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "converted-data.csv";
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
          <span className="text-purple-400">JSON to CSV Converter</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">
            <FileSpreadsheet size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              JSON to CSV Converter
            </h1>
            <p className="mt-1 text-slate-400">
              Convert JSON arrays into CSV files instantly.
            </p>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={handleConvert}
          disabled={!input.trim()}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 font-medium text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Play size={17} />
          Convert to CSV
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
          {copied ? "Copied" : "Copy CSV"}
        </button>

        <button
          onClick={handleDownload}
          disabled={!output}
          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-slate-300 transition hover:border-purple-500 hover:text-white disabled:opacity-50"
        >
          <Download size={17} />
          Download CSV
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
        {/* JSON Input */}
        <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#151C32]">
          <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
            <span className="flex items-center gap-2 font-medium text-white">
              <Braces size={17} className="text-purple-400" />
              JSON Input
            </span>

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

        {/* CSV Output */}
        <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#151C32]">
          <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
            <span className="flex items-center gap-2 font-medium text-white">
              <FileSpreadsheet size={17} className="text-green-400" />
              CSV Output
            </span>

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

      {/* Conversion Statistics */}
      {status === "success" && (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#151C32] p-4">
            <p className="text-sm text-slate-400">Total records</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {rowCount}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#151C32] p-4">
            <p className="text-sm text-slate-400">Total columns</p>
            <p className="mt-2 text-2xl font-semibold text-white">
              {columnCount}
            </p>
          </div>
        </div>
      )}

      {/* Information */}
      <div className="mt-8 rounded-xl border border-slate-800 bg-[#151C32] p-5">
        <h2 className="mb-2 text-lg font-semibold text-white">
          What is JSON to CSV Conversion?
        </h2>

        <p className="text-sm leading-7 text-slate-400">
          JSON to CSV conversion transforms an array of JSON objects into
          comma-separated values. Each object becomes a row, and its
          properties become columns. This format is useful for opening
          structured data in spreadsheet applications such as Microsoft
          Excel and Google Sheets. Your data is processed locally in
          your browser.
        </p>
      </div>
    </section>
  );
}

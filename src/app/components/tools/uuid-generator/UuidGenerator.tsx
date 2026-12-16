
"use client";

import { useState } from "react";
import { Copy, Download, RefreshCw, ShieldCheck } from "lucide-react";

import { generateUuids, isValidUuid } from "@/lib/uuid";
import  JsonStatus  from "../json-formatter/JsonStatus";

export default function UuidGenerator() {
  const [count, setCount] = useState("5");
  const [uuids, setUuids] = useState<string[]>([]);
  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleGenerate = () => {
    const amount = Number(count);

    if (!Number.isInteger(amount) || amount < 1 || amount > 1000) {
      setStatus("error");
      setMessage("Please enter a number between 1 and 1,000.");
      return;
    }

    try {
      const generated = generateUuids(amount);

      setUuids(generated);
      setStatus("success");
      setMessage(`${generated.length} UUIDs generated successfully.`);
    } catch (error) {
      setUuids([]);
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to generate UUIDs."
      );
    }
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("success");
      setMessage(`${label} copied to clipboard.`);
    } catch {
      setStatus("error");
      setMessage("Unable to copy. Check your browser permissions.");
    }
  };

  const handleDownload = () => {
    if (uuids.length === 0) return;

    const blob = new Blob([uuids.join("\n")], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "devkithub-uuids.txt";
    link.click();

    URL.revokeObjectURL(url);

    setStatus("success");
    setMessage("UUIDs downloaded successfully.");
  };

  const handleClear = () => {
    setUuids([]);
    setCount("5");
    setStatus("idle");
    setMessage("");
  };

  const handleCountChange = (value: string) => {
    setCount(value);
    setStatus("idle");
    setMessage("");
  };

  const allValid = uuids.every(isValidUuid);

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-purple-400">
          <ShieldCheck size={20} />
          <span className="text-sm font-medium">Developer Tool</span>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          UUID Generator
        </h1>

        <p className="mt-3 max-w-2xl text-slate-400">
          Generate random UUID v4 identifiers instantly. Create
          single or multiple UUIDs and copy or download them.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
        <div className="mb-4">
          <label
            htmlFor="uuid-count"
            className="mb-2 block font-semibold text-white"
          >
            Number of UUIDs
          </label>

          <input
            id="uuid-count"
            type="number"
            min="1"
            max="1000"
            step="1"
            value={count}
            onChange={(e) => handleCountChange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0B1020] px-4 py-3 text-sm text-white outline-none transition focus:border-purple-500 sm:max-w-xs"
          />

          <p className="mt-2 text-xs text-slate-500">
            Generate between 1 and 1,000 UUIDs at a time.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleGenerate}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            <RefreshCw size={16} />
            Generate UUIDs
          </button>

          <button
            onClick={handleClear}
            className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5"
          >
            Clear
          </button>
        </div>

        <div className="mt-4">
          <JsonStatus status={status} message={message} />
        </div>
      </div>

      {uuids.length > 0 && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">
                Generated UUIDs
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {uuids.length} UUIDs · Version 4
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() =>
                  handleCopy(uuids.join("\n"), "All UUIDs")
                }
                className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-purple-300 transition hover:bg-white/5"
              >
                <Copy size={15} />
                Copy All
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5"
              >
                <Download size={15} />
                Download
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {uuids.map((uuid, index) => (
              <div
                key={uuid}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B1020] p-3 sm:p-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs text-slate-500">
                    UUID {index + 1}
                  </p>

                  <p className="break-all font-mono text-sm text-green-300">
                    {uuid}
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleCopy(uuid, `UUID ${index + 1}`)
                  }
                  aria-label={`Copy UUID ${index + 1}`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <Copy size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck
              size={15}
              className={allValid ? "text-green-400" : "text-red-400"}
            />
            {allValid
              ? "All generated UUIDs have valid UUID v4 formatting."
              : "One or more generated UUIDs are invalid."}
          </div>
        </div>
      )}

      <div className="mt-8 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <h2 className="font-semibold text-white">
          What is a UUID?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          A UUID (Universally Unique Identifier) is a 128-bit
          identifier commonly used to identify database records,
          users, sessions, and other resources without relying on
          sequential IDs.
        </p>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          UUID v4 is generated using random or pseudorandom values.
          It is widely used when applications need identifiers that
          can be generated independently.
        </p>
      </div>
    </section>
  );
}


"use client";

import { useEffect, useState } from "react";
import { Clock, Copy, RotateCcw } from "lucide-react";

import {
  convertDateToTimestamp,
  convertTimestamp,
  type TimestampUnit,
} from "@/lib/unixTimestamp";

import JsonStatus from "../json-formatter/JsonStatus";

type Mode = "to-date" | "to-timestamp";

export default function UnixTimestampConverter() {
  const [mode, setMode] = useState<Mode>("to-date");
  const [timestamp, setTimestamp] = useState("");
  const [unit, setUnit] = useState<TimestampUnit | "auto">("auto");
  const [dateInput, setDateInput] = useState("");
  const [now, setNow] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const [message, setMessage] = useState("");

  // Initialize browser-dependent values after hydration.
  useEffect(() => {
    setMounted(true);
    setNow(Date.now());

    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const timestampResult = timestamp.trim()
    ? convertTimestamp(timestamp, unit)
    : null;

  const dateResult = dateInput
    ? convertDateToTimestamp(dateInput)
    : null;

  // Consistent formatting across server and browser.
  const formatDate = (value: number) => {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    }).format(new Date(value));
  };

  const resetStatus = () => {
    setStatus("idle");
    setMessage("");
  };

  const handleModeChange = (nextMode: Mode) => {
    setMode(nextMode);
    setTimestamp("");
    setDateInput("");
    resetStatus();
  };

  const handleSample = () => {
    if (mode === "to-date") {
      setTimestamp("1735689600");
      setUnit("auto");
    } else {
      const sample = new Date("2025-01-01T00:00:00");
      const localValue = new Date(
        sample.getTime() -
          sample.getTimezoneOffset() * 60000
      )
        .toISOString()
        .slice(0, 16);

      setDateInput(localValue);
    }

    resetStatus();
  };

  const handleClear = () => {
    setTimestamp("");
    setDateInput("");
    resetStatus();
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("success");
      setMessage(`${label} copied to clipboard.`);
    } catch {
      setStatus("error");
      setMessage("Unable to copy. Check browser permissions.");
    }
  };

  const handleConvert = () => {
    if (mode === "to-date") {
      if (!timestamp.trim()) {
        setStatus("error");
        setMessage("Please enter a Unix timestamp.");
        return;
      }

      const result = convertTimestamp(timestamp, unit);

      if (!result.success) {
        setStatus("error");
        setMessage(result.error ?? "Invalid timestamp.");
        return;
      }

      setStatus("success");
      setMessage("Timestamp converted successfully.");
      return;
    }

    if (!dateInput) {
      setStatus("error");
      setMessage("Please select a date and time.");
      return;
    }

    const result = convertDateToTimestamp(dateInput);

    if (!result.success) {
      setStatus("error");
      setMessage(result.error ?? "Invalid date.");
      return;
    }

    setStatus("success");
    setMessage("Date converted successfully.");
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-12">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-purple-400">
          <Clock size={20} />
          <span className="text-sm font-medium">Developer Tool</span>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Unix Timestamp Converter
        </h1>

        <p className="mt-3 max-w-2xl text-slate-400">
          Convert Unix timestamps into readable dates and convert
          dates back into Unix timestamps in seconds or milliseconds.
        </p>
      </div>

      {/* Current timestamp */}
      <div className="mb-6 rounded-2xl border border-white/10 bg-[#151C32] p-5">
        <p className="text-sm text-slate-400">
          Current Unix Timestamp
        </p>

        <p className="mt-2 break-all font-mono text-2xl font-bold text-white">
          {now !== null ? Math.floor(now / 1000) : "Loading..."}
        </p>

        <p className="mt-2 text-sm text-slate-400">
          Milliseconds: {now !== null ? now : "Loading..."}
        </p>

        <p className="mt-1 text-sm text-slate-400">
          {now !== null ? formatDate(now) : "Loading date..."}
        </p>

        <button
          onClick={() =>
            now !== null &&
            handleCopy(String(Math.floor(now / 1000)), "Timestamp")
          }
          disabled={now === null}
          className="mt-4 flex items-center gap-2 text-sm text-purple-300 hover:text-purple-200 disabled:opacity-50"
        >
          <Copy size={15} />
          Copy Current Timestamp
        </button>
      </div>

      {/* Converter */}
      <div className="rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => handleModeChange("to-date")}
            className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              mode === "to-date"
                ? "bg-purple-600 text-white"
                : "border border-white/10 text-slate-300 hover:bg-white/5"
            }`}
          >
            Timestamp to Date
          </button>

          <button
            onClick={() => handleModeChange("to-timestamp")}
            className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              mode === "to-timestamp"
                ? "bg-purple-600 text-white"
                : "border border-white/10 text-slate-300 hover:bg-white/5"
            }`}
          >
            Date to Timestamp
          </button>
        </div>

        {mode === "to-date" ? (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <label className="font-semibold text-white">
                Unix Timestamp
              </label>

              <button
                onClick={handleSample}
                className="text-sm text-purple-300 hover:text-purple-200"
              >
                Load Sample
              </button>
            </div>

            <input
              value={timestamp}
              onChange={(e) => {
                setTimestamp(e.target.value);
                resetStatus();
              }}
              placeholder="Enter timestamp, e.g. 1735689600"
              inputMode="decimal"
              className="w-full rounded-xl border border-white/10 bg-[#0B1020] p-4 font-mono text-sm text-white outline-none transition focus:border-purple-500"
            />

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Timestamp Unit
              </label>

              <select
                value={unit}
                onChange={(e) => {
                  setUnit(e.target.value as TimestampUnit | "auto");
                  resetStatus();
                }}
                className="w-full rounded-lg border border-white/10 bg-[#0B1020] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="auto">Auto Detect</option>
                <option value="seconds">Seconds</option>
                <option value="milliseconds">Milliseconds</option>
              </select>
            </div>
          </>
        ) : (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <label className="font-semibold text-white">
                Select Date and Time
              </label>

              <button
                onClick={handleSample}
                className="text-sm text-purple-300 hover:text-purple-200"
              >
                Load Sample
              </button>
            </div>

            <input
              type="datetime-local"
              value={dateInput}
              onChange={(e) => {
                setDateInput(e.target.value);
                resetStatus();
              }}
              className="w-full rounded-xl border border-white/10 bg-[#0B1020] p-4 text-sm text-white outline-none transition focus:border-purple-500"
            />

            <p className="mt-2 text-xs text-slate-500">
              The selected date and time are interpreted in your local timezone.
            </p>
          </>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={handleConvert}
            className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            Convert
          </button>

          <button
            onClick={handleClear}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5"
          >
            <RotateCcw size={15} />
            Clear
          </button>
        </div>

        <div className="mt-4">
          <JsonStatus status={status} message={message} />
        </div>
      </div>

      {/* Timestamp to date result */}
      {mode === "to-date" &&
        timestampResult?.success &&
        status === "success" && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
            <h2 className="mb-5 font-semibold text-white">
              Converted Date
            </h2>

            <div className="space-y-4">
              <ResultRow label="UTC Date" value={timestampResult.utc} onCopy={handleCopy} />
              <ResultRow label="Local Date" value={timestampResult.local} onCopy={handleCopy} />
              <ResultRow label="Milliseconds" value={String(timestampResult.milliseconds)} onCopy={handleCopy} />
              <ResultRow label="Seconds" value={String(timestampResult.seconds)} onCopy={handleCopy} />
            </div>
          </div>
        )}

      {/* Date to timestamp result */}
      {mode === "to-timestamp" &&
        dateResult?.success &&
        status === "success" && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
            <h2 className="mb-5 font-semibold text-white">
              Converted Timestamp
            </h2>

            <div className="space-y-4">
              <ResultRow label="Unix Timestamp (Seconds)" value={String(dateResult.seconds)} onCopy={handleCopy} />
              <ResultRow label="Unix Timestamp (Milliseconds)" value={String(dateResult.milliseconds)} onCopy={handleCopy} />
              <ResultRow label="UTC Date" value={dateResult.utc} onCopy={handleCopy} />
            </div>
          </div>
        )}

      <div className="mt-8 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <h2 className="font-semibold text-white">
          What is a Unix Timestamp?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          A Unix timestamp represents the number of seconds elapsed since
          January 1, 1970, 00:00:00 UTC, also known as the Unix epoch.
          Some programming languages and systems use milliseconds instead
          of seconds.
        </p>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          This tool supports both formats and can automatically detect
          the likely unit based on the number of digits.
        </p>
      </div>
    </section>
  );
}

function ResultRow({
  label,
  value,
  onCopy,
}: {
  label: string;
  value: string;
  onCopy: (value: string, label: string) => void;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0B1020] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-400">{label}</p>

        <button
          onClick={() => onCopy(value, label)}
          className="flex items-center gap-2 text-xs text-purple-300 hover:text-purple-200"
        >
          <Copy size={14} />
          Copy
        </button>
      </div>

      <p className="mt-2 break-all font-mono text-sm text-white">
        {value}
      </p>
    </div>
  );
}


"use client";

import { useMemo, useState } from "react";
import { Copy, Regex, RotateCcw } from "lucide-react";
import { testRegex } from "@/lib/regexTester";
import  JsonStatus  from "../json-formatter/JsonStatus";

const samplePattern = String.raw`\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b`;

const sampleText = [
  "Contact our team:",
  "support@devkithub.com",
  "hello@example.com",
  "This is not a valid email: hello@",
].join("\n");

export default function RegexTester() {
  const [pattern, setPattern] = useState(samplePattern);
  const [flags, setFlags] = useState("i");
  const [input, setInput] = useState(sampleText);
  const [hasTested, setHasTested] = useState(true);
  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const result = useMemo(
    () => testRegex(pattern, flags, input),
    [pattern, flags, input]
  );

  const handleSample = () => {
    setPattern(samplePattern);
    setFlags("i");
    setInput(sampleText);
    setHasTested(true);
    setStatus("idle");
    setMessage("");
  };

  const handleClear = () => {
    setPattern("");
    setFlags("");
    setInput("");
    setHasTested(false);
    setStatus("idle");
    setMessage("");
  };

  const handleTest = () => {
    setHasTested(true);

    if (result.success) {
      setStatus("success");
      setMessage(
        `${result.matches.length} match${result.matches.length === 1 ? "" : "es"} found.`
      );
    } else {
      setStatus("error");
      setMessage(result.error ?? "Unable to test expression.");
    }
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("success");
      setMessage("Copied to clipboard.");
    } catch {
      setStatus("error");
      setMessage("Unable to copy. Check browser permissions.");
    }
  };

  const toggleFlag = (flag: string) => {
    setFlags((current) =>
      current.includes(flag)
        ? current.replace(flag, "")
        : current + flag
    );
    setHasTested(false);
    setStatus("idle");
    setMessage("");
  };

  const displayResult = hasTested ? result : null;

  const highlightedText = useMemo(() => {
    if (!displayResult?.success || displayResult.matches.length === 0) {
      return input;
    }

    const parts: { text: string; matched: boolean; key: number }[] = [];
    let cursor = 0;

    displayResult.matches.forEach((match, index) => {
      if (match.index > cursor) {
        parts.push({
          text: input.slice(cursor, match.index),
          matched: false,
          key: index * 2,
        });
      }

      if (match.end > match.index) {
        parts.push({
          text: input.slice(match.index, match.end),
          matched: true,
          key: index * 2 + 1,
        });
      }

      cursor = Math.max(cursor, match.end);
    });

    if (cursor < input.length) {
      parts.push({
        text: input.slice(cursor),
        matched: false,
        key: parts.length,
      });
    }

    return parts;
  }, [displayResult, input]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-purple-400">
          <Regex size={20} />
          <span className="text-sm font-medium">Developer Tool</span>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Regex Tester
        </h1>

        <p className="mt-3 max-w-2xl text-slate-400">
          Test regular expressions, find matches, inspect capture
          groups, and highlight matching text instantly.
        </p>
      </div>

      <div className="space-y-6 rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <label className="font-semibold text-white">
              Regular Expression
            </label>

            <button
              onClick={handleSample}
              className="text-sm text-purple-300 hover:text-purple-200"
            >
              Load Sample
            </button>
          </div>

          <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#0B1020] focus-within:border-purple-500">
            <span className="flex items-center px-3 font-mono text-slate-500">
              /
            </span>

            <input
              value={pattern}
              onChange={(e) => {
                setPattern(e.target.value);
                setHasTested(false);
                setStatus("idle");
              }}
              placeholder="Enter your regex..."
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent py-3 font-mono text-sm text-white outline-none"
            />

            <span className="flex items-center border-l border-white/10 px-3 font-mono text-purple-300">
              /{flags}
            </span>
          </div>
        </div>

        <div>
          <p className="mb-3 font-semibold text-white">
            Flags
          </p>

          <div className="flex flex-wrap gap-3">
            {[
              { flag: "g", label: "Global" },
              { flag: "i", label: "Case insensitive" },
              { flag: "m", label: "Multiline" },
              { flag: "s", label: "Dot all" },
              { flag: "u", label: "Unicode" },
            ].map(({ flag, label }) => (
              <label
                key={flag}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
              >
                <input
                  type="checkbox"
                  checked={flags.includes(flag)}
                  onChange={() => toggleFlag(flag)}
                  className="accent-purple-500"
                />
                <span className="font-mono text-purple-300">
                  {flag}
                </span>
                {label}
              </label>
            ))}
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Global matching is always enabled internally to find all matches.
            The g checkbox is retained for familiar regex notation.
          </p>
        </div>

        <div>
          <label className="mb-3 block font-semibold text-white">
            Test Text
          </label>

          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setHasTested(false);
              setStatus("idle");
            }}
            rows={7}
            spellCheck={false}
            placeholder="Enter text to test your regular expression..."
            className="w-full resize-y rounded-xl border border-white/10 bg-[#0B1020] p-4 font-mono text-sm leading-6 text-slate-200 outline-none transition focus:border-purple-500"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleTest}
            className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            Test Regex
          </button>

          <button
            onClick={handleClear}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5"
          >
            <RotateCcw size={15} />
            Clear
          </button>
        </div>

        {hasTested && (
          <JsonStatus status={status} message={message} />
        )}
      </div>

      {displayResult && (
        <>
          {displayResult.success ? (
            <>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#151C32] p-4">
                  <p className="text-sm text-slate-400">Total Matches</p>
                  <p className="mt-2 text-2xl font-bold text-white">
                    {displayResult.matches.length}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#151C32] p-4">
                  <p className="text-sm text-slate-400">Pattern</p>
                  <p className="mt-2 break-all font-mono text-sm text-purple-300">
                    /{pattern}/{flags}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#151C32] p-5">
                <h2 className="mb-4 font-semibold text-white">
                  Match Highlighting
                </h2>

                <pre className="whitespace-pre-wrap break-words rounded-xl bg-[#0B1020] p-4 font-mono text-sm leading-7 text-slate-300">
                  {typeof highlightedText === "string"
                    ? highlightedText
                    : highlightedText.map((part) =>
                        part.matched ? (
                          <mark
                            key={part.key}
                            className="rounded bg-purple-500/40 text-purple-100"
                          >
                            {part.text}
                          </mark>
                        ) : (
                          <span key={part.key}>{part.text}</span>
                        )
                      )}
                </pre>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#151C32] p-5">
                <h2 className="mb-4 font-semibold text-white">
                  Match Details
                </h2>

                {displayResult.matches.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    No matches found.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {displayResult.matches.map((match, index) => (
                      <div
                        key={`${match.index}-${index}`}
                        className="rounded-xl border border-white/10 bg-[#0B1020] p-4"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-semibold text-purple-300">
                            Match {index + 1}
                          </span>

                          <button
                            onClick={() => handleCopy(match.value)}
                            className="text-slate-400 hover:text-white"
                            aria-label={`Copy match ${index + 1}`}
                          >
                            <Copy size={15} />
                          </button>
                        </div>

                        <p className="break-all font-mono text-sm text-white">
                          {match.value || "(empty match)"}
                        </p>

                        <p className="mt-2 text-xs text-slate-500">
                          Start: {match.index} · End: {match.end}
                        </p>

                        {match.groups.length > 0 && (
                          <div className="mt-3 border-t border-white/10 pt-3">
                            <p className="mb-2 text-xs font-semibold text-slate-400">
                              Capture Groups
                            </p>

                            {match.groups.map((group, groupIndex) => (
                              <p
                                key={groupIndex}
                                className="break-all text-xs text-slate-300"
                              >
                                Group {groupIndex + 1}:{" "}
                                {group ?? "(undefined)"}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {displayResult.matches.length >= 1000 && (
                <p className="mt-3 text-sm text-amber-300">
                  Showing the first 1,000 matches.
                </p>
              )}
            </>
          ) : (
            <div className="mt-6 rounded-xl border border-red-400/20 bg-red-400/5 p-4">
              <p className="font-semibold text-red-300">
                Invalid regular expression
              </p>
              <p className="mt-2 break-words text-sm text-slate-400">
                {displayResult.error}
              </p>
            </div>
          )}
        </>
      )}

      <div className="mt-8 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <h2 className="font-semibold text-white">
          What is a Regular Expression?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          A regular expression (regex) is a sequence of characters
          used to define a search pattern. Developers use regex for
          validation, searching, extracting data, and replacing text.
          This tester uses JavaScript regular expression syntax.
        </p>
      </div>
    </section>
  );
}

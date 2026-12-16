
"use client";

import { useState } from "react";
import {
  Copy,
  Code,
  RotateCcw,
  ArrowLeftRight,
} from "lucide-react";

import {
  processHtmlEntity,
  type HtmlEntityAction,
} from "@/lib/htmlEntity";

import  JsonStatus  from "../json-formatter/JsonStatus";

export default function HtmlEntityConverter() {
  const [action, setAction] = useState<HtmlEntityAction>("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [encodeUnicode, setEncodeUnicode] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const [message, setMessage] = useState("");

  const resetStatus = () => {
    setStatus("idle");
    setMessage("");
  };

  const handleConvert = () => {
    const result = processHtmlEntity(
      input,
      action,
      encodeUnicode
    );

    if (!result.success) {
      setOutput("");
      setStatus("error");
      setMessage(result.error ?? "Unable to process HTML entities.");
      return;
    }

    setOutput(result.output);
    setStatus("success");
    setMessage(
      action === "encode"
        ? "HTML entities encoded successfully."
        : "HTML entities decoded successfully."
    );
  };

  const handleActionChange = (nextAction: HtmlEntityAction) => {
    setAction(nextAction);
    setInput("");
    setOutput("");
    resetStatus();
  };

  const handleSample = () => {
    if (action === "encode") {
      setInput(
        '<h1>Hello & welcome!</h1>\n<p>Price: "₹500" & 50% off.</p>'
      );
    } else {
      setInput(
        "&lt;h1&gt;Hello &amp; welcome!&lt;/h1&gt;\n&lt;p&gt;Price: &quot;500&quot; &amp; 50% off.&lt;/p&gt;"
      );
    }

    setOutput("");
    resetStatus();
  };

  const handleSwap = () => {
    if (!output) return;

    setInput(output);
    setOutput("");
    setAction((current) =>
      current === "encode" ? "decode" : "encode"
    );
    resetStatus();
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    resetStatus();
  };

  const handleCopy = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setStatus("success");
      setMessage("Output copied to clipboard.");
    } catch {
      setStatus("error");
      setMessage("Unable to copy. Check browser permissions.");
    }
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-purple-400">
          <Code size={20} />
          <span className="text-sm font-medium">Developer Tool</span>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          HTML Entity Encoder / Decoder
        </h1>

        <p className="mt-3 max-w-2xl text-slate-400">
          Encode special HTML characters into entities or decode
          HTML entities back into readable text.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
        {/* Action selector */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => handleActionChange("encode")}
            className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
              action === "encode"
                ? "bg-purple-600 text-white"
                : "border border-white/10 text-slate-300 hover:bg-white/5"
            }`}
          >
            Encode HTML
          </button>

          <button
            onClick={() => handleActionChange("decode")}
            className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
              action === "decode"
                ? "bg-purple-600 text-white"
                : "border border-white/10 text-slate-300 hover:bg-white/5"
            }`}
          >
            Decode HTML
          </button>
        </div>

        {/* Input */}
        <div className="mb-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="html-entity-input"
              className="font-semibold text-white"
            >
              {action === "encode" ? "Plain Text / HTML" : "HTML Entities"}
            </label>

            <button
              onClick={handleSample}
              className="text-sm text-purple-300 hover:text-purple-200"
            >
              Load Sample
            </button>
          </div>

          <textarea
            id="html-entity-input"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setOutput("");
              resetStatus();
            }}
            placeholder={
              action === "encode"
                ? "Enter text or HTML to encode..."
                : "Enter HTML entities to decode..."
            }
            rows={8}
            spellCheck={false}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#0B1020] p-4 font-mono text-sm leading-6 text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-purple-500"
          />

          <div className="mt-2 text-xs text-slate-500">
            {input.length} characters
          </div>
        </div>

        {/* Unicode option */}
        {action === "encode" && (
          <label className="mb-5 flex cursor-pointer items-center gap-3 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={encodeUnicode}
              onChange={(e) => {
                setEncodeUnicode(e.target.checked);
                setOutput("");
                resetStatus();
              }}
              className="h-4 w-4 accent-purple-500"
            />
            Encode non-ASCII characters as numeric entities
          </label>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleConvert}
            disabled={!input.length}
            className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {action === "encode" ? "Encode HTML" : "Decode HTML"}
          </button>

          <button
            onClick={handleSwap}
            disabled={!output}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowLeftRight size={15} />
            Swap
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

      {/* Output */}
      {output !== "" && status === "success" && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">
                {action === "encode" ? "Encoded Output" : "Decoded Output"}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                {output.length} characters
              </p>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-purple-300 transition hover:bg-white/5"
            >
              <Copy size={15} />
              Copy Output
            </button>
          </div>

          <textarea
            value={output}
            readOnly
            rows={8}
            spellCheck={false}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#0B1020] p-4 font-mono text-sm leading-6 text-green-300 outline-none"
          />
        </div>
      )}

      {/* Information */}
      <div className="mt-8 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <h2 className="font-semibold text-white">
          What are HTML Entities?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          HTML entities represent reserved characters and other
          characters using special codes. For example, &amp; is
          represented by &amp;amp;, and the less-than symbol is
          represented by &amp;lt;.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-3 pr-4">Character</th>
                <th className="py-3 pr-4">Entity</th>
                <th className="py-3">Description</th>
              </tr>
            </thead>

            <tbody className="text-slate-300">
              {[
                ["&", "&amp;", "Ampersand"],
                ["<", "&lt;", "Less than"],
                [">", "&gt;", "Greater than"],
                ['"', "&quot;", "Double quote"],
                ["'", "&#39;", "Single quote"],
              ].map(([character, entity, description]) => (
                <tr
                  key={entity}
                  className="border-b border-white/5"
                >
                  <td className="py-3 pr-4 font-mono">{character}</td>
                  <td className="py-3 pr-4 font-mono text-purple-300">
                    {entity}
                  </td>
                  <td className="py-3">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <h2 className="font-semibold text-white">
          Privacy and Security
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          All conversions happen locally in your browser. Your text
          is not uploaded to a server. When using decoded HTML in a
          website, remember to apply appropriate output-context
          escaping and sanitization.
        </p>
      </div>
    </section>
  );
}

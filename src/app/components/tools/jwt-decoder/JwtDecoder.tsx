
"use client";

import { useState } from "react";
import { Copy, FileText, RotateCcw } from "lucide-react";

import { decodeJwt, DecodedJwt } from "@/lib/jwtDecoder";
import  JsonEditor  from "../json-formatter/JsonEditor";
import  JsonStatus  from "../json-formatter/JsonStatus";

const createSampleToken = () => {
  const encode = (value: object) =>
    btoa(JSON.stringify(value))
      .replace(/=/g, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_");

  const header = encode({
    alg: "HS256",
    typ: "JWT",
  });

  const payload = encode({
    sub: "1234567890",
    name: "DevKitHub User",
    role: "developer",
    iat: 1893456000,
    exp: 1924992000,
  });

  // Demonstration only: this is not a valid verified signature.
  return `${header}.${payload}.sample-signature`;
};

export default function JwtDecoder() {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<DecodedJwt | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleDecode = () => {
    const result = decodeJwt(token);

    if (!result.success) {
      setDecoded(null);
      setError(result.error);
      setStatus("error");
      setMessage(result.error);
      return;
    }

    setDecoded(result.data);
    setError("");
    setStatus("success");
    setMessage("JWT decoded successfully.");
  };

  const handleSample = () => {
    setToken(createSampleToken());
    setDecoded(null);
    setError("");
    setStatus("idle");
    setMessage("");
  };

  const handleClear = () => {
    setToken("");
    setDecoded(null);
    setError("");
    setStatus("idle");
    setMessage("");
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("success");
      setMessage("Copied to clipboard.");
    } catch {
      setStatus("error");
      setMessage("Unable to copy. Check your browser permissions.");
    }
  };

  const headerOutput = decoded
    ? JSON.stringify(decoded.header, null, 2)
    : "";

  const payloadOutput = decoded
    ? JSON.stringify(decoded.payload, null, 2)
    : "";

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-purple-400">
          <FileText size={20} />
          <span className="text-sm font-medium">Developer Tool</span>
        </div>

        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          JWT Decoder
        </h1>

        <p className="mt-3 max-w-2xl text-slate-400">
          Decode JSON Web Tokens and inspect their header, payload,
          and standard claims directly in your browser.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#151C32] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <label className="font-semibold text-white">
            JWT Token
          </label>

          <button
            onClick={handleSample}
            className="text-sm text-purple-300 hover:text-purple-200"
          >
            Load Sample
          </button>
        </div>

        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Paste your JWT token here..."
          rows={5}
          spellCheck={false}
          className="w-full resize-y rounded-xl border border-white/10 bg-[#0B1020] p-4 font-mono text-sm text-slate-200 outline-none transition focus:border-purple-500"
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={handleDecode}
            className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
          >
            Decode JWT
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

        {error && (
          <p className="mt-3 text-sm text-red-400">{error}</p>
        )}
      </div>

      {decoded && (
        <div className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-[#151C32] p-4">
              <p className="text-sm text-slate-400">Algorithm</p>
              <p className="mt-2 font-semibold text-white">
                {String(decoded.header.alg ?? "Not specified")}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#151C32] p-4">
              <p className="text-sm text-slate-400">Issued At</p>
              <p className="mt-2 text-sm font-semibold text-white">
                {decoded.issuedAt ?? "Not provided"}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#151C32] p-4">
              <p className="text-sm text-slate-400">Expiration</p>
              <p className="mt-2 text-sm font-semibold text-white">
                {decoded.expired === null
                  ? "No expiration claim"
                  : decoded.expired
                    ? "Expired"
                    : "Not expired"}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-white/10 bg-[#151C32] p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-white">
                  Header
                </h2>

                <button
                  onClick={() => handleCopy(headerOutput)}
                  className="flex items-center gap-2 text-sm text-purple-300 hover:text-purple-200"
                >
                  <Copy size={15} />
                  Copy
                </button>
              </div>

              <JsonEditor
                value={headerOutput}
                onChange={() => {}}
                readOnly
                height="240px"
              />
            </div>

            <div className="min-w-0 rounded-2xl border border-white/10 bg-[#151C32] p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-white">
                  Payload
                </h2>

                <button
                  onClick={() => handleCopy(payloadOutput)}
                  className="flex items-center gap-2 text-sm text-purple-300 hover:text-purple-200"
                >
                  <Copy size={15} />
                  Copy
                </button>
              </div>

              <JsonEditor
                value={payloadOutput}
                onChange={() => {}}
                readOnly
                height="240px"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#151C32] p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-semibold text-white">
                Signature
              </h2>

              <button
                onClick={() => handleCopy(decoded.signature)}
                className="flex items-center gap-2 text-sm text-purple-300 hover:text-purple-200"
              >
                <Copy size={15} />
                Copy
              </button>
            </div>

            <p className="break-all font-mono text-xs leading-6 text-slate-400">
              {decoded.signature || "Empty signature"}
            </p>
          </div>

          <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
            <p className="text-sm font-semibold text-amber-300">
              Important security notice
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Decoding does not verify a JWT signature. The displayed
              header and payload can be read without knowing the
              signing secret. Do not trust the token's contents until
              its signature has been verified by your application.
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 rounded-xl border border-white/10 bg-[#151C32] p-5">
        <h2 className="font-semibold text-white">
          What is a JWT?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          A JSON Web Token (JWT) is a compact format commonly used
          to transmit claims between parties. A signed JWT typically
          contains three Base64URL-encoded parts: a header, a payload,
          and a signature, separated by dots.
        </p>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          This tool decodes the first two parts and displays the
          signature as text. It does not perform cryptographic
          signature verification.
        </p>
      </div>
    </section>
  );
}


"use client";

import {
  Braces,
  Copy,
  Download,
  Trash2,
  WandSparkles,
  Minimize2,
  CheckCircle2,
} from "lucide-react";

interface EditorToolbarProps {
  onFormat: () => void;
  onMinify: () => void;
  onValidate: () => void;
  onCopy: () => void;
  onDownload: () => void;
  onClear: () => void;
  onSample: () => void;
  disabled?: boolean;
}

export default function EditorToolbar({
  onFormat,
  onMinify,
  onValidate,
  onCopy,
  onDownload,
  onClear,
  onSample,
  disabled = false,
}: EditorToolbarProps) {
  const buttonClass =
    "inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#151C32] p-3">

      <button
        onClick={onFormat}
        disabled={disabled}
        className={`${buttonClass} border-violet-500/30 bg-violet-600 text-white hover:bg-violet-500`}
      >
        <WandSparkles size={15} />
        Format
      </button>

      <button onClick={onMinify} disabled={disabled} className={buttonClass}>
        <Minimize2 size={15} />
        Minify
      </button>

      <button onClick={onValidate} disabled={disabled} className={buttonClass}>
        <CheckCircle2 size={15} />
        Validate
      </button>

      <div className="mx-1 hidden h-6 w-px bg-white/10 sm:block" />

      <button onClick={onSample} className={buttonClass}>
        <Braces size={15} />
        Sample
      </button>

      <button onClick={onCopy} disabled={disabled} className={buttonClass}>
        <Copy size={15} />
        Copy
      </button>

      <button onClick={onDownload} disabled={disabled} className={buttonClass}>
        <Download size={15} />
        Download
      </button>

      <button onClick={onClear} className={buttonClass}>
        <Trash2 size={15} />
        Clear
      </button>
    </div>
  );
}

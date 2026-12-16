
"use client";

import CodeMirror from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";

interface JsonEditorProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
  height?: string;
}

export default function JsonEditor({
  value,
  onChange,
  readOnly = false,
  height = "420px",
}: JsonEditorProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10">
      <CodeMirror
        value={value}
        height={height}
        theme={oneDark}
        extensions={[
          json(),
          EditorView.lineWrapping,
          EditorView.theme({
            "&": {
              backgroundColor: "#111827",
              fontSize: "13px",
            },
            ".cm-gutters": {
              backgroundColor: "#111827",
              borderRight: "1px solid #263044",
            },
            ".cm-activeLine": {
              backgroundColor: "#ffffff08",
            },
            ".cm-activeLineGutter": {
              backgroundColor: "#ffffff08",
            },
            "&.cm-focused": {
              outline: "none",
            },
          }),
        ]}
        onChange={onChange}
        readOnly={readOnly}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          highlightActiveLine: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          highlightSelectionMatches: true,
        }}
      />
    </div>
  );
}

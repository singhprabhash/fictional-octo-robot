"use client";

import { useEffect, useRef } from "react";
import Editor, { useMonaco } from "@monaco-editor/react";
import { useEventLoopStore } from "@/lib/store";

export default function CodeEditor() {
  const { code, setCode, highlightedLine } = useEventLoopStore();
  const editorRef = useRef<any>(null);
  const monaco = useMonaco();
  const decorationsRef = useRef<string[]>([]);

  // Handle line highlighting
  useEffect(() => {
    if (editorRef.current && monaco) {
      const editor = editorRef.current;

      const newDecorations: any[] = [];

      if (typeof highlightedLine === "number") {
        newDecorations.push({
          range: new monaco.Range(highlightedLine, 1, highlightedLine, 1),
          options: {
            isWholeLine: true,
            className: "highlight-line"
          }
        });
      }

      decorationsRef.current = editor.deltaDecorations(
        decorationsRef.current,
        newDecorations
      );

      if (highlightedLine) {
        editor.revealLineInCenter(highlightedLine);
      }
    }
  }, [highlightedLine, monaco]);


  function handleEditorDidMount(editor: any) {
    editorRef.current = editor;
  }

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border border-slate-700 shadow-xl flex flex-col">
      <div className="bg-slate-800 text-xs text-slate-400 px-4 py-2 border-b border-slate-700 flex justify-between items-center shrink-0">
        <span>main.js</span>
        <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded">JavaScript</span>
      </div>
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            fontFamily: "monospace",
          }}
        />
      </div>
    </div>
  )
}
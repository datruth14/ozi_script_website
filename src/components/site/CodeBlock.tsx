"use client";

import { useState } from "react";

export type CodeFile = {
  label: string;
  code: string;
  language?: string;
};

export default function CodeBlock({
  files,
  title = "Example",
  className = "",
}: {
  files: CodeFile[];
  title?: string;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const file = files[Math.min(active, files.length - 1)];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(file.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={`w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-900/20 ${className}`}>
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-1">
          <span className="mr-2 hidden text-[11px] font-semibold uppercase tracking-wider text-slate-400 sm:inline">
            {title}
          </span>
          <div className="ozi-scrollbar flex min-w-0 flex-1 overflow-x-auto">
            {files.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActive(index)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  index === active
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={copy}
          className="ml-2 flex-none rounded-md border border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
          aria-label={`Copy ${file.label} code`}
        >
          <i className={copied ? "fas fa-check text-emerald-400" : "fas fa-copy"} aria-hidden="true"></i>
          <span className="ml-1.5 hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <div className="ozi-scrollbar max-w-full overflow-x-auto px-4 py-4">
        <pre className="max-w-full text-[12px] leading-6 text-slate-100 sm:text-[13px]">
          <code>{file.code}</code>
        </pre>
      </div>
      {file.language && (
        <div className="border-t border-slate-800 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          {file.language}
        </div>
      )}
    </div>
  );
}

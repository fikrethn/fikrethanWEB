"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useTypewriter } from "@/lib/useTypewriter";

interface TerminalLine {
  command: string;
  output: string;
}

interface TerminalBlockProps {
  title?: string;
  lines: TerminalLine[];
  className?: string;
}

function Line({
  line,
  active,
  onCommandDone,
}: {
  line: TerminalLine;
  active: boolean;
  onCommandDone: () => void;
}) {
  const { output: typedCommand, done: commandDone } = useTypewriter(line.command, {
    speed: 34,
    start: active,
    onDone: onCommandDone,
  });

  return (
    <div className="mb-4 last:mb-0">
      <div className="flex flex-wrap items-center gap-2 text-accent-cyan">
        <span className="select-none text-accent-purple">$</span>
        <span className="font-mono">{active ? typedCommand : ""}</span>
        {active && !commandDone && (
          <span className="inline-block h-4 w-2 animate-blink bg-accent-cyan" />
        )}
      </div>
      {commandDone && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-2 whitespace-pre-line font-mono text-sm leading-relaxed text-ink-muted sm:text-base"
        >
          {line.output}
        </motion.p>
      )}
    </div>
  );
}

export default function TerminalBlock({
  title = "guest@fikrethan:~",
  lines,
  className = "",
}: TerminalBlockProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-xl border border-editor-border bg-editor-card shadow-card ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-editor-border bg-editor-elevated px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-accent-red/80" />
        <span className="h-3 w-3 rounded-full bg-accent-orange/80" />
        <span className="h-3 w-3 rounded-full bg-accent-green/80" />
        <span className="ml-3 truncate font-mono text-xs text-ink-dim">{title}</span>
      </div>
      <div className="terminal-scrollbar overflow-x-auto p-5 sm:p-6">
        {lines.map((line, idx) => (
          <div key={idx} className={idx > activeIndex ? "hidden" : ""}>
            <Line
              line={line}
              active={inView && idx <= activeIndex}
              onCommandDone={() => {
                if (idx === activeIndex) {
                  setTimeout(() => setActiveIndex((prev) => Math.max(prev, idx + 1)), 150);
                }
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

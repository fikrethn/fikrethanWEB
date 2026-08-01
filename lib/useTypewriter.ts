"use client";

import { useEffect, useState } from "react";

export function useTypewriter(
  text: string,
  options: { speed?: number; start?: boolean; onDone?: () => void } = {}
) {
  const { speed = 28, start = true, onDone } = options;
  const [prevText, setPrevText] = useState(text);
  const [output, setOutput] = useState("");
  const [done, setDone] = useState(text.length === 0);

  if (text !== prevText) {
    setPrevText(text);
    setOutput("");
    setDone(text.length === 0);
  }

  useEffect(() => {
    if (!start || !text) return;

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setOutput(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
        onDone?.();
      }
    }, speed);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, start, speed]);

  return { output, done };
}

import React, { useEffect, useRef } from "react";
import katex from "katex";

interface MathExpressionTextProps {
  expression?: string;
  displayMode?: boolean;
  className?: string;
}

export const MathExpressionText: React.FC<MathExpressionTextProps> = ({
  expression,
  displayMode = true,
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !expression) return;
    try {
      const cleaned = expression.replace(/^\$\$|\$\$$/g, "").replace(/^\$|\$$/g, "").trim();
      katex.render(cleaned, containerRef.current, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: false
      });
    } catch {
      if (containerRef.current) {
        containerRef.current.textContent = expression;
      }
    }
  }, [expression, displayMode]);

  if (!expression) return null;

  return (
    <div
      ref={containerRef}
      className={`my-2 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-slate-900 font-mono text-sm ${className}`}
    />
  );
};

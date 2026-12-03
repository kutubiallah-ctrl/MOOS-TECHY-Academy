import React, { useEffect, useRef } from "react";
import katex from "katex";

const InlineKatexSpan: React.FC<{ tex: string; displayMode?: boolean }> = ({
  tex,
  displayMode = false
}) => {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!spanRef.current) return;
    try {
      katex.render(tex, spanRef.current, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: false
      });
    } catch {
      if (spanRef.current) {
        spanRef.current.textContent = tex;
      }
    }
  }, [tex, displayMode]);

  return (
    <span
      ref={spanRef}
      className={displayMode ? "block my-1.5 overflow-x-auto" : "inline-block align-middle mx-0.5"}
    />
  );
};

interface WaecRichTextProps {
  text?: string | null;
  className?: string;
}

/**
 * Renders WAEC instructional prose cleanly while safely rendering any inline
 * ($...$) or block ($$...$$) LaTeX segments via KaTeX DOM refs.
 */
export const WaecRichText: React.FC<WaecRichTextProps> = ({ text, className = "" }) => {
  if (!text) return null;

  const segments = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <span className={className}>
      {segments.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
          return <InlineKatexSpan key={idx} tex={part.slice(2, -2).trim()} displayMode />;
        }
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          return <InlineKatexSpan key={idx} tex={part.slice(1, -1).trim()} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};

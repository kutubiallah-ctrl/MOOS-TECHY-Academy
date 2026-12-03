import React from "react";

interface WaecSvgDiagramProps {
  diagramUrl?: string;
  diagramSvg?: string;
  caption?: string;
}

function sanitizeInlineSvg(rawSvg: string): string {
  return rawSvg
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, "")
    .replace(/javascript:/gi, "");
}

export const WaecSvgDiagram: React.FC<WaecSvgDiagramProps> = ({
  diagramUrl,
  diagramSvg,
  caption
}) => {
  if (!diagramUrl && !diagramSvg) return null;

  const safeSvg = diagramSvg ? sanitizeInlineSvg(diagramSvg) : "";
  const isSafeUrl =
    diagramUrl &&
    (diagramUrl.startsWith("https://") ||
      diagramUrl.startsWith("http://") ||
      diagramUrl.startsWith("/") ||
      diagramUrl.startsWith("data:image/"));

  return (
    <figure className="my-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
      {isSafeUrl ? (
        <img
          src={diagramUrl}
          alt={caption || "WAEC educational diagram"}
          className="mx-auto max-h-56 w-auto rounded-lg object-contain"
        />
      ) : (
        <div
          className="mx-auto max-w-sm overflow-hidden rounded-lg"
          // Sanitized SVG markup from curated syllabus/editorial diagram field
          dangerouslySetInnerHTML={{ __html: safeSvg }}
        />
      )}
      {caption && (
        <figcaption className="mt-2 text-center text-xs font-medium text-slate-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

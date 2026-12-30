import Image from "next/image";
import type { ReactNode } from "react";
import { credentialBadges, strengths, toolkit, type ToolIcon } from "@/lib/toolkit";

const ICONS: Record<ToolIcon, ReactNode> = {
  // Two towers on a ground line
  building: <path d="M3 21h18M5 21V5l7-2v18M12 9h7v12M8 8v0M8 12v0M8 16v0M15.5 13v0M15.5 17v0" />,
  // Two volumes overlapping
  clash: (
    <>
      <path d="M3.5 3.5h11v11h-11zM9.5 9.5h11v11h-11z" />
      <path d="M9.5 9.5h5v5h-5z" fill="currentColor" />
    </>
  ),
  // Drafting compass
  compass: <path d="M12 2.5v2M12 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM11.2 8.3 6 21M12.8 8.3 18 21M5.5 14.5c4 3 9 3 13 0" />,
  // Visual script
  nodes: <path d="M3 4.5h6v4H3zM3 15.5h6v4H3zM15 10h6v4h-6zM9 6.5c4 0 2 5.5 6 5.5M9 17.5c4 0 2-5.5 6-5.5" />,
  // Box in isometric view
  volume: <path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4zM4 7.4l8 4.6 8-4.6M12 12v9.2" />,
  // Sun over a horizon
  sun: <path d="M2.5 18.5h19M6 18.5a6 6 0 0 1 12 0M12 5v3.5M3.8 9.8l2.5 2M20.2 9.8l-2.5 2M7 21.5h10" />,
  // Shared cloud model
  cloud: <path d="M7 19h10.2a4.3 4.3 0 0 0 .6-8.6A6 6 0 0 0 6.3 9.4 4.9 4.9 0 0 0 7 19ZM9 14l2.2 2.2L15 12.4" />,
  // Stacked floor plates
  layers: <path d="m12 3 9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" />,
  // Controlled documents
  documents: <path d="M8 6.5V3h8.5L20 6.5V17h-4M4 6.5h8.5L16 10v11H4zM7 13h6M7 17h6" />,
};

function Badges() {
  const ready = credentialBadges.filter((b) => b.url && b.image);
  if (ready.length === 0) return null;
  return (
    <div>
      <h3 className="cv-label">Verified credentials</h3>
      <ul className="grid grid-cols-2 gap-4">
        {ready.map((badge) => (
          <li key={badge.title}>
            <a href={badge.url} target="_blank" rel="noreferrer" className="tk-badge">
              <Image src={badge.image} alt="" width={110} height={110} />
              <span>{badge.title.split(": ")[1]}</span>
              <small>Verify on Credly, {badge.year}</small>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Credentials, then software tiles with a note on hover, focus or tap. */
export function Toolkit() {
  return (
    <div className="space-y-8">
      <Badges />

      {toolkit.map((group) => (
        <div key={group.label}>
          <h3 className="cv-label">{group.label}</h3>
          <ul className="tk-grid">
            {group.tools.map((tool) => (
              <li key={tool.name}>
                <button
                  type="button"
                  className="tk"
                  aria-label={`${tool.name}: ${tool.use}${tool.certified ? ". Autodesk Certified Professional" : ""}`}
                >
                  <span className={`tk-tile tk-${tool.tone}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      {ICONS[tool.icon]}
                    </svg>
                    {tool.certified && <span className="tk-cert">✓</span>}
                  </span>
                  <span className="tk-name" aria-hidden="true">{tool.name}</span>
                  <span className="tk-tip" aria-hidden="true">
                    {tool.use}
                    {tool.certified && <em>Autodesk Certified</em>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h3 className="cv-label">Also handles</h3>
        <ul className="tk-chips">
          {strengths.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

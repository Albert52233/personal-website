"use client";
import { useState } from "react";

const layers = [
  {
    name: "Interface",
    tech: "Gallery workspace",
    code: "01",
    detail:
      "The gallery interface lets users browse images and work in a shared workspace.",
    icon: "▦",
  },
  {
    name: "Application",
    tech: "Spring Boot · WebSocket",
    code: "02",
    detail:
      "REST APIs handle application operations. WebSocket sessions coordinate real-time collaboration.",
    icon: "⌘",
  },
  {
    name: "Data & storage",
    tech: "Redis · MySQL · COS",
    code: "03",
    detail:
      "Caching supports repeated reads, MySQL stores metadata, and object storage holds image files.",
    icon: "▤",
  },
];
export default function Architecture() {
  const [selected, setSelected] = useState(1);
  return (
    <div className="architecture-card">
      <div className="diagram-caption">
        <span className="small-status" /> PROJECT ANATOMY{" "}
        <span className="diagram-version">01 / 03</span>
      </div>
      <div className="diagram-heading">
        One product.
        <br />
        Every layer considered.
      </div>
      <div
        className="architecture-layers"
        role="group"
        aria-label="Explore the Cloud Gallery architecture"
      >
        {layers.map((layer, index) => (
          <div key={layer.name} className="layer-wrap">
            <button
              className={`architecture-layer ${selected === index ? "is-selected" : ""}`}
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              aria-controls="layer-description"
            >
              <span className="layer-icon" aria-hidden="true">
                {layer.icon}
              </span>
              <span>
                <strong>{layer.name}</strong>
                <small>{layer.tech}</small>
              </span>
              <span className="layer-number">{layer.code}</span>
            </button>
            {index < layers.length - 1 && (
              <div className="layer-connector" aria-hidden="true">
                <span>↓</span>
                <span>↑</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div
        className="layer-description"
        id="layer-description"
        aria-live="polite"
      >
        <span className="mono">
          {layers[selected].code} / {layers[selected].name}
        </span>
        <p>{layers[selected].detail}</p>
      </div>
      <div className="diagram-footnote">
        <span>Collaborative Cloud Gallery</span>
        <span>Explore a layer ↗</span>
      </div>
    </div>
  );
}

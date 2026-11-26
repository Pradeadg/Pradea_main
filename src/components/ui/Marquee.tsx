"use client";

import { useState } from "react";
import { proofItems } from "@/data/skills";

export default function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="proofWrapper">
      <div className={`proofBar ${paused ? "paused" : ""}`}>
        <div className="proofTrack" aria-hidden="true">
          {[...proofItems, ...proofItems].map((item, index) => (
            <span className="proofItem" key={index}>
              {item}
            </span>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {proofItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button
        type="button"
        className="marqueeToggle"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play skills ticker" : "Pause skills ticker"}
        aria-pressed={paused}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}

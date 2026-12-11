"use client";

import Image from "next/image";
import { useState } from "react";

type Shot = { image: string; alt: string; title: string; caption: string };

/**
 * Slider "rencana ↔ kondisi lapangan". Pengunjung sendiri yang menggeser
 * garis pembatas untuk membandingkan janji (ilustrasi) dengan kenyataan (foto).
 * Dapat digeser dengan jari, mouse, atau tombol panah keyboard.
 */
export function ProgressCompare({ plan, actual }: { plan: Shot; actual: Shot }) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="m-0 flex flex-col gap-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card bg-cream select-none">
        <Image
          src={actual.image}
          alt={actual.alt}
          fill
          sizes="(min-width: 1024px) 740px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={plan.image} alt={plan.alt} fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" />
        </div>

        <span className="absolute top-3 left-3 rounded-full bg-[rgba(30,20,12,0.75)] px-3 py-1 text-cap text-paper">
          {plan.title}
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-[rgba(30,20,12,0.75)] px-3 py-1 text-cap text-paper">
          {actual.title}
        </span>

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-paper" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-1/2 items-center justify-center rounded-full bg-paper text-brown shadow-[0_4px_16px_rgba(30,20,12,0.25)]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Geser untuk membandingkan ${plan.title.toLowerCase()} dengan kondisi ${actual.title}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-cap text-muted">
        <span>
          <strong className="text-brown">{plan.title}:</strong> {plan.caption}
        </span>
        <span>
          <strong className="text-brown">{actual.title}:</strong> {actual.caption}
        </span>
      </figcaption>
    </figure>
  );
}

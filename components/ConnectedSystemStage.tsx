"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ConnectedSystemCanvas = dynamic(
  () =>
    import("./ConnectedSystemCanvas").then(
      (module) => module.ConnectedSystemCanvas,
    ),
  { ssr: false },
);

export function ConnectedSystemStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "160px" },
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`connected-stage${ready ? " is-ready" : ""}`}
      ref={stage}
      role="img"
      aria-label="Learning, software and AI shown as one connected PANDA system"
    >
      <div className="connected-stage-poster">
        <Image
          src="/images/brand/connected-system.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 92vw, 50vw"
        />
      </div>

      {!reducedMotion ? (
        <div className="connected-stage-canvas">
          <ConnectedSystemCanvas active={active} onReady={() => setReady(true)} />
        </div>
      ) : null}

      <span className="connected-label connected-label-learning">Learning</span>
      <span className="connected-label connected-label-software">Software</span>
      <span className="connected-label connected-label-ai">AI systems</span>
      <span className="connected-core-label">
        <strong>PANDA</strong>
        Connected by design
      </span>
    </div>
  );
}

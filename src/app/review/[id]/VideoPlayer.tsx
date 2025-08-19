"use client";

import React, { useEffect, useRef } from "react";

interface Props {
  src: string;
  poster?: string;
}

export default function VideoPlayer({ src, poster }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    // Attempt autoplay programmatically as a fallback
    const tryPlay = async () => {
      try {
        await v.play();
      } catch (_) {
        // ignore; browser may block until user interaction
      }
    };

    // Some mobile browsers require the muted attribute before setting src
    v.muted = true;
    v.playsInline = true;
    tryPlay();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      className="absolute top-0 left-0 w-full h-full object-cover"
    />
  );
}

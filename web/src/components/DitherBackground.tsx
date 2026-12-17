"use client";

import { useEffect, useState } from "react";
import Dither from "./Dither";

export function DitherBackground() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-70"
    >
      <Dither
        waveColor={isDark ? "#3f3f46" : "#a8a49c"}
        backgroundColor="transparent"
        ditherMode="bayer"
        colorNum={4}
        pixelSize={2}
        contrast={1.15}
        waveSpeed={0.05}
        waveFrequency={3}
        waveAmplitude={0.3}
        mouseEffect="erase"
        mouseRadius={0.18}
        mouseStrength={0.28}
        trail={0.2}
        clickRipple={false}
      />
    </div>
  );
}

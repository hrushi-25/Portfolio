"use client";

import { SylvaHero } from "@/components/sylva";

export default function Hero() {
  return (
    <div className="shader-frame w-full min-h-screen">
      <SylvaHero
        variant="living-green"
        headingFont="lexend"
        bodyFont="lexend"
        headingWeight="300"
        bodyWeight="300"
        primaryColor="#ffffff"
        headingSize={63}
        bodySize={16.5}
        headingLetterSpacing={-0.006}
      />
    </div>
  );
}

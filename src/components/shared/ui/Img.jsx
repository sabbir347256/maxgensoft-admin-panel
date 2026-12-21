"use client";

import { useState } from "react";

const fallback =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#e2e8f0'/></svg>"
  );

export default function Img({ src, alt = "", className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed || !src ? fallback : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

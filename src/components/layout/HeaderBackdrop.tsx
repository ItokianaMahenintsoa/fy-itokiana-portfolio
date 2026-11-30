"use client";

import { useEffect, useState } from "react";

type HeaderBackdropProps = {
  sentinelId: string;
};

export function HeaderBackdrop({ sentinelId }: HeaderBackdropProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById(sentinelId);
    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting);
    });
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [sentinelId]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 -z-10 border-b border-line bg-bg/80 backdrop-blur-md transition-opacity duration-300 ease-smooth ${scrolled ? "opacity-100" : "opacity-0"}`}
    />
  );
}

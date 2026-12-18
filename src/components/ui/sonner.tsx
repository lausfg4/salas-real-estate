"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#FAF9F6",
          color: "#1C1F1D",
          border: "1px solid #E2DDD2",
          borderRadius: "2px",
          fontFamily: "var(--font-sans)",
          fontSize: "0.875rem",
        },
      }}
    />
  );
}

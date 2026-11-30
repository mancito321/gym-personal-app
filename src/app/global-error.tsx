"use client";

import { messages } from "@/constants/messages";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error(error);

  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          padding: "2rem",
          maxWidth: 480,
          margin: "0 auto",
        }}
      >
        <h1 style={{ fontSize: "1.25rem" }}>{messages.errors.loadFailed}</h1>
        <button type="button" onClick={reset} style={{ marginTop: "1rem" }}>
          {messages.errors.retry}
        </button>
      </body>
    </html>
  );
}

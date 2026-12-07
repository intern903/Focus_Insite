"use client";

/**
 * Last-resort boundary for errors thrown in the root layout. Renders its own
 * <html>/<body> with inline styles so it works even if nothing else loaded.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f7ede2",
          color: "#2b211b",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          padding: "20px",
        }}
      >
        <div
          style={{
            maxWidth: 420,
            width: "100%",
            textAlign: "center",
            background: "#fffdfa",
            border: "1px solid #e4d9cc",
            borderRadius: 24,
            padding: 32,
          }}
        >
          <h1 style={{ fontSize: 20, margin: "0 0 8px" }}>Something went wrong</h1>
          <p style={{ color: "#5a4a42", fontSize: 14, margin: "0 0 20px" }}>
            Please reload the page to try again.
          </p>
          <button
            onClick={reset}
            style={{
              background: "#f28482",
              color: "#2b211b",
              border: "none",
              borderRadius: 999,
              padding: "10px 20px",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Reload
          </button>
          {error?.digest && (
            <p style={{ color: "#8a7a70", fontSize: 11, marginTop: 16 }}>
              digest: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}

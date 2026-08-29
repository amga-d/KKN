"use client";

/**
 * Last-resort boundary: this replaces the root layout entirely, so it cannot
 * use the providers, the fonts, or the design tokens. Everything is inlined
 * and it stays deliberately plain — its only job is to be readable when the
 * rest of the app has failed to mount.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#fcfaf5",
          color: "#1a3300",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: 420, textAlign: "center" }}>
          <div
            style={{
              width: 64,
              height: 64,
              margin: "0 auto 24px",
              borderRadius: 12,
              background: "#ffe95c",
              display: "grid",
              placeItems: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
            aria-hidden="true"
          >
            !
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 12px", letterSpacing: "0.01em" }}>
            Ada yang tersendat.
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: "#4c5f38", margin: "0 0 28px" }}>
            Aplikasi gagal dimuat. Coba muat ulang halaman ini. Kemajuan belajar Anda tersimpan di
            perangkat dan tidak hilang.
          </p>
          <button
            onClick={reset}
            style={{
              border: "none",
              borderRadius: 6,
              background: "#1a3300",
              color: "#fcfaf5",
              padding: "14px 28px",
              fontSize: 15,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Coba lagi
          </button>
          {error.digest && (
            <p style={{ marginTop: 20, fontSize: 11, color: "#8b9a78", fontFamily: "ui-monospace, monospace" }}>
              digest: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}

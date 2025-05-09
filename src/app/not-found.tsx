export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--background, #000)",
      }}
    >
      <div style={{ color: "var(--foreground, #fff)", textAlign: "center" }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>404</h1>
        <p style={{ fontSize: "1.25rem" }}>This page could not be found.</p>
      </div>
    </main>
  );
}

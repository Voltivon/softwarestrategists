// Placeholder homepage — real content lands in Phase 1 Step 7 from an SEO brief.
// Touching this with marketing copy now is a phase leak.
export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
        gap: "1rem",
      }}
    >
      <h1>
        Software<span style={{ color: "var(--color-accent)" }}>Strategists</span>
      </h1>
      <p style={{ color: "var(--color-muted)" }}>Phase 1 scaffold ✓</p>
    </main>
  );
}

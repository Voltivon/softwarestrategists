// Placeholder homepage — real content lands in Phase 1 Step 7 from an SEO brief.
// Touching this with marketing copy now is a phase leak.
//
// Step 4 (Header + Footer): trimmed the standalone full-viewport centering
// since the shell now wraps every page. `flex: 1` on <main> lets the Footer
// rest at the bottom of the viewport while the placeholder sits centered
// inside the remaining space.
export default function HomePage() {
  return (
    <main
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "3rem 1.5rem",
        textAlign: "center",
        gap: "0.75rem",
      }}
    >
      <h1>
        Software
        <span style={{ color: "var(--color-accent)" }}>Strategists</span>
      </h1>
      <p style={{ color: "var(--color-muted)" }}>Phase 1 scaffold ✓</p>
    </main>
  );
}

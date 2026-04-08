export default function HomePage() {
  return (
    <main>
      <section
        style={{
          display: "grid",
          gap: "1rem",
          maxWidth: "48rem",
          margin: "0 auto",
          padding: "6rem 1.5rem",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.875rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          shareclaw public shell
        </p>
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(2.5rem, 6vw, 4.75rem)",
            lineHeight: 1,
          }}
        >
          A public product surface for the first shareclaw release.
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: "1.125rem",
            maxWidth: "40rem",
          }}
        >
          This scaffold keeps the repo static-first and public-safe while the
          broader product shell and content contract are filled in.
        </p>
      </section>
    </main>
  );
}

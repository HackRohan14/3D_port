export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <p>
          Designed &amp; Built with <span>♥</span> by{" "}
          <span>Raghuvansh Mani Tiwari</span> · {year}
        </p>
        <p style={{ marginTop: "8px", fontSize: "12px" }}>
          Made with Next.js · Three.js · TypeScript
        </p>
      </div>
    </footer>
  );
}

const skills = [
  {
    icon: "🖥️",
    title: "Frontend",
    color: "rgba(139,92,246,0.15)",
    tags: ["React", "Next.js", "TypeScript", "HTML5", "CSS3", "Three.js"],
  },
  {
    icon: "⚙️",
    title: "Backend",
    color: "rgba(6,182,212,0.15)",
    tags: ["Node.js", "Express", "Python", "REST APIs", "GraphQL", "FastAPI"],
  },
  {
    icon: "🗄️",
    title: "Database",
    color: "rgba(245,158,11,0.12)",
    tags: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma", "Supabase"],
  },
  {
    icon: "🚀",
    title: "DevOps & Tools",
    color: "rgba(16,185,129,0.12)",
    tags: ["Git", "Docker", "Vercel", "AWS", "Linux", "CI/CD"],
  },
  {
    icon: "🎨",
    title: "Design",
    color: "rgba(236,72,153,0.12)",
    tags: ["Figma", "Framer", "Tailwind", "GSAP", "Motion Design"],
  },
  {
    icon: "📱",
    title: "Mobile",
    color: "rgba(139,92,246,0.1)",
    tags: ["React Native", "Expo", "PWA", "Responsive Design"],
  },
];

export default function SkillsSection() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "12px" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            What I Know
          </div>
          <h2 className="section-title">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "520px", margin: "0 auto" }}>
            A curated set of technologies I&apos;ve mastered to deliver modern,
            scalable, and production-ready solutions.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((s) => (
            <div className="card skill-card" key={s.title} id={`skill-${s.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <div
                className="skill-card-icon"
                style={{ background: s.color }}
              >
                {s.icon}
              </div>
              <div className="skill-card-title">{s.title}</div>
              <div className="skill-tags">
                {s.tags.map((tag) => (
                  <span className="skill-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

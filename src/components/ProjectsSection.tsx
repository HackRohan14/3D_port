// ── Add your real projects here ──────────────────────────
// To use your own thumbnail images:
//   1. Put images in /public/images/ (e.g. /public/images/project1.png)
//   2. Replace the emoji div with: <Image src="/images/project1.png" ... />

const projects = [
  {
    id: "project-1",
    emoji: "🛒",
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce app with product management, cart, Stripe payments, and an admin dashboard.",
    tags: ["Next.js", "PostgreSQL", "Stripe"],
    tagColors: ["project-tag-1", "project-tag-2", "project-tag-3"],
    liveUrl: "https://your-project-live-url.com",
    githubUrl: "https://github.com/yourusername/project-1",
  },
  {
    id: "project-2",
    emoji: "💬",
    title: "Real-time Chat App",
    description:
      "A scalable chat application with real-time messaging, rooms, file sharing, and end-to-end encryption.",
    tags: ["React", "Socket.io", "Node.js"],
    tagColors: ["project-tag-1", "project-tag-3", "project-tag-2"],
    liveUrl: "https://your-project-live-url.com",
    githubUrl: "https://github.com/yourusername/project-2",
  },
  {
    id: "project-3",
    emoji: "📊",
    title: "Analytics Dashboard",
    description:
      "A data visualization dashboard with interactive charts, real-time updates, and exportable reports.",
    tags: ["TypeScript", "D3.js", "FastAPI"],
    tagColors: ["project-tag-2", "project-tag-1", "project-tag-3"],
    liveUrl: "https://your-project-live-url.com",
    githubUrl: "https://github.com/yourusername/project-3",
  },
  {
    id: "project-4",
    emoji: "🤖",
    title: "AI Content Generator",
    description:
      "An AI-powered writing assistant using OpenAI GPT to generate blog posts, social captions, and more.",
    tags: ["Python", "OpenAI", "React"],
    tagColors: ["project-tag-3", "project-tag-1", "project-tag-2"],
    liveUrl: "https://your-project-live-url.com",
    githubUrl: "https://github.com/yourusername/project-4",
  },
  {
    id: "project-5",
    emoji: "🌐",
    title: "3D Portfolio Site",
    description:
      "This very portfolio! Built with Next.js and Three.js to showcase projects with immersive 3D effects.",
    tags: ["Next.js", "Three.js", "TypeScript"],
    tagColors: ["project-tag-1", "project-tag-2", "project-tag-3"],
    liveUrl: "#",
    githubUrl: "https://github.com/yourusername/portfolio",
  },
  {
    id: "project-6",
    emoji: "📱",
    title: "Mobile Fitness App",
    description:
      "A cross-platform fitness tracker with workout plans, progress charts, and a social community feed.",
    tags: ["React Native", "Expo", "Supabase"],
    tagColors: ["project-tag-2", "project-tag-3", "project-tag-1"],
    liveUrl: "https://your-project-live-url.com",
    githubUrl: "https://github.com/yourusername/project-6",
  },
];

export default function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="projects-header">
          <div>
            <div className="section-label">Portfolio</div>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <a
            id="projects-github-all"
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            View All on GitHub →
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((p) => (
            <article className="card project-card" key={p.id} id={p.id}>
              <div className="project-thumbnail">
                {/* Replace this with <Image> if you have a screenshot */}
                <div className="project-thumbnail-inner">{p.emoji}</div>
              </div>
              <div className="project-body">
                <div className="project-tags">
                  {p.tags.map((tag, i) => (
                    <span key={tag} className={`project-tag ${p.tagColors[i]}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="project-links">
                  <a
                    id={`${p.id}-live`}
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link project-link-primary"
                  >
                    🔗 Live Demo
                  </a>
                  <a
                    id={`${p.id}-github`}
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    ⭐ Source Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

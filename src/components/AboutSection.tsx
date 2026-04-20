export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        {/* Image */}
        <div className="about-image-wrapper">
          <div className="about-image-bg" />
          {/* Replace this div with an <Image> of yourself */}
          <div className="about-image-placeholder" id="about-photo-placeholder">
            <div className="about-avatar-icon">👨‍💻</div>
          </div>
          {/*
            To use your own photo, replace the placeholder above with:
            <Image src="/images/your-photo.jpg" alt="Your Name" width={480} height={480} className="about-image" />
            (Put your photo in /public/images/your-photo.jpg)
          */}
        </div>

        {/* Text */}
        <div className="about-text">
          <div className="section-label">About Me</div>
          <h2 className="section-title">
            Crafting digital <span className="gradient-text">experiences</span>{" "}
            that matter
          </h2>
          <p>
            I&apos;m a passionate Full-Stack Developer with a love for creating
            beautiful, functional, and user-friendly web applications. I
            specialize in building products from concept to deployment.
          </p>
          <p>
            When I&apos;m not coding, you&apos;ll find me exploring the latest
            tech trends, contributing to open-source projects, or leveling up my
            design skills. I believe great software is both technically sound and
            visually delightful.
          </p>

          <div className="about-info-grid">
            <div className="about-info-item">
              <span className="about-info-label">Name</span>
              <span className="about-info-value">Raghuvansh Mani Tiwari</span>
            </div>
            <div className="about-info-item">
              <span className="about-info-label">Location</span>
              <span className="about-info-value">Amethi, UP, India</span>
            </div>
            <div className="about-info-item">
              <span className="about-info-label">Education</span>
              <span className="about-info-value">Student / Developer</span>
            </div>
            <div className="about-info-item">
              <span className="about-info-label">Status</span>
              <span className="about-info-value">🚀 Learning & Growing</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a
              id="about-resume-btn"
              href="/resume.pdf"
              download
              className="btn btn-primary"
            >
              Download Resume ↓
            </a>
            <a
              id="about-github-btn"
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              GitHub Profile →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

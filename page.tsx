export default function Home() {
  return (
    <>
      {/* ══════════════════════════════════════════════════════
          § HOME — HERO
      ══════════════════════════════════════════════════════ */}
      <section id="home" className="hero">
        <div className="hero-bg" />
        <div className="container">
          <div className="hero-grid">
            {/* Left: text */}
            <div>

              <h1 className="hero-name fade-in-2">
               John Paul Cabiles
              </h1>

              <p className="hero-degree fade-in-2">
                <strong>Bachelor of Science in Information Technology</strong>
                <br />
                Pamantasan ng Lungsod ng San Pablo
              </p>

              <blockquote className="hero-quote fade-in-3">
                "Combining creativity, adaptability, and technical skill to build
                practical and user-friendly IT solutions."
              </blockquote>

              <div className="hero-actions fade-in-3">
                <a href="#projects" className="btn-primary">
                  View Projects →
                </a>
                <a href="#contact" className="btn-ghost">
                  Get in Touch
                </a>
              </div>

              <div className="hero-stats fade-in-3">
                <div>
                  <div className="hero-stat-num">3</div>
                  <div className="hero-stat-label">Projects</div>
                </div>
                <div>
                  <div className="hero-stat-num">4+</div>
                  <div className="hero-stat-label">Awards</div>
                </div>
                <div>
                  <div className="hero-stat-num">2</div>
                  <div className="hero-stat-label">Work Roles</div>
                </div>
              </div>
            </div>

              {/* Right: avatar */}
              <div className="hero-avatar fade-in">
                <div className="hero-avatar-ring">
                  <div className="hero-avatar-inner">
                    <img src="/jpp.jpg" alt="John Paul Cabiles" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* ══════════════════════════════════════════════════════
          § ABOUT ME
      ══════════════════════════════════════════════════════ */}
      <section id="about">
        <div className="container">
          <p className="section-label">Who I Am</p>
          <div className="about-grid">
            {/* Photo column */}
            <div className="about-photo-wrap">
              <div className="about-photo">
                <img src="/pi.jpg" alt="John Paul Cabiles" /> 
                <span style={{ fontSize: "5rem", opacity: 0.3 }}></span>
              </div>
              <div className="about-photo-accent" />

              <div className="about-details">
                {[
                  ["Name",         "John Paul S. Cabiles"],
                  ["Location",     "San Pablo City, Laguna"],
                  ["Email",        "johnpaulcabiles02@gmail.com"],
                  ["Availability", "Open to Opportunities"],
                  ["Languages",    "English, Tagalog"],
                  ["Field",        "BSIT – Software Dev"],
                ].map(([key, val]) => (
                  <div className="about-detail" key={key}>
                    <div className="about-detail-key">{key}</div>
                    <div className="about-detail-val">{val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Text column */}
            <div className="about-text">
              <h2 className="section-title">About Me</h2>
              <p className="section-sub" style={{ marginBottom: "1.5rem" }}>
                From Humanities to IT — a journey of reinvention.
              </p>

              <p>
                I am a Bachelor of Science in Information Technology student at
                Pamantasan ng Lungsod ng San Pablo, focusing on Software Development.
                What makes my journey unique is that I came from a Humanities &amp;
                Social Sciences (HUMSS) background in Senior High School — a field
                completely different from IT — yet I successfully transitioned and
                built a strong foundation in technology, design, and development.
              </p>
              <p>
                This experience taught me how to learn quickly, adapt easily to new
                environments, and approach problems with creative and analytical
                thinking.
              </p>
              <p>
                I have a strong interest in software development, web design, and
                database management. I am eager to learn new technologies, apply my
                knowledge to practical projects, and develop solutions that solve
                real-world problems. I am highly flexible, open to different tasks
                and roles, and committed to delivering quality work whether working
                independently or in a team.
              </p>
              <p>
                My goal is to become a skilled IT professional and contribute
                meaningfully to the tech industry. If that doesn't work out, I will
                just try to start a business and help with the family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § SKILLS
      ══════════════════════════════════════════════════════ */}
      <section id="skills">
        <div className="container">
          <p className="section-label">What I Know</p>
          <h2 className="section-title">Skills</h2>
          <p className="section-sub">Technical expertise and professional competencies.</p>

          <div className="skills-grid">
            {/* Technical Skills */}
            <div className="skills-card">
              <h3 className="skills-card-title">
                <span className="skills-card-icon">⚙️</span>
                Technical Skills
              </h3>
              {[
                "Basic Computer Skills",
                "Photo & Video Editing",
                "UI/UX Designing",
                "Graphic Designing",
                "Content Creating",
              ].map((skill) => (
                <div className="skill-item" key={skill}>
                  <span className="skill-dot" />
                  {skill}
                </div>
              ))}
            </div>

            {/* Professional / Soft Skills */}
            <div className="skills-card">
              <h3 className="skills-card-title">
                <span className="skills-card-icon">🤝</span>
                Professional &amp; Soft Skills
              </h3>
              {[
                "Problem-solving & Logical Thinking",
                "Teamwork & Collaboration",
                "Time Management",
                "Adaptability & Quick Learning",
                "Communication (Written & Verbal)",
              ].map((skill) => (
                <div className="skill-item" key={skill}>
                  <span className="skill-dot" />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § PROJECTS
      ══════════════════════════════════════════════════════ */}
      <section id="projects">
        <div className="container">
          <p className="section-label">What I've Built</p>
          <h2 className="section-title">Projects &amp; Outputs</h2>
          <p className="section-sub">Academic and collaborative work across design and development.</p>

          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card">
              <span className="project-tag">UI/UX Design</span>
              <h3 className="project-title">TrikeGo Application Design Prototype</h3>
              <p className="project-subject">HCI121 – Introduction to Human Computer Interaction</p>
              <p className="project-desc">
                A platform to modernize San Pablo City's tricycle transport: real-time
                tracking, verified drivers, secure payments, and efficient ride
                matching for passengers and drivers.
              </p>
              <div className="project-tools">
                {["Figma"].map((t) => (
                  <span className="project-tool" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-role">
                <strong>My Role</strong>
                Research, UI/UX Design, and Content Developer — conducts research,
                gathers data, designs user-centered interfaces and seamless user
                experiences, writes content, and organizes documentation.
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <span className="project-tag">Networking</span>
              <h3 className="project-title">Campus Network Topology in Cisco Packet Tracer</h3>
              <p className="project-subject">NET212 – Networking 1</p>
              <p className="project-desc">
                Designs and builds a campus network layout using Cisco Packet Tracer
                with complete device placement, IP addressing, and topology structure.
              </p>
              <div className="project-tools">
                {["Cisco Packet Tracer"].map((t) => (
                  <span className="project-tool" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-role">
                <strong>My Role</strong>
                Project Lead — oversees planning, coordinates tasks, and ensures the
                project meets requirements. Network Designer — creates network
                structure, plans device placement, IP addressing, and topology layout.
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <span className="project-tag">Web Development</span>
              <h3 className="project-title">FindIt: PLSP Lost and Found System</h3>
              <p className="project-subject">NET217 - Networking 2 & CC225 - Information Management</p>
              <p className="project-desc">
                A web-based Lost and Found System for Pamantasan ng Lungsod ng San
                Pablo, enabling students and staff to report and retrieve lost items
                efficiently.
              </p>
              <div className="project-tools">
                {["VS Code", "XAMPP", "MySQL", "Ngrok"].map((t) => (
                  <span className="project-tool" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-role">
                <strong>My Role</strong>
                Tester &amp; Documentation — performs functional and usability testing,
                verifies system performance, and prepares all project documentation
                including test reports, user guides, and technical records.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § HOBBIES
      ══════════════════════════════════════════════════════ */}
      <section id="hobbies">
        <div className="container">
          <p className="section-label">Beyond the Screen</p>
          <h2 className="section-title">Hobbies &amp; Interests</h2>
          <p className="section-sub">The things that keep me balanced, curious, and creative.</p>

          <div className="hobbies-grid">
            {[
              { icon: "🏀", name: "Sports",          desc: "Love trying all kinds of sports, especially basketball." },
              { icon: "🎵", name: "Music",            desc: "Open to any genre — music for every mood." },
              { icon: "🏃", name: "Running",          desc: "My comfort zone; it clears my mind and keeps me focused." },
              { icon: "🌿", name: "Hiking",           desc: "Nature trips calm my mind and give fresh perspectives." },
              { icon: "🎮", name: "Gaming",           desc: "Interested in both digital and console games." },
              { icon: "🍳", name: "Cooking",          desc: "Learned from my chef father — patience and precision." },
              { icon: "✏️", name: "Drawing",          desc: "Loved it since childhood; a way to express creativity." },
              { icon: "🐾", name: "Pets",             desc: "Taking care of animals teaches responsibility and compassion." },
              { icon: "🧵", name: "Sewing",           desc: "My mother's gift — patience and attention to detail." },
            ].map((h) => (
              <div className="hobby-card" key={h.name}>
                <div className="hobby-icon">{h.icon}</div>
                <h4 className="hobby-name">{h.name}</h4>
                <p className="hobby-desc">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § EDUCATION
      ══════════════════════════════════════════════════════ */}
      <section id="education">
        <div className="container">
          <p className="section-label">Academic Path</p>
          <h2 className="section-title">Educational Background</h2>
          <p className="section-sub">A winding road from humanities to technology.</p>

          <div className="edu-timeline">
            {[
              {
                period:  "2024 – Present",
                school:  "Pamantasan ng Lungsod ng San Pablo",
                detail:  "Bachelor of Science in Information Technology (Software Development)",
                honor:   null,
                current: true,
              },
              {
                period:  "2022 – 2024",
                school:  "STI College San Pablo",
                detail:  "Senior High School · Track: Humanities & Social Sciences (HUMSS)",
                honor:   "With Honors",
                current: false,
              },
              {
                period:  "2018 – 2022",
                school:  "San Pablo City Integrated High School",
                detail:  "Junior High School",
                honor:   "With Honors",
                current: false,
              },
            ].map((edu) => (
              <div className="edu-item" key={edu.period}>
                <p className="edu-period">{edu.period}</p>
                <h3 className="edu-school">{edu.school}</h3>
                <p className="edu-detail">{edu.detail}</p>
                {edu.honor && (
                  <span className="edu-honor">🏅 {edu.honor}</span>
                )}
                {edu.current && (
                  <span className="edu-honor" style={{ background: "rgba(74,127,165,0.12)", borderColor: "rgba(74,127,165,0.3)", color: "var(--accent-light)", marginLeft: "0.5rem" }}>
                    ● Currently Enrolled
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § ACHIEVEMENTS
      ══════════════════════════════════════════════════════ */}
      <section id="achievements">
        <div className="container">
          <p className="section-label">Recognition</p>
          <h2 className="section-title">Achievements &amp; Awards</h2>
          <p className="section-sub">Moments of excellence worth remembering.</p>

          <div className="achievements-grid">
            {[
              {
                medal: "🏆",
                title: "Best Logo Design",
                sub:   "Entrepreneurship – VerseSnap Project",
              },
              {
                medal: "🥇",
                title: "1st Place — Tekken Tournament 2023",
                sub:   "STI College San Pablo",
              },
              {
                medal: "🥈",
                title: "2nd Place — Men's Darts",
                sub:   "STI Sportsfest 2024 · Blazing Bulls",
              },
              {
                medal: "⭐",
                title: "Mythical 5 — Men's Basketball",
                sub:   "STI Sportsfest 2024 · Blazing Bulls",
              },
            ].map((a) => (
              <div className="achievement-card" key={a.title}>
                <div className="achievement-medal">{a.medal}</div>
                <h3 className="achievement-title">{a.title}</h3>
                <p className="achievement-sub">{a.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § RESUME / CV
      ══════════════════════════════════════════════════════ */}
      <section id="resume">
        <div className="container">
          <p className="section-label">Experience</p>
          <h2 className="section-title">Resumé / CV</h2>
          <p className="section-sub">Work history and immersions that shaped my professional foundation.</p>

          <div className="resume-grid">
            {/* Work Experience */}
            <div>
              <h3 className="resume-section-title">💼 Work Experience</h3>

              <div className="resume-item">
                <div className="resume-item-header">
                  <span className="resume-item-title">Cook</span>
                  <span className="resume-item-period">2021 – Present</span>
                </div>
                <p className="resume-item-org">Grendel's Crispy Lechon · Open Fire / Charcoal &amp; Oven Baked Roasted Pig</p>
                <ul>
                  <li>Prepares and cooks food following proper procedures and quality standards.</li>
                  <li>Manages time efficiently in a fast-paced environment.</li>
                  <li>Maintains cleanliness and safety in the workplace.</li>
                </ul>
              </div>
            </div>

            {/* Work Immersion */}
            <div>
              <h3 className="resume-section-title">🌐 Work Immersion</h3>

              <div className="resume-item">
                <div className="resume-item-header">
                  <span className="resume-item-title">Teacher / Teacher's Assistant</span>
                  <span className="resume-item-period">2024</span>
                </div>
                <p className="resume-item-org">San Antonio 1 Elementary School</p>
                <ul>
                  <li>Helped in classroom activities, lesson preparation, and student guidance.</li>
                  <li>Developed patience, communication, and organizational skills.</li>
                </ul>
              </div>

              <div className="resume-item">
                <div className="resume-item-header">
                  <span className="resume-item-title">Volunteer — Foreign Assistant &amp; Teacher</span>
                  <span className="resume-item-period">2024</span>
                </div>
                <p className="resume-item-org">YMCA San Pablo · YMCA Singapore Work Camp 2024</p>
                <ul>
                  <li>Participated in community construction projects (Greencourt).</li>
                  <li>Assisted in teaching and supporting participants from different places.</li>
                  <li>Practiced cross-cultural communication with diverse teams.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Download CTA */}
          <div style={{ marginTop: "2.5rem", display: "flex", justifyContent: "center" }}>
            <a
              href="/resume.pdf"
              className="btn-primary"
              download
            >
              ↓ Download Full CV (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § CONTACT
      ══════════════════════════════════════════════════════ */}
      <section id="contact">
        <div className="container">
          <p className="section-label"> Let's Talk</p>

          <div className="contact-grid">
            {/* Left: intro text */}
            <div>
              <h2 className="contact-intro">
                Got a project or<br /><em>opportunity?</em>
              </h2>
              <p className="contact-text">
                Contact me here!
              </p>

              <div className="contact-links">
                {[
                  { icon: 
                    (
                     <svg viewBox="0 0 24 24" width="18" height="18" fill="#c4a050">
                     <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.910 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                     </svg>
                    ), label: "Email",     value: "johnpaulcabiles02@gmail.com", href: "mailto:johnpaulcabiles02@gmail.com" },
                  { icon: "📱", label: "Phone",     value: "+63 907 040 6547",            href: "tel:+639070406547" },
                  { icon: 
                    (
                     <svg viewBox="0 0 24 24" width="18" height="18" fill="#c4a050">
                     <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.908 1.438 5.504 3.686 7.205V22l3.371-1.85c.9.25 1.854.385 2.943.385 5.523 0 10-4.145 10-9.292C22 6.145 17.523 2 12 2zm1.057 12.5l-2.55-2.72-4.976 2.72 5.473-5.808 2.613 2.72 4.913-2.72-5.473 5.808z"/>
                     </svg>
                    ), label: "Messenger", value: "John Paul Silva Cabiles",     href: "https://m.me/johnpaulcabiles" },
                  { icon: (
                     <svg viewBox="0 0 24 24" width="18" height="18" fill="#c4a050">
                     <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                     </svg>
                    ), label: "Instagram", value: "@jaypeejp_",                 href: "https://instagram.com/jaypeejp_" },
                ].map((c) => (
                  <a className="contact-link-item" href={c.href} key={c.label} target="_blank" rel="noopener noreferrer">
                    <div className="contact-link-icon">{c.icon}</div>
                    <div>
                      <div className="contact-link-label">{c.label}</div>
                      <div className="contact-link-value">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: LinkedIn placeholder */}
            <div
  style={{
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    padding: "2.5rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "1rem",
    minHeight: "320px",
  }}
>
  <svg viewBox="0 0 24 24" width="48" height="48" fill="#c4a050">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
  <p style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem" }}>
    LinkedIn Profile
  </p>
  <p style={{ color: "var(--text-3)", fontSize: "0.88rem" }}>
    LinkedIn link coming soon. Stay tuned!
  </p>
  <span
    style={{
      display: "inline-block",
      marginTop: "0.5rem",
      padding: "0.5rem 1rem",
      border: "1px solid var(--border-gold)",
      borderRadius: "var(--radius)",
      color: "var(--gold)",
      fontSize: "0.8rem",
      fontFamily: "var(--font-mono)",
      letterSpacing: "0.08em",
    }}
  >
    LINK PENDING
  </span>
</div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          § GALLERY
      ══════════════════════════════════════════════════════ */}
      <section id="gallery">
  <div className="container">
    <p className="section-label">Captured Moments</p>
    <h2 className="section-title">Gallery</h2>
    <p className="section-sub">Projects, activities, awards, and memorable experiences.</p>

        <div className="gallery-grid">
      <div className="gallery-item landscape">
        <img src="/ym.jpg" alt="Singapore" />
        <span className="gallery-item-label">Singapore</span>
      </div>
      <div className="gallery-item landscape">
        <img src="/vs.jpg" alt="VerseSnap" />
        <span className="gallery-item-label">VerseSnap</span>
      </div>
      <div className="gallery-item landscape">
        <img src="/bb.jpg" alt="Bulls" />
        <span className="gallery-item-label">Bulls</span>
      </div>
      <div className="gallery-item landscape">
        <img src="/bl.jpg" alt="YMCABball" />
        <span className="gallery-item-label">YMCA Bball</span>
      </div>
      <div className="gallery-item portrait">
        <img src="/cat.jpg" alt="Cat" />
        <span className="gallery-item-label">Cat</span>
      </div>
      <div className="gallery-item portrait">
        <img src="/grendels.jpg" alt="Work Experience" />
        <span className="gallery-item-label">Work Experience</span>
      </div>
      <div className="gallery-item portrait">
        <img src="/hike.jpg" alt="Hike" />
        <span className="gallery-item-label">Hike</span>
      </div>
      <div className="gallery-item portrait">
        <img src="/adobo.jpg" alt="Cook" />
        <span className="gallery-item-label">Cook</span>
      </div>
      <div className="gallery-item portrait">
        <img src="/la.jpg" alt="YMCA" />
        <span className="gallery-item-label">YMCA</span>
      </div>
      <div className="gallery-item portrait">
        <img src="/tk.jpg" alt="Tekken" />
        <span className="gallery-item-label">Tekken</span>
      </div>
    </div>
  </div>
</section>
    </>
  );
}

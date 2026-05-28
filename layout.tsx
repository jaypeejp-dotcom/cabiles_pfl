import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John Paul Silva Cabiles | BSIT Portfolio",
  description:
    "Portfolio of John Paul Silva Cabiles — BSIT student at Pamantasan ng Lungsod ng San Pablo, specializing in Software Development.",
  keywords: ["John Paul Cabiles", "BSIT", "portfolio", "software development", "PLSP"],
  authors: [{ name: "John Paul Silva Cabiles" }],
  openGraph: {
    title: "John Paul Silva Cabiles | Portfolio",
    description: "Combining creativity, adaptability, and technical skill to build practical and user-friendly IT solutions.",
    type: "website",
  },
};

/* ── Nav data ───────────────────────────────────────────────────── */
const navLinks = [
  { label: "About",        href: "#about"        },
  { label: "Skills",       href: "#skills"        },
  { label: "Projects",     href: "#projects"      },
  { label: "Hobbies",      href: "#hobbies"       },
  { label: "Education",    href: "#education"     },
  { label: "Awards",       href: "#achievements"  },
  { label: "Resume",       href: "#resume"        },
  { label: "Gallery",      href: "#gallery"       },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* ── Navigation ──────────────────────────────────────────────── */}
        <nav className="nav">
          <div className="container nav-inner">
            <a href="#home" className="nav-logo">
              JP<span>.</span>
            </a>

            {/* Desktop links */}
            <ul className="nav-links" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="nav-cta">
                  Contact
                </a>
              </li>
            </ul>

            {/* Mobile hamburger (toggled via JS in page) */}
            <button
              className="nav-toggle"
              aria-label="Toggle navigation"
              id="nav-toggle"
              aria-expanded="false"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>

        {/* Mobile nav drawer */}
        <div
          id="mobile-nav"
          style={{
            position: "fixed",
            top: "68px",
            left: 0,
            right: 0,
            background: "rgba(13,15,20,0.97)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            zIndex: 999,
            display: "none",
            flexDirection: "column",
            padding: "1rem 1.5rem 1.5rem",
            gap: "0.25rem",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{ display: "block", padding: "0.75rem 0.5rem" }}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" style={{ marginLeft: 0, marginTop: "0.5rem", textAlign: "center", display: "block", padding: "0.75rem" }}>
            Contact
          </a>
        </div>

        {/* ── Page Content ─────────────────────────────────────────────── */}
        <main>{children}</main>

        {/* ── Footer ───────────────────────────────────────────────────── */}
        <footer>
          <div className="container">
            <p>
              Designed &amp; built by{" "}
              <span>John Paul Silva Cabiles</span>
            </p>
            <p style={{ marginTop: "0.35rem", fontSize: "0.75rem" }}>
              BSIT – Software Development · Pamantasan ng Lungsod ng San Pablo
            </p>
          </div>
        </footer>

        {/* ── Mobile nav toggle script ──────────────────────────────────── */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var btn = document.getElementById('nav-toggle');
                var drawer = document.getElementById('mobile-nav');
                if (!btn || !drawer) return;

                btn.addEventListener('click', function() {
                  var open = drawer.style.display === 'flex';
                  drawer.style.display = open ? 'none' : 'flex';
                  btn.setAttribute('aria-expanded', String(!open));
                });

                // Close on link click
                drawer.querySelectorAll('a').forEach(function(link) {
                  link.addEventListener('click', function() {
                    drawer.style.display = 'none';
                    btn.setAttribute('aria-expanded', 'false');
                  });
                });
              })();
            `,
          }}
        />

        {/* ── Active nav highlight on scroll ───────────────────────────── */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var sections = document.querySelectorAll('section[id]');
                var navLinks = document.querySelectorAll('.nav-link');

                function onScroll() {
                  var scrollY = window.pageYOffset + 90;
                  sections.forEach(function(section) {
                    var top = section.offsetTop;
                    var height = section.offsetHeight;
                    var id = section.getAttribute('id');
                    if (scrollY >= top && scrollY < top + height) {
                      navLinks.forEach(function(link) {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                      });
                    }
                  });
                }

                window.addEventListener('scroll', onScroll, { passive: true });
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}

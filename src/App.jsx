import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  ExternalLink,
  Sun,
  Moon,
  Filter,
  X,
  ArrowUp,
} from "lucide-react";

/**
 * Single-file React portfolio (no Tailwind).
 * Replace src/App.jsx with this file and run your app.
 */

export default function App() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("all");
  const [modalProject, setModalProject] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });

  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      category: "React",
      short:
        "A responsive portfolio built with React to showcase projects and blog posts.",
      details:
        "Built with React, component-driven layout, responsive UI, and accessible design. Includes smooth animations, contact form, and SEO-friendly structure.",
      link: "https://github.com/yourname/portfolio",
    },
    {
      id: 2,
      title: "E-Commerce Store",
      category: "Fullstack",
      short:
        "A store with product filters, shopping cart, and checkout using Stripe.",
      details:
        "Fullstack app with product management, cart persistence, serverless functions for payments, order tracking, and webhooks for fulfillment.",
      link: "https://github.com/yourname/ecommerce",
    },
    {
      id: 3,
      title: "Chat Application",
      category: "Firebase",
      short: "Real-time chat using Firebase Firestore and authentication.",
      details:
        "Real-time syncing, typing indicators, read receipts, file uploads, and offline support using Firestore + security rules.",
      link: "https://github.com/yourname/chat-app",
    },
    {
      id: 4,
      title: "Weather Dashboard",
      category: "API",
      short: "Fetches live weather data and displays animated conditions.",
      details:
        "Integrates with OpenWeather API, supports multiple locations, caching, and nice animated icons based on weather conditions.",
      link: "https://github.com/yourname/weather-dashboard",
    },
  ];

  const categories = ["all", ...Array.from(new Set(projects.map((p) => p.category)))];

  useEffect(() => {
    // scroll listener for "scroll to top" button
    const onScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  function submitContact(e) {
    e.preventDefault();
    console.log("Contact submitted:", contact);
    alert("Message sent (mock). Check the console for the submitted object.");
    setContact({ name: "", email: "", message: "" });
  }

  function downloadResume() {
    // Create a small text resume blob and download it (demo)
    const text = `Salman Olanrewaju\nFull-Stack Developer\n\nExperience\n- Built production React apps\n- Passionate about learning new technologies\n\nContact: salmanolanrewajuisreal@gmail.com\nThanks for viewing my resume!`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Salman_Olanrewaju_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={dark ? "app dark" : "app light"}>
      {/* Embedding CSS in the component so this single file is all you need */}
      <style>{`
        :root{
          --bg:#0f1724;
          --card:#0b1220;
          --muted:#94a3b8;
          --accent:#06b6d4;
          --glass: rgba(255,255,255,0.03);
        }
        .light {
          --bg: #f6f8fb;
          --card: #ffffff;
          --muted: #475569;
          --accent: #0ea5a4;
          --glass: rgba(0,0,0,0.03);
          color: #0b1220;
        }
        * {box-sizing: border-box}
        body, html, #root { height: 100%; margin:0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; }
        .app { min-height:100vh; background: linear-gradient(180deg, var(--bg), rgba(0,0,0,0.06)); color: #e6eef6; transition: background 300ms ease, color 300ms ease; }
        header {
          position: sticky; top:0; z-index:60; backdrop-filter: blur(6px);
          background: linear-gradient(180deg, rgba(0,0,0,0.25), transparent);
          border-bottom: 1px solid rgba(255,255,255,0.03);
          display:flex; align-items:center; justify-content:space-between; gap:16px;
          padding:14px 20px;
        }
        header .brand { display:flex; align-items:center; gap:12px; }
        .logo {
          width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,var(--accent),#7c3aed);
          display:flex;align-items:center;justify-content:center;font-weight:700;color:#04111b;
          box-shadow: 0 6px 18px rgba(2,6,23,0.6);
        }
        nav a { margin:0 8px; text-decoration:none; color:var(--muted); font-weight:600; }
        nav a:hover { color:var(--accent); transform:translateY(-2px); transition: all 180ms ease; }
        .controls { display:flex; align-items:center; gap:8px; }
        .toggle {
          border:1px solid rgba(255,255,255,0.06);
          padding:8px;border-radius:8px;background:var(--card); cursor:pointer;
        }

        /* Hero */
        .hero { padding:48px 20px; text-align:center; max-width:960px; margin:0 auto; }
        .hero h1 { font-size:2.4rem; margin:0 0 12px; }
        .hero p { color:var(--muted); line-height:1.6; max-width:700px; margin:0 auto 18px; }

        /* Social icons */
        .socials { display:flex; gap:14px; justify-content:center; margin-top:10px; }
        .icon-btn { display:inline-flex; align-items:center; justify-content:center; width:44px;height:44px;border-radius:8px;background:var(--glass); border:1px solid rgba(255,255,255,0.03); cursor:pointer; }

        /* Sections */
        section { padding:36px 20px; max-width:1100px; margin:0 auto; }
        h2.section-title { font-size:1.6rem; color:var(--accent); margin-bottom:12px; }

        .about p { color:var(--muted); max-width:800px; margin:0 auto; }

        /* Projects */
        .projects-controls { display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:18px; }
        .filter-select { padding:8px 12px; border-radius:8px; border:1px solid rgba(0,0,0,0.06); background:var(--card); color:inherit; }
        .grid { display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:18px; }
        .card { background: linear-gradient(180deg, rgba(255,255,255,0.02), transparent); padding:18px; border-radius:14px; border:1px solid rgba(255,255,255,0.04); transition:transform 220ms ease, box-shadow 220ms ease; cursor:pointer; }
        .card:hover { transform: translateY(-6px) scale(1.01); box-shadow: 0 14px 40px rgba(2,6,23,0.6); }
        .card .meta { display:flex; align-items:center; gap:12px; margin-bottom:10px; }
        .badge { font-size:0.75rem; padding:6px 8px; border-radius:999px; background:rgba(255,255,255,0.03); color:var(--muted); display:inline-block; }
        .card h3 { margin:6px 0 8px; }
        .card p { margin:0 0 12px; color:var(--muted); line-height:1.5; }

        .project-actions { display:flex; gap:10px; align-items:center; }

        /* Modal */
        .modal-backdrop {
          position:fixed; inset:0; display:flex; align-items:center; justify-content:center;
          background: linear-gradient(0deg, rgba(2,6,23,0.7), rgba(2,6,23,0.6)); z-index:90;
          padding:20px;
        }
        .modal {
          width:100%; max-width:820px; background:var(--card); padding:20px; border-radius:12px; position:relative;
          border:1px solid rgba(255,255,255,0.04);
        }
        .modal .close { position:absolute; top:12px; right:12px; cursor:pointer; }

        /* Contact */
        .contact-form { display:flex; flex-direction:column; gap:10px; max-width:640px; margin:0 auto; }
        .contact-form input, .contact-form textarea {
          padding:10px 12px; border-radius:8px; border:1px solid rgba(0,0,0,0.06); background:transparent; color:inherit;
        }
        .btn {
          display:inline-flex; align-items:center; gap:8px; padding:10px 14px; border-radius:10px; border:none; cursor:pointer;
          background:linear-gradient(90deg, var(--accent), #7c3aed); color:#02121a; font-weight:700;
        }

        footer { padding:24px 20px; text-align:center; color:var(--muted); border-top:1px solid rgba(255,255,255,0.03); margin-top:20px; }

        /* scroll-to-top */
        .to-top {
          position:fixed; right:18px; bottom:20px; z-index:80; width:48px;height:48px;border-radius:10px;background:var(--card);display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.04); cursor:pointer;
          box-shadow: 0 10px 28px rgba(2,6,23,0.5);
        }

        /* responsive */
        @media (max-width:640px){
          header { padding:12px; }
          .hero h1 { font-size:1.6rem; }
        }
      `}</style>

      <header>
        <div className="brand" style={{ display: "flex", alignItems: "center" }}>
          <div className="logo">SO</div>
          <div style={{ marginLeft: 12 }}>
            <div style={{ fontWeight: 800 }}>Salman Olanrewaju</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Full-Stack Developer</div>
          </div>
        </div>

        <nav style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="controls">
          <div title="Download resume">
            <button onClick={downloadResume} className="toggle">Resume</button>
          </div>

          <div className="toggle" onClick={() => setDark((d) => !d)} title="Toggle theme" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>Hi, I’m Olanrewaju. I build delightful web experiences.</h1>
          <p>
            I craft responsive interfaces with React. Below you'll find selected projects with quick previews. You can click any card for details and links.
          </p>
          <div className="socials" style={{ marginTop: 14 }}>
            <a className="icon-btn" href="https://github.com/" target="_blank" rel="noreferrer" title="GitHub">
              <Github size={18} />
            </a>
            <a className="icon-btn" href="https://linkedin.com/" target="_blank" rel="noreferrer" title="LinkedIn">
              <Linkedin size={18} />
            </a>
            <button
              className="icon-btn"
              title="Copy email"
              onClick={() => {
                navigator.clipboard?.writeText("salmanolanrewajuisreal@gmail.com");
                alert("Email copied to clipboard: salmanolanrewajuisreal@gmail.com");
              }}
            >
              <Mail size={18} />
            </button>
          </div>
        </section>

        <section id="about" className="about">
          <h2 className="section-title">About Me</h2>
          <p>
            I’m a full-stack developer who cares about accessibility, performance, and clean UI. I enjoy learning about animation, design systems, and building tools to help teams ship delightful products.
          </p>
        </section>

        <section id="projects">
          <div className="projects-controls">
            <h2 className="section-title">Selected Projects</h2>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Filter size={16} style={{ opacity: 0.9 }} />
              <select
                className="filter-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filter projects"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid" role="list">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="card"
                role="listitem"
                onClick={() => setModalProject(p)}
                aria-label={`Open ${p.title}`}
              >
                <div className="meta">
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: "linear-gradient(135deg,var(--accent),#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#02121a", fontWeight: 800 }}>
                    <Code2 size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="badge">{p.category}</div>
                  </div>
                </div>
                <h3>{p.title}</h3>
                <p>{p.short}</p>
                <div className="project-actions">
                  <button className="btn" onClick={(e) => { e.stopPropagation(); window.open(p.link, "_blank"); }}>
                    View Repo <ExternalLink size={14} />
                  </button>
                  <button style={{ marginLeft: 8 }} className="toggle" onClick={(e) => { e.stopPropagation(); setModalProject(p); }}>
                    Preview
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" style={{ textAlign: "center" }}>
          <h2 className="section-title">Contact</h2>
          <p style={{ color: "var(--muted)" }}>Want to collaborate? Send a message. Note: this form is a demo that logs to console.</p>

          <form className="contact-form" onSubmit={submitContact} style={{ marginTop: 14 }}>
            <input
              required
              placeholder="Your name"
              value={contact.name}
              onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
            />
            <input
              required
              placeholder="Your email"
              type="email"
              value={contact.email}
              onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
            />
            <textarea
              required
              rows={4}
              placeholder="Message"
              value={contact.message}
              onChange={(e) => setContact((c) => ({ ...c, message: e.target.value }))}
            />
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button type="submit" className="btn">Send Message</button>
              <button type="button" className="toggle" onClick={() => { setContact({ name: "", email: "", message: "" }); }}>
                Reset
              </button>
            </div>
          </form>
        </section>

        <footer>
          © {new Date().getFullYear()} Salman Olanrewaju. Built with React. • <button style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>
        </footer>
      </main>

      {/* Modal */}
      {modalProject && (
        <div className="modal-backdrop" onClick={() => setModalProject(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <button className="close" onClick={() => setModalProject(null)} aria-label="Close">
              <X />
            </button>
            <div style={{ display: "flex", gap: 14 }}>
              <div style={{ width: 86, height: 86, borderRadius: 12, background: "linear-gradient(135deg,var(--accent),#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "#02121a", fontWeight: 800 }}>
                <Code2 size={28} />
              </div>
              <div>
                <h3 style={{ marginTop: 0 }}>{modalProject.title}</h3>
                <div style={{ color: "var(--muted)", marginBottom: 12 }}>{modalProject.category}</div>
                <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>{modalProject.details}</p>

                <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                  <button className="btn" onClick={() => window.open(modalProject.link, "_blank")}>Open Repo <ExternalLink size={14} /></button>
                  <button className="toggle" onClick={() => { navigator.clipboard?.writeText(modalProject.link); alert("Project link copied to clipboard"); }}>Copy Link</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to top */}
      {showTop && (
        <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} title="Scroll to top">
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
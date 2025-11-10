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

export default function App() {
  const [dark, setDark] = useState(false);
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
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  function submitContact(e) {
    e.preventDefault();
    console.log("Contact submitted:", contact);
    alert("Message sent (demo). Check console for details.");
    setContact({ name: "", email: "", message: "" });
  }

  function downloadResume() {
    const text = `Salman Olanrewaju
Full-Stack Developer

Experience
- Built production React apps
- Passionate about learning new technologies

Contact: salmanolanrewajuisreal@gmail.com`;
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
      <style>{`
        :root {
          --bg: #f8fafc;
          --card: #ffffff;
          --text: #1e293b;
          --muted: #64748b;
          --accent: #2563eb;
          --border: #e2e8f0;
        }
        .dark {
          --bg: #0f172a;
          --card: #1e293b;
          --text: #f1f5f9;
          --muted: #94a3b8;
          --accent: #60a5fa;
          --border: rgba(255,255,255,0.08);
        }

        * { box-sizing: border-box; }

        body, html, #root {
          margin: 0;
          padding: 0;
          font-family: "Inter", system-ui, sans-serif;
          background: var(--bg);
          color: var(--text);
        }

        .app {
          transition: background 300ms ease, color 300ms ease;
          min-height: 100vh;
        }

        header {
          position: sticky;
          top: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 24px;
          background: var(--card);
          border-bottom: 1px solid var(--border);
          z-index: 10;
        }

        .logo {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: var(--accent);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        nav a {
          color: var(--muted);
          text-decoration: none;
          margin: 0 10px;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        nav a:hover { color: var(--accent); }

        .controls { display: flex; gap: 8px; align-items: center; }

        .toggle {
          border: 1px solid var(--border);
          border-radius: 8px;
          background: transparent;
          color: var(--muted);
          padding: 8px 10px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .toggle:hover { color: var(--accent); border-color: var(--accent); }

        .hero {
          text-align: center;
          padding: 60px 20px 40px;
          max-width: 800px;
          margin: 0 auto;
        }

        .hero h1 {
          font-size: 2.2rem;
          margin-bottom: 10px;
          font-weight: 700;
        }

        .hero p {
          color: var(--muted);
          line-height: 1.6;
          font-size: 1rem;
        }

        .socials {
          display: flex;
          gap: 14px;
          justify-content: center;
          margin-top: 16px;
        }

        .icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--card);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .icon-btn:hover {
          background: var(--accent);
          color: white;
        }

        section {
          padding: 40px 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        h2.section-title {
          font-size: 1.5rem;
          color: var(--accent);
          margin-bottom: 12px;
        }

        .about p { color: var(--muted); max-width: 700px; margin: 0 auto; }

        .projects-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 16px;
        }

        .filter-select {
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--card);
          color: var(--text);
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }

        .card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 20px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          cursor: pointer;
        }
        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 14px rgba(0,0,0,0.06);
        }

        .card h3 { margin: 8px 0; font-size: 1.1rem; }
        .card p { color: var(--muted); font-size: 0.95rem; }

        .btn {
          background: var(--accent);
          color: white;
          border: none;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s ease;
        }
        .btn:hover { background: #1d4ed8; }

        footer {
          text-align: center;
          padding: 24px;
          color: var(--muted);
          font-size: 0.9rem;
          border-top: 1px solid var(--border);
          margin-top: 40px;
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          padding: 20px;
        }
        .modal {
          background: var(--card);
          padding: 20px;
          border-radius: 12px;
          max-width: 700px;
          width: 100%;
          position: relative;
          border: 1px solid var(--border);
        }
        .modal .close {
          position: absolute;
          top: 10px;
          right: 10px;
          cursor: pointer;
        }

        .to-top {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 44px;
          height: 44px;
          border-radius: 8px;
          background: var(--accent);
          color: white;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0,0,0,0.2);
        }
      `}</style>

      <header>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="logo">SO</div>
          <div>
            <div style={{ fontWeight: 700 }}>Salman Olanrewaju</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              Full-Stack Developer
            </div>
          </div>
        </div>

        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="controls">
          <button className="toggle" onClick={downloadResume}>
            Resume
          </button>
          <button className="toggle" onClick={() => setDark((d) => !d)}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>Hi, I’m Olanrewaju. I build web experiences that feel human.</h1>
          <p>
            I craft clean, responsive interfaces with React. Below you’ll find a
            few selected projects with quick previews and links to explore more.
          </p>

          <div className="socials">
            <a
              className="icon-btn"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} />
            </a>
            <a
              className="icon-btn"
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={18} />
            </a>
            <button
              className="icon-btn"
              onClick={() => {
                navigator.clipboard.writeText(
                  "salmanolanrewajuisreal@gmail.com"
                );
                alert("Email copied to clipboard!");
              }}
            >
              <Mail size={18} />
            </button>
          </div>
        </section>

        <section id="about" className="about">
          <h2 className="section-title">About Me</h2>
          <p>
            I’m a full-stack developer who values accessibility, performance, and
            elegant simplicity. I love turning complex ideas into clean, user-friendly
            interfaces.
          </p>
        </section>

        <section id="projects">
          <div className="projects-controls">
            <h2 className="section-title">Selected Projects</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Filter size={16} />
              <select
                className="filter-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid">
            {filtered.map((p) => (
              <div key={p.id} className="card" onClick={() => setModalProject(p)}>
                <Code2 size={22} color="var(--accent)" />
                <h3>{p.title}</h3>
                <p>{p.short}</p>
                <button
                  className="btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(p.link, "_blank");
                  }}
                >
                  View Repo <ExternalLink size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" style={{ textAlign: "center" }}>
          <h2 className="section-title">Contact</h2>
          <p style={{ color: "var(--muted)" }}>
            Want to collaborate? Send me a quick message below.
          </p>

          <form
            onSubmit={submitContact}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              maxWidth: 600,
              margin: "20px auto",
            }}
          >
            <input
              required
              placeholder="Your name"
              value={contact.name}
              onChange={(e) => setContact({ ...contact, name: e.target.value })}
            />
            <input
              required
              type="email"
              placeholder="Your email"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
            />
            <textarea
              required
              rows={4}
              placeholder="Message"
              value={contact.message}
              onChange={(e) =>
                setContact({ ...contact, message: e.target.value })
              }
            />
            <button className="btn" type="submit">
              Send Message
            </button>
          </form>
        </section>

        <footer>© {new Date().getFullYear()} Salman Olanrewaju</footer>
      </main>

      {modalProject && (
        <div className="modal-backdrop" onClick={() => setModalProject(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setModalProject(null)}>
              <X />
            </button>
            <h3>{modalProject.title}</h3>
            <p style={{ color: "var(--muted)" }}>{modalProject.details}</p>
            <button
              className="btn"
              onClick={() => window.open(modalProject.link, "_blank")}
            >
              Open Repo
            </button>
          </div>
        </div>
      )}

      {showTop && (
        <button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
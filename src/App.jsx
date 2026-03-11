import { useState, useEffect } from "react";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

const SERVICES = [
  { icon: "🦷", title: "Preventive Care", desc: "Regular check-ups and fluoride treatments to prevent tooth decay and gum disease." },
  { icon: "🔧", title: "Restorative Care", desc: "Fillings, crowns, bridges, and dentures to restore damaged or missing teeth." },
  { icon: "😁", title: "Orthodontic Care", desc: "Braces and clear aligners to straighten teeth and correct bite issues." },
  { icon: "🩺", title: "Oral Surgery", desc: "Extractions, wisdom teeth removal, and other surgical procedures." },
  { icon: "✨", title: "Cosmetic Dentistry", desc: "Teeth whitening, veneers, and other procedures to improve appearance." },
  { icon: "🔩", title: "Dental Implants", desc: "A popular and effective way to replace missing teeth permanently." },
];

const FOOTER_COLS = [
  { title: "Patient Information", links: ["About Us", "History", "Before / Afters", "Testimonials", "Contact Us"] },
  { title: "Services", links: ["Preventive Care", "Implant Dentistry", "Cosmetic Dentistry", "Clear Braces", "Dental Emergency"] },
  { title: "Legal", links: ["Privacy Policy", "Terms & Conditions", "Insurance"] },
];

const globalCSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { width: 100%; overflow-x: hidden; }
  html { scroll-behavior: smooth; }
  a { text-decoration: none; }

  .nav-links { display: flex; gap: 28px; }
  .nav-cta { display: block; }
  .hamburger { display: none; cursor: pointer; background: none; border: none; padding: 4px; }

  @media (max-width: 768px) {
    .nav-links { display: none; }
    .nav-links.open {
      display: flex;
      flex-direction: column;
      position: absolute;
      top: 60px; left: 0; right: 0;
      background: #fff;
      padding: 20px 24px;
      gap: 18px;
      border-bottom: 1px solid #e8f0f4;
      z-index: 999;
      box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    }
    .nav-cta { display: none; }
    .hamburger { display: block; }
    .hero-cta-row { flex-direction: column !important; gap: 16px !important; }
    .two-col { grid-template-columns: 1fr !important; }
    .services-grid { grid-template-columns: 1fr 1fr !important; }
    .services-layout { grid-template-columns: 1fr !important; }
    .footer-grid { grid-template-columns: 1fr 1fr !important; }
    .footer-bottom { flex-direction: column !important; gap: 12px !important; }
    .hero-section { padding: 40px 20px 20px !important; }
    .section-pad { padding: 50px 20px !important; }
    .mock-image { height: 220px !important; }
  }

  @media (max-width: 480px) {
    .services-grid { grid-template-columns: 1fr !important; }
    .footer-grid { grid-template-columns: 1fr !important; }
  }

  .btn-primary {
    background: #3aaecc; color: #fff; border: none; border-radius: 5px;
    padding: 12px 22px; font-weight: 700; font-size: 11px; cursor: pointer;
    text-transform: uppercase; letter-spacing: 0.6px; white-space: nowrap;
    transition: background 0.2s;
  }
  .btn-primary:hover { background: #2d95b0; }
  .btn-outline {
    background: transparent; color: #3aaecc; border: 1.5px solid #3aaecc;
    border-radius: 5px; padding: 12px 22px; font-weight: 700; font-size: 11px;
    cursor: pointer; text-transform: uppercase; letter-spacing: 0.6px; white-space: nowrap;
    transition: all 0.2s;
  }
  .btn-outline:hover { background: #3aaecc; color: #fff; }

  .service-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(58,174,204,0.12); }
  .service-card { transition: transform 0.2s, box-shadow 0.2s; border-radius: 10px; padding: 20px; background: #fff; }
`;

export default function DentaPro() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const isMobile = useIsMobile();

  return (
    <>
      <style>{globalCSS}</style>
      <div style={{ fontFamily: "'Segoe UI', Georgia, sans-serif", color: "#1a2e3b", width: "100%" }}>

        {/* NAV */}
        <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", height: 62, background: "#fff", borderBottom: "1px solid #e8f0f4", position: "sticky", top: 0, zIndex: 200 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "#3aaecc", fontSize: 20 }}>🦷</span>
            <span style={{ fontWeight: 900,flexDirection: "column", gap: 1, fontSize: 18, letterSpacing: "-0.5px", color: "#1a2e3b" }}>
              DR ANISH’S SAI <br /> DENTAL CLINIC
            </span>
          </div>

          <div className={`nav-links${menuOpen ? " open" : ""}`}>
            {["Home", "About", "Patient Information", "Services", "Blog", "Contact"].map((l, i) => (
              <a key={l} href="#" onClick={() => setMenuOpen(false)}
                style={{ color: i === 0 ? "#3aaecc" : "#4a5568", fontSize: 13, fontWeight: i === 0 ? 700 : 500 }}>
                {l}
              </a>
            ))}
            {isMobile && (
              <button className="btn-primary" style={{ marginTop: 4 }}>Book an Appointment</button>
            )}
          </div>

          <button className="nav-cta btn-primary">Book an Appointment</button>

          <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <div style={{ width: 22, height: 2, background: "#1a2e3b", marginBottom: 5, borderRadius: 2 }} />
            <div style={{ width: 22, height: 2, background: "#1a2e3b", marginBottom: 5, borderRadius: 2 }} />
            <div style={{ width: 22, height: 2, background: "#1a2e3b", borderRadius: 2 }} />
          </button>
        </nav>

        {/* HERO */}
        <section className="hero-section" style={{ width: "100%", background: "#fff", padding: "60px 40px 20px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }} className="two-col">
            <div>
              <h1 style={{ fontSize: "clamp(32px, 5vw, 58px)", fontWeight: 900, lineHeight: 1.1, marginBottom: 24 }}>
                Treat yourself<br />with beautiful,<br /><span style={{ color: "#3aaecc" }}>white</span> smile.
              </h1>
              <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginTop: 28 }} className="hero-cta-row">
                {["Preventive Care", "Restorative Care", "Cosmetic Dentistry"].map((s, i) => (
                  <div key={s}>
                    <div style={{ color: "#3aaecc", fontSize: 11, fontWeight: 700, marginBottom: 4 }}>0{i + 1}.</div>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 3 }}>{s}</div>
                    <a href="#" style={{ color: "#3aaecc", fontSize: 12 }}>Learn More →</a>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "absolute", top: -10, left: 30, width: 70, height: 70, background: "#3aaecc", opacity: 0.15, borderRadius: 6 }} />
              <div style={{ position: "absolute", top: 20, right: 10, width: 45, height: 45, background: "#3aaecc", opacity: 0.3, borderRadius: 6 }} />
              <div className="mock-image" style={{ width: "100%", maxWidth: 340, height: 360, background: "linear-gradient(135deg,#d6f0f7,#a8dcea)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72 }}>
                <img src="Smile 1.png" style={{objectFit:"cover", width: "100%", height: "100%"}} alt="" />
              </div>
            </div>
          </div>
        </section>

        {/* EXPERT CARE */}
        <section className="section-pad" style={{ width: "100%", padding: "80px 40px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="two-col">
            <div className="mock-image" style={{ background: "linear-gradient(135deg,#b2e0ec,#7cc8de)", borderRadius: 14, height: 320, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>
              <img src="Image (5).png" style={{objectFit:"cover", width: "100%", height: "100%"}} alt="" />
            </div>
            <div>
              <h2 style={{ color: "#93D2E4",fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 900, lineHeight: 1.2, marginBottom: 18 }}>Expert dental care<br />for the whole family.</h2>
              <p style={{ color: "#5a7080", lineHeight: 1.8, fontSize: 14, marginBottom: 28 }}>
                Regular checkups, cleanings, and dental exams are essential for maintaining good oral health. We offer a full range of preventive care services, including fluoride treatments, dental sealants, and oral cancer screenings.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn-primary">Read About the Team</button>
                <button className="btn-outline">Learn More</button>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section-pad" style={{ background: "#f0f9fc", width: "100%", padding: "80px 40px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 50, alignItems: "start" }} className="services-layout">
              <h2 style={{ fontSize: "clamp(26px, 4vw, 34px)", fontWeight: 900, lineHeight: 1.2 }}>Everything you need in one place.</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }} className="services-grid">
                {SERVICES.map(s => (
                  <div key={s.title} className="service-card">
                    <div style={{ fontSize: 26, marginBottom: 10 }}>{s.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 7, color: "#1a2e3b" }}>{s.title}</div>
                    <div style={{ color: "#5a7080", fontSize: 13, lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DOCTOR */}
        <section className="section-pad" style={{ width: "100%", padding: "80px 40px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="two-col">
            <div className="mock-image" style={{ background: "linear-gradient(135deg,#c8e6f0,#90cfe0)", borderRadius: 14, height: 320, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72 }}>
              <img src="Image (6).png" style={{objectFit:"contain", width: "100%", height: "100%"}} alt="" />
            </div>
            <div>
              <h2 style={{ color:"#93D2E4", fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 900, lineHeight: 1.2, marginBottom: 16 }}>Professionals you can<br />trust. Period.</h2>
              <p style={{ color: "#5a7080", fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>
                Dr. Giovanni is a prominent dental specialist who knows how to treat every problem. Six years of experience translates into bespoke treatment of every patient.
              </p>
              <button className="btn-primary">Read More About Dr. Giovanni</button>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="section-pad" style={{ background: "#f0f9fc", width: "100%", padding: "80px 40px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="two-col">
            <div className="mock-image" style={{ background: "linear-gradient(135deg,#a8d8e8,#78c0d4)", borderRadius: 14, height: 300, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72 }}>
              <img src="Image (7).png" style={{objectFit:"contain", width: "100%", height: "100%"}} alt="" />
            </div>
            <div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 38px)", fontWeight: 900, marginBottom: 4 }}>Be featured.</h2>
              <div style={{ color: "#3aaecc", fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 900, marginBottom: 28 }}>#happysmile</div>
              <div style={{ background: "#fff", borderRadius: 10, padding: "24px 28px", boxShadow: "0 4px 24px rgba(58,174,204,0.1)", borderLeft: "4px solid #3aaecc" }}>
                <p style={{ fontStyle: "italic", fontSize: 15, lineHeight: 1.7, color: "#1a2e3b", marginBottom: 12 }}>
                  "Dr. Giovanni is a genius! Treatment went well and now my smile shines! Thank YOU!"
                </p>
                <div style={{ fontWeight: 700, color: "#3aaecc", fontSize: 14 }}>— Anna Marie</div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ background: "#1a2e3b", color: "#a0b4bf", padding: "60px 24px 28px", width: "100%" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 32, marginBottom: 40 }} className="footer-grid">
              {FOOTER_COLS.map(col => (
                <div key={col.title}>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 14, fontSize: 13 }}>{col.title}</div>
                  {col.links.map(l => (
                    <div key={l} style={{ fontSize: 12, marginBottom: 9, cursor: "pointer", transition: "color 0.2s" }}
                      onMouseEnter={e => e.target.style.color = "#3aaecc"}
                      onMouseLeave={e => e.target.style.color = "#a0b4bf"}>
                      {l}
                    </div>
                  ))}
                </div>
              ))}
              <div>
                <div style={{ color: "#fff", fontWeight: 700, marginBottom: 14, fontSize: 13 }}>Contact us</div>
                <div style={{ fontSize: 12, lineHeight: 2 }}>100 West Street<br />2nd Floor<br />New York, NY 10001</div>
                <div style={{ fontSize: 12, marginTop: 8 }}>📞 212-000-2299</div>
                <div style={{ fontSize: 12, marginTop: 4 }}>✉️ info@dentapro.com</div>
              </div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, marginBottom: 14, fontSize: 13 }}>Stay connected</div>
                <div style={{ display: "flex", gap: 6 }}>
                  <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address"
                    style={{ flex: 1, minWidth: 0, padding: "9px 10px", borderRadius: 4, border: "none", fontSize: 12, background: "#2a3e4b", color: "#fff", outline: "none" }} />
                  <button className="btn-primary" style={{ padding: "9px 12px", fontSize: 10 }}>Go</button>
                </div>
                <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
                  {["📘", "📷", "▶️", "🐦"].map((icon, i) => (
                    <span key={i} style={{ cursor: "pointer", fontSize: 18, transition: "opacity 0.2s" }}
                      onMouseEnter={e => e.target.style.opacity = "0.6"}
                      onMouseLeave={e => e.target.style.opacity = "1"}>
                      {icon}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="footer-bottom" style={{ borderTop: "1px solid #2a3e4b", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11 }}>
              <span>Copyright © 2023 DentaPro</span>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span style={{ color: "#3aaecc", fontSize: 14 }}>🦷</span>
                <span style={{ color: "#fff", fontWeight: 800 }}>DentaPro</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = ["Home", "About", "Rooms", "Amenities", "Gallery", "Contact"];

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : "at-top"}`} aria-label="Main navigation">
            <div
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    padding: "0 32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: scrolled ? "70px" : "88px",
                    transition: "height 0.4s ease",
                }}
            >
                {/* Logo */}
                <a href="#" style={{ textDecoration: "none" }} aria-label="Hotel Sadashiv — Home">
                    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                        <span
                            className="font-display"
                            style={{
                                fontSize: scrolled ? "22px" : "26px",
                                fontWeight: 600,
                                color: scrolled ? "var(--text-primary)" : "#fff",
                                transition: "all 0.4s ease",
                                letterSpacing: "0.04em",
                            }}
                        >
                            Hotel Sadashiv
                        </span>
                        <span
                            style={{
                                fontSize: "9px",
                                letterSpacing: "0.25em",
                                textTransform: "uppercase",
                                color: scrolled ? "var(--gold)" : "rgba(255,255,255,0.75)",
                                transition: "all 0.4s ease",
                                marginTop: "2px",
                            }}
                        >
                            Omkareshwar · Madhya Pradesh
                        </span>
                    </div>
                </a>

                {/* Desktop Links */}
                <ul
                    className="desktop-nav"
                    style={{
                        display: "flex",
                        gap: "36px",
                        listStyle: "none",
                        alignItems: "center",
                    }}
                >
                    {links.map((link) => (
                        <li key={link}>
                            <a
                                href={`#${link.toLowerCase()}`}
                                className={`nav-link ${scrolled ? "nav-link--dark" : "nav-link--light"}`}
                            >
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Book CTA */}
                <a
                    href="tel:+919754722273"
                    className="btn-gold"
                    style={{ fontSize: "11px", padding: "10px 22px", letterSpacing: "0.1em" }}
                    aria-label="Call Hotel Sadashiv to book"
                >
                    <span>📞 Book Now</span>
                </a>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="hamburger-btn"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    style={{
                        display: "none",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: scrolled ? "var(--text-primary)" : "#fff",
                        fontSize: "22px",
                    }}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div
                    style={{
                        background: "rgba(253,248,243,0.98)",
                        backdropFilter: "blur(12px)",
                        padding: "20px 32px 28px",
                        borderTop: "1px solid var(--border)",
                    }}
                >
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            onClick={() => setMenuOpen(false)}
                            style={{
                                display: "block",
                                padding: "12px 0",
                                textDecoration: "none",
                                color: "var(--text-secondary)",
                                fontSize: "14px",
                                fontWeight: 500,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                borderBottom: "1px solid var(--border)",
                            }}
                        >
                            {link}
                        </a>
                    ))}
                    <a
                        href="tel:+919754722273"
                        className="btn-gold"
                        style={{ marginTop: "18px", width: "100%", justifyContent: "center" }}
                        onClick={() => setMenuOpen(false)}
                    >
                        <span>📞 +91 97547 22273</span>
                    </a>
                </div>
            )}

            <style>{`
        .nav-link {
          text-decoration: none;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          position: relative;
          padding-bottom: 4px;
          transition: color 0.3s ease;
        }
        .nav-link--light { color: rgba(255,255,255,0.9); }
        .nav-link--dark  { color: var(--text-secondary); }
        .nav-link--light:hover { color: #fff; }
        .nav-link--dark:hover  { color: var(--gold); }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1px;
          background: var(--gold);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }

        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
          nav a.btn-gold { display: none; }
        }
      `}</style>
        </nav>
    );
}

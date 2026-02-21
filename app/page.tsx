// Server Component — no "use client"
// All interactivity is handled by imported client sub-components.

import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import ScrollRevealInit from "./components/ScrollRevealInit";

// ─── Page-level metadata (overrides layout defaults if needed) ───────────────
export const metadata: Metadata = {
  title: "Hotel Sadashiv | Best Hotel in Omkareshwar near Mamleshwar Temple",
  description:
    "Hotel Sadashiv – comfortable and affordable rooms in Omkareshwar on Mamleshwar Temple Road, behind Gajanand Ashram. Perfect stay for pilgrims visiting the 12 Jyotirlinga. Call +91 97547 22273.",
};

// ─── JSON-LD Structured Data ──────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LodgingBusiness",
      "@id": "https://www.hotelsadashiv.lxre.in/#hotel",
      name: "Hotel Sadashiv",
      url: "https://www.hotelsadashiv.lxre.in",
      telephone: "+919754722273",
      image: [
        "https://www.hotelsadashiv.lxre.in/image1.jpeg",
        "https://www.hotelsadashiv.lxre.in/image2.jpeg",
        "https://www.hotelsadashiv.lxre.in/image5.jpeg",
      ],
      description:
        "Hotel Sadashiv is a comfortable hotel located on Mamleshwar Temple Road, behind Gajanand Ashram in the sacred town of Omkareshwar, Madhya Pradesh — ideal for pilgrims visiting the Mamleshwar Jyotirlinga.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mamleshwar Temple Rd., Behind Gajanand Ashram",
        addressLocality: "Omkareshwar",
        addressRegion: "Madhya Pradesh",
        postalCode: "450554",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 22.24172,
        longitude: 76.15483,
      },
      hasMap: "https://maps.app.goo.gl/ATgsYv3RRHZN1Tyj7?g_st=iw",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
        { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
        { "@type": "LocationFeatureSpecification", name: "Vegetarian Restaurant", value: true },
        { "@type": "LocationFeatureSpecification", name: "24-hour Front Desk", value: true },
      ],
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI",
      checkinTime: "12:00",
      checkoutTime: "11:00",
      starRating: { "@type": "Rating", ratingValue: "3" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.hotelsadashiv.lxre.in/",
        },
      ],
    },
  ],
};

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section id="home" className="hero-section" aria-label="Hotel Sadashiv Hero">
      <div
        className="hero-bg anim-hero-zoom"
        style={{
          backgroundImage: "url('/image1.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "absolute",
          inset: 0,
        }}
        role="img"
        aria-label="Hotel Sadashiv exterior, Omkareshwar"
      />
      <div className="hero-overlay" />

      {/* Corner ornaments */}
      <div className="hero-corner hero-corner--tl" aria-hidden="true" />
      <div className="hero-corner hero-corner--br" aria-hidden="true" />

      <div className="hero-content">
        <p
          className="anim-fade-up delay-100"
          style={{
            fontSize: "11px",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "var(--gold-light)",
            fontWeight: 600,
            marginBottom: "20px",
            opacity: 0,
          }}
        >
          ✦ Sacred Omkareshwar, Madhya Pradesh ✦
        </p>

        <h1
          className="font-display anim-fade-up delay-200"
          style={{
            fontSize: "clamp(3rem, 8vw, 6.5rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            color: "#fff",
            marginBottom: "24px",
            opacity: 0,
            textShadow: "0 2px 30px rgba(0,0,0,0.3)",
          }}
        >
          Hotel Sadashiv
        </h1>

        <p
          className="anim-fade-up delay-400"
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            color: "rgba(255,255,255,0.85)",
            maxWidth: "520px",
            margin: "0 auto 36px",
            lineHeight: 1.7,
            opacity: 0,
          }}
        >
          A sanctuary of comfort near the divine Mamleshwar Temple.
          Experience tranquility, warmth, and the soul of Omkareshwar.
        </p>

        <div
          className="anim-fade-up delay-600"
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
            opacity: 0,
          }}
        >
          <a href="#rooms" className="btn-gold">
            <span>Explore Rooms</span>
          </a>
          <a
            href="https://maps.app.goo.gl/ATgsYv3RRHZN1Tyj7?g_st=iw"
            className="btn-outline"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get directions to Hotel Sadashiv on Google Maps"
          >
            Get Directions
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="anim-fade-up delay-800"
        style={{
          position: "absolute",
          bottom: "36px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          opacity: 0,
        }}
        aria-hidden="true"
      >
        <span style={{ fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
          Scroll to explore
        </span>
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(201,151,74,0.8), transparent)", animation: "float 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

// ─── Marquee Banner ──────────────────────────────────────────────────────────
function MarqueeBanner() {
  const items = Array(2).fill([
    "✦ Divine Location",
    "✦ Comfortable Rooms",
    "✦ Near Mamleshwar Temple",
    "✦ Warm Hospitality",
    "✦ Sacred Omkareshwar",
    "✦ Pilgrimage Accommodation",
  ]).flat();

  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#fff", fontWeight: 600, whiteSpace: "nowrap" }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="section-pad" style={{ background: "var(--bg-warm)" }} aria-label="About Hotel Sadashiv">
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }} className="about-grid">
        {/* Image collage */}
        <div className="reveal-left" style={{ position: "relative" }}>
          <div className="img-zoom-wrap" style={{ borderRadius: "2px", overflow: "hidden" }}>
            <Image src="/image2.jpeg" alt="Hotel Sadashiv — comfortable accommodation in Omkareshwar Madhya Pradesh" width={560} height={420}
              style={{ width: "100%", height: "420px", objectFit: "cover", display: "block" }} />
          </div>
          <div className="anim-float" style={{ position: "absolute", bottom: "-24px", right: "-24px", background: "var(--gold)", color: "#fff", padding: "24px 28px", textAlign: "center", boxShadow: "0 16px 50px rgba(201,151,74,0.35)" }}>
            <div className="font-display" style={{ fontSize: "36px", fontWeight: 600, lineHeight: 1 }}>∞</div>
            <div style={{ fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "4px" }}>Divine Comfort</div>
          </div>
          <div className="img-zoom-wrap" style={{ position: "absolute", top: "-20px", left: "-20px", width: "160px", height: "120px", border: "4px solid var(--bg-warm)", boxShadow: "0 8px 30px rgba(0,0,0,0.15)", overflow: "hidden" }}>
            <Image src="/image8.jpeg" alt="Hotel Sadashiv room interior" width={160} height={120}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </div>

        {/* Text */}
        <div className="reveal">
          <p className="section-tag">About Us</p>
          <div className="gold-line gold-line-left" />
          <h2 className="section-title" style={{ marginBottom: "24px" }}>
            Your Peaceful Retreat in Sacred Omkareshwar
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, marginBottom: "20px" }}>
            Nestled in the holy town of <strong style={{ color: "var(--text-primary)" }}>Omkareshwar</strong> beside the sacred Narmada River,{" "}
            <strong style={{ color: "var(--text-primary)" }}>Hotel Sadashiv</strong> offers pilgrims and travellers a comfortable haven close to the revered{" "}
            <strong style={{ color: "var(--text-primary)" }}>Mamleshwar Temple</strong> — one of the twelve Jyotirlinga shrines of Lord Shiva.
          </p>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, marginBottom: "32px" }}>
            Whether you are here for a religious journey to the <strong style={{ color: "var(--text-primary)" }}>Omkareshwar Jyotirlinga</strong> or to explore the natural beauty of Madhya Pradesh, we ensure your stay is restful, warm, and memorable with modern amenities and genuine hospitality.
          </p>

          <div style={{ display: "flex", gap: "40px", marginBottom: "36px", paddingTop: "24px", borderTop: "1px solid var(--border)" }}>
            {[{ num: "11+", label: "Room Types" }, { num: "24/7", label: "Service" }, { num: "1 km", label: "To Temple" }].map((stat) => (
              <div key={stat.label}>
                <div className="font-display" style={{ fontSize: "2.4rem", fontWeight: 600, color: "var(--gold)", lineHeight: 1 }}>{stat.num}</div>
                <div style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginTop: "4px" }}>{stat.label}</div>
              </div>
            ))}
          </div>
          <a href="#contact" className="btn-gold"><span>Contact Us</span></a>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr !important;gap:60px !important;}}`}</style>
    </section>
  );
}

// ─── Rooms Section ────────────────────────────────────────────────────────────
const rooms = [
  { img: "/image1.jpeg", name: "Standard Room", desc: "Clean, comfortable rooms with essential amenities for pilgrims and travellers.", features: ["AC / Non-AC", "Private Bathroom", "Daily Housekeeping"] },
  { img: "/image2.jpeg", name: "Deluxe Room", desc: "Spacious rooms with enhanced furnishings and peaceful views of the surroundings.", features: ["Air Conditioning", "City/Garden View", "Premium Bedding"] },
  { img: "/image3.jpeg", name: "Family Suite", desc: "Large suite ideal for families making a sacred pilgrimage to Omkareshwar.", features: ["Multiple Beds", "Sitting Area", "Extended Space"] },
];

function RoomsSection() {
  return (
    <section id="rooms" className="section-pad" style={{ background: "var(--bg)" }} aria-label="Hotel Sadashiv Rooms">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "64px" }}>
          <p className="section-tag">Accommodation</p>
          <div className="gold-line" />
          <h2 className="section-title">Our Rooms &amp; Suites</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "520px", margin: "16px auto 0", lineHeight: 1.8 }}>
            Each room is thoughtfully designed to provide comfort and peace after a day of spiritual exploration in Omkareshwar.
          </p>
        </div>

        <div className="stagger-children" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "28px" }}>
          {rooms.map((room) => (
            <article key={room.name} className="reveal card-warm room-card" style={{ borderRadius: "2px" }}>
              <div className="img-zoom-wrap" style={{ height: "240px" }}>
                <Image src={room.img} alt={`${room.name} at Hotel Sadashiv Omkareshwar`} width={400} height={240}
                  style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }} />
              </div>
              <div className="room-card-overlay" />
              <div className="room-card-info">
                <h3 className="font-display" style={{ fontSize: "1.5rem", color: "#fff", fontWeight: 500 }}>{room.name}</h3>
                <p className="room-card-cta" style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px" }}>{room.desc}</p>
                <div className="room-card-cta" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {room.features.map((f) => (
                    <span key={f} style={{ background: "rgba(201,151,74,0.25)", border: "1px solid rgba(201,151,74,0.5)", color: "var(--gold-light)", fontSize: "10px", padding: "4px 10px", letterSpacing: "0.1em", textTransform: "uppercase" }}>{f}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal" style={{ textAlign: "center", marginTop: "48px" }}>
          <a href="tel:+919754722273" className="btn-gold"><span>📞 Enquire About Rooms</span></a>
        </div>
      </div>
    </section>
  );
}

// ─── Amenities Section ────────────────────────────────────────────────────────
const AMENITY_FLOAT_DELAYS = ["0s", "0.5s", "1s", "1.5s", "0.3s", "0.8s", "1.3s", "1.8s"];

const amenities = [
  { icon: "🛕", label: "Temple Proximity", desc: "Walking distance to Mamleshwar Jyotirlinga" },
  { icon: "🌊", label: "Narmada Views", desc: "Enjoy serene views of the holy Narmada River" },
  { icon: "❄️", label: "AC Rooms", desc: "Air-conditioned rooms for your comfort" },
  { icon: "🍽️", label: "In-house Dining", desc: "Pure vegetarian food served fresh daily" },
  { icon: "🅿️", label: "Parking", desc: "Secure vehicle parking available" },
  { icon: "📶", label: "Free WiFi", desc: "Complimentary WiFi throughout the hotel" },
  { icon: "🧹", label: "Housekeeping", desc: "Daily cleaning and linen change service" },
  { icon: "📞", label: "24/7 Reception", desc: "Round-the-clock front desk assistance" },
];

function AmenitiesSection() {
  return (
    <section id="amenities" className="section-pad" style={{ background: "linear-gradient(180deg, var(--bg-warm) 0%, var(--bg) 100%)" }} aria-label="Hotel Sadashiv Amenities">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "60px" }}>
          <p className="section-tag">Facilities &amp; Services</p>
          <div className="gold-line" />
          <h2 className="section-title">Hotel Amenities</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "480px", margin: "16px auto 0", lineHeight: 1.8 }}>
            Everything you need for a peaceful and comfortable pilgrimage stay in Omkareshwar.
          </p>
        </div>

        <div className="stagger-children" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "auto auto", gap: "20px" }}>
          {amenities.map((a, i) => (
            <div key={a.label} className="reveal amenity-card">
              <div
                style={{ fontSize: "2.2rem", marginBottom: "16px", display: "block", animation: "float 4s ease-in-out infinite", animationDelay: AMENITY_FLOAT_DELAYS[i] ?? "0s" }}
                role="img"
                aria-label={a.label}
              >
                {a.icon}
              </div>
              <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px", letterSpacing: "0.03em" }}>{a.label}</h3>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery Section ──────────────────────────────────────────────────────────
function GallerySection() {
  const galleryImages = [
    { src: "/image1.jpeg", alt: "Hotel Sadashiv main view Omkareshwar" },
    { src: "/image2.jpeg", alt: "Hotel exterior surroundings Omkareshwar" },
    { src: "/image3.jpeg", alt: "Standard room Hotel Sadashiv" },
    { src: "/image4.jpeg", alt: "Deluxe room Hotel Sadashiv" },
    { src: "/image5.jpeg", alt: "Family suite Hotel Sadashiv Omkareshwar" },
    { src: "/image6.jpeg", alt: "Premium room Hotel Sadashiv" },
    { src: "/image7.jpeg", alt: "Hotel room interior Omkareshwar" },
    { src: "/image8.jpeg", alt: "Room detail Hotel Sadashiv" },
    { src: "/image9.jpeg", alt: "Hotel interior Hotel Sadashiv" },
    { src: "/image10.jpeg", alt: "Hotel room view Omkareshwar" },
    { src: "/image11.jpeg", alt: "Hotel ambiance Hotel Sadashiv" },
  ];

  return (
    <section id="gallery" className="section-pad" style={{ background: "var(--bg)" }} aria-label="Hotel Sadashiv Photo Gallery">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "56px" }}>
          <p className="section-tag">Visual Tour</p>
          <div className="gold-line" />
          <h2 className="section-title">Gallery</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "440px", margin: "16px auto 0", lineHeight: 1.8 }}>
            A glimpse into the comfort and warmth of Hotel Sadashiv, Omkareshwar.
          </p>
        </div>

        {/* Pinterest masonry */}
        <div className="reveal" style={{ columns: "3 260px", columnGap: "14px" }}>
          {galleryImages.map((img, i) => (
            <div key={i} className="masonry-card" style={{ breakInside: "avoid", marginBottom: "14px", position: "relative", overflow: "hidden", display: "inline-block", width: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} loading="lazy" style={{ width: "100%", height: "auto", display: "block", transition: "transform 0.5s ease" }} />
              <div className="masonry-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(44,24,16,0.65) 0%, transparent 55%)", opacity: 0, transition: "opacity 0.35s ease", display: "flex", alignItems: "flex-end", padding: "16px" }}>
                <span style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#fff", fontWeight: 500 }}>{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Quote Banner ─────────────────────────────────────────────────────────────
function QuoteBanner() {
  return (
    <section style={{ background: "linear-gradient(135deg, var(--text-primary) 0%, #3d1f0f 50%, #4a2810 100%)", padding: "90px 24px", textAlign: "center", position: "relative", overflow: "hidden" }} aria-label="Hotel tagline">
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,151,74,0.07) 0%, transparent 70%)", pointerEvents: "none" }} aria-hidden="true" />
      <div className="reveal" style={{ position: "relative", maxWidth: "700px", margin: "0 auto" }}>
        <div className="font-display" style={{ fontSize: "5rem", color: "var(--gold)", lineHeight: 1, marginBottom: "12px", opacity: 0.6 }} aria-hidden="true">&ldquo;</div>
        <blockquote className="font-display" style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontStyle: "italic", color: "#fff", lineHeight: 1.5, fontWeight: 300, marginBottom: "28px" }}>
          Where spiritual serenity meets genuine comfort — a place that feels like home in the lap of the divine Narmada.
        </blockquote>
        <div style={{ display: "inline-block", width: "40px", height: "1px", background: "var(--gold)", marginBottom: "16px" }} />
        <p style={{ fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold-light)" }}>Hotel Sadashiv, Omkareshwar</p>
      </div>
    </section>
  );
}

// ─── Contact / Location Section ───────────────────────────────────────────────
function ContactSection() {
  return (
    <section id="contact" className="section-pad" style={{ background: "var(--bg-warm)", borderTop: "1px solid var(--border)" }} aria-label="Hotel Sadashiv Contact and Location">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "64px" }}>
          <p className="section-tag">Find Us</p>
          <div className="gold-line" />
          <h2 className="section-title">Location &amp; Contact</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "440px", margin: "16px auto 0", lineHeight: 1.8 }}>
            Conveniently located on Mamleshwar Temple Road — the heart of sacred Omkareshwar.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "start" }} className="contact-grid">
          {/* Map */}
          <div className="reveal-left" style={{ borderRadius: "2px", overflow: "hidden", boxShadow: "0 16px 60px var(--shadow-warm)" }}>
            <iframe
              className="map-frame"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.7239876543215!2d76.15483!3d22.24172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963e7deef5c9ef7%3A0x2b95c7f9b4f28a44!2sHotel%20Sadashiv%2C%20Omkareshwar!5e0!3m2!1sen!2sin!4v1708000000000!5m2!1sen!2sin"
              width="100%" height="420"
              style={{ border: 0, display: "block" }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Sadashiv on Google Maps — Omkareshwar, Madhya Pradesh"
            />
          </div>

          {/* Contact details */}
          <div className="reveal-right">
            {/* Address */}
            <div className="contact-card" style={{ marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
                <span className="contact-icon-box" aria-hidden="true">📍</span>
                <div>
                  <h3 className="contact-label">Address</h3>
                  <address style={{ fontStyle: "normal", color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "15px" }}>
                    Mamleshwar Temple Rd.,<br />Behind Gajanand Ashram,<br />Omkareshwar, Madhya Pradesh 450554
                  </address>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="contact-card" style={{ marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
                <span className="contact-icon-box" aria-hidden="true">📞</span>
                <div>
                  <h3 className="contact-label">Phone</h3>
                  <a href="tel:+919754722273" className="contact-phone-link">+91 97547 22273</a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="contact-card" style={{ marginBottom: "28px" }}>
              <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
                <span className="contact-icon-box" aria-hidden="true">⏰</span>
                <div>
                  <h3 className="contact-label">Reception Hours</h3>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>Open 24 hours, 7 days a week</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <a href="https://maps.app.goo.gl/ATgsYv3RRHZN1Tyj7?g_st=iw" target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ flex: 1, justifyContent: "center" }} aria-label="Open Hotel Sadashiv in Google Maps">
                <span>🗺️ Open in Maps</span>
              </a>
              <a href="tel:+919754722273" className="btn-gold" style={{ flex: 1, justifyContent: "center", background: "linear-gradient(135deg, var(--text-primary), #4a2810)" }} aria-label="Call Hotel Sadashiv">
                <span>📞 Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const navLinks = ["Home", "About", "Rooms", "Amenities", "Gallery", "Contact"];
  return (
    <footer className="footer-bg" style={{ padding: "70px 24px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: "56px", paddingBottom: "48px", borderBottom: "1px solid rgba(255,255,255,0.1)" }} className="footer-grid">
        <div>
          <h2 className="font-display" style={{ fontSize: "2rem", fontWeight: 500, color: "#fff", marginBottom: "6px" }}>Hotel Sadashiv</h2>
          <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold-light)", marginBottom: "20px" }}>Omkareshwar, Madhya Pradesh</p>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: 1.8, maxWidth: "280px" }}>
            A peaceful sanctuary for pilgrims and travellers visiting the sacred Mamleshwar Jyotirlinga shrine of Omkareshwar.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h3 style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "22px", fontWeight: 600 }}>Quick Links</h3>
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="footer-nav-link">→ {link}</a>
          ))}
        </nav>
        <address style={{ fontStyle: "normal" }}>
          <h3 style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "22px", fontWeight: 600 }}>Contact</h3>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: 1.85 }}>
            Mamleshwar Temple Rd.,<br />Behind Gajanand Ashram,<br />Omkareshwar, MP 450554
            <br /><br />
            <a href="tel:+919754722273" className="footer-phone-link">📞 +91 97547 22273</a>
            <br />
            <a href="https://maps.app.goo.gl/ATgsYv3RRHZN1Tyj7?g_st=iw" target="_blank" rel="noopener noreferrer" className="footer-maps-link">🗺️ View on Google Maps</a>
          </p>
        </address>
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", paddingTop: "24px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px" }}>© 2024 Hotel Sadashiv, Omkareshwar. All rights reserved.</p>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px" }}>Mamleshwar Temple Rd., Omkareshwar, MP 450554</p>
      </div>
      <style>{`@media(max-width:768px){.footer-grid{grid-template-columns:1fr !important;gap:36px !important;}}`}</style>
    </footer>
  );
}

// ─── Main Page (Server Component) ────────────────────────────────────────────
export default function HotelSadashivPage() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Client components (interactive only) */}
      <Navbar />
      <ScrollRevealInit />

      <main id="main-content">
        <HeroSection />
        <MarqueeBanner />
        <AboutSection />
        <RoomsSection />
        <AmenitiesSection />
        <GallerySection />
        <QuoteBanner />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

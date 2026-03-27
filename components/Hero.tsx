import Link from "next/link";

export default function Hero() {
  return (
    <section style={{ position: "relative", width: "100%", overflow: "hidden", minHeight: 600 }}>
      {/* Background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/DSC_5377.jpg"
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          zIndex: 0,
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.75) 100%)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 600,
          padding: "3rem 2rem",
          textAlign: "center",
        }}
      >
        {/* 1. TCPHwords image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/cottage-playhouse assets/TCPHwords.webp"
          alt="The Cottage Playhouse"
          className="hero-words"
          style={{
            maxWidth: 460,
            width: "90%",
            display: "block",
            margin: "0 auto",
            marginBottom: "2rem",
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.4))",
          }}
        />

        {/* 2. Body text */}
        <p
          className="hero-body"
          style={{
            color: "#ffffff",
            fontSize: "1.05rem",
            lineHeight: 1.85,
            maxWidth: 620,
            margin: "0 auto",
            marginBottom: "0.5rem",
            textShadow: "0 1px 4px rgba(0,0,0,0.5)",
            fontFamily: "var(--font-nunito-sans), sans-serif",
          }}
        >
          The Cottage Playhouse is a family owned business in the heart of
          Montclair, offering early age education in a nurturing home-like
          environment for children ages two to five. The mother-daughter duo,
          Judy Gray and Michelle Sosa, provide a personalized approach in
          learning pre-kindergarten essentials.
        </p>

        {/* 3. Eyebrow line */}
        <p
          style={{
            color: "#7EEAEA",
            fontSize: "0.85rem",
            fontWeight: 600,
            letterSpacing: "0.05em",
            marginBottom: "2rem",
            fontFamily: "var(--font-nunito-sans), sans-serif",
          }}
        >
          Since 1999 • Montclair, Oakland • Ages 2–5
        </p>

        {/* 4. Buttons */}
        <div
          className="hero-buttons"
          style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}
        >
          <Link
            href="/enrollment"
            style={{
              backgroundColor: "#ffffff",
              color: "#4DBBBB",
              borderRadius: 9999,
              padding: "0.75rem 2rem",
              fontWeight: 700,
              marginRight: "1rem",
              fontFamily: "var(--font-nunito-sans), sans-serif",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Schedule a Visit
          </Link>
          <Link
            href="/about"
            style={{
              backgroundColor: "#E8834A",
              color: "#ffffff",
              borderRadius: 9999,
              padding: "0.75rem 2rem",
              fontWeight: 700,
              fontFamily: "var(--font-nunito-sans), sans-serif",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Learn More
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section:has(.hero-content) {
            min-height: 500px !important;
          }
          .hero-content {
            min-height: 500px !important;
          }
          .hero-words {
            max-width: 85% !important;
          }
          .hero-body {
            font-size: 0.95rem !important;
          }
          .hero-buttons {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.75rem !important;
            width: 100% !important;
            max-width: 320px !important;
          }
          .hero-buttons a {
            margin-right: 0 !important;
            text-align: center !important;
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
}

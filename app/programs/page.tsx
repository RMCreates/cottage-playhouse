import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tiles = [
  {
    bg: "#C8EAEA",
    titleColor: "#3A9999",
    title: "Arts & Crafts",
    body: "Students begin their day at The Cottage Playhouse by creating and exploring different types of art. This gives the children an opportunity to express, invent, imagine, play, experiment, and develop all types of masterpieces.",
  },
  {
    bg: "#FAD5BC",
    titleColor: "#C4622D",
    title: "Classes",
    body: "We offer a variety of classes at no extra cost which include Spanish, science, kindermusik, creative movement, and dance. Classes are subject to change based on teacher availability.",
  },
  {
    bg: "#C8DFC0",
    titleColor: "#3A7A34",
    title: "Outdoor Space",
    body: "Our enclosed gated facility includes two outside play areas. Area one has a large multi function play structure and a separate playhouse filled with costumes, dolls and a kitchen for imaginative play. Area two includes tricycles, ride-in cars, a play kitchen and chalk for pavement art. Both areas include a bubble machine.",
  },
  {
    bg: "#FFF6D6",
    titleColor: "#8A6A00",
    title: "Snacks",
    body: "Parents are responsible for bringing their child's lunch and snacks. We request you do not pack nuts or nut butter.",
  },
];

export default function ProgramsPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* Page hero banner */}
        <div
          style={{
            backgroundColor: "var(--teal)",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              color: "#ffffff",
              fontFamily: "var(--font-playfair-display), serif",
              marginBottom: "0.75rem",
            }}
          >
            Our Programs
          </h1>
          <p
            style={{
              color: "#ffffff",
              opacity: 0.9,
              fontFamily: "var(--font-nunito-sans), sans-serif",
              fontSize: "1.1rem",
            }}
          >
            Everything your child needs to grow and thrive
          </p>
        </div>

        {/* What We Offer section */}
        <section style={{ backgroundColor: "#ffffff", padding: "4rem 2rem" }}>
          <h2
            style={{
              textAlign: "center",
              fontFamily: "var(--font-playfair-display), serif",
              color: "var(--ink)",
              marginBottom: "2.5rem",
            }}
          >
            What We Offer
          </h2>
          <div
            className="programs-grid"
            style={{
              maxWidth: 900,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.5rem",
            }}
          >
            {tiles.map((tile) => (
              <div
                key={tile.title}
                className="offer-tile"
                style={{
                  backgroundColor: tile.bg,
                  borderRadius: "1rem",
                  padding: "2rem",
                  borderLeft: `4px solid ${tile.titleColor}`,
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-playfair-display), serif",
                    color: tile.titleColor,
                    fontSize: "1.2rem",
                    marginBottom: "0.75rem",
                  }}
                >
                  {tile.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-nunito-sans), sans-serif",
                    color: "var(--ink)",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                  }}
                >
                  {tile.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Price Guarantee section */}
        <section
          style={{
            backgroundColor: "var(--teal)",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              color: "#ffffff",
              fontFamily: "var(--font-playfair-display), serif",
              marginBottom: "1rem",
            }}
          >
            Price Guarantee
          </h2>
          <p
            style={{
              color: "#ffffff",
              fontFamily: "var(--font-nunito-sans), sans-serif",
              fontSize: "1.05rem",
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            We guarantee your child&apos;s daily tuition rate for the duration
            of your child&apos;s enrollment at The Cottage Playhouse.
          </p>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#ffffff",
              borderRadius: "1rem",
              padding: "1.5rem 3rem",
              marginTop: "1.5rem",
            }}
          >
            <p
              style={{
                color: "var(--teal)",
                fontFamily: "var(--font-nunito-sans), sans-serif",
                fontWeight: 600,
                marginBottom: "0.25rem",
              }}
            >
              5 days per week
            </p>
            <p
              style={{
                color: "var(--ink)",
                fontFamily: "var(--font-playfair-display), serif",
                fontSize: "2rem",
                fontWeight: 700,
                marginBottom: "0.5rem",
              }}
            >
              $2,220 per month
            </p>
            <p
              style={{
                color: "#555555",
                fontFamily: "var(--font-nunito-sans), sans-serif",
                fontSize: "0.85rem",
              }}
            >
              Holiday and vacation days listed on our calendar receive a daily credit.
            </p>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .programs-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}

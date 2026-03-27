import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const schedule = [
  { time: "8:30am", description: "Arts and crafts — projects change daily so there is always something new to create" },
  { time: "9:30am", description: "Story time, hand rhymes and songs" },
  { time: "10:00am", description: "Guest teacher class of the day" },
  { time: "10:30am", description: "Snack" },
  { time: "11:00am", description: "Outside play" },
  { time: "12:00pm", description: "Sharing circle — days of the week, months, planets, seasons, oceans and continents, counting, letter sounds and theme of the month" },
  { time: "12:30pm", description: "Lunch" },
  { time: "1:00pm", description: "Nap and rest time. Children that don't nap work in small groups on kindergarten curriculum" },
  { time: "2:00pm", description: "Puzzles, building, board games, free time" },
  { time: "2:30pm", description: "Pick up" },
];

export default function AboutPage() {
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
            About Us
          </h1>
          <p
            style={{
              color: "#ffffff",
              opacity: 0.9,
              fontFamily: "var(--font-nunito-sans), sans-serif",
              fontSize: "1.1rem",
            }}
          >
            A nurturing home away from home since 1999
          </p>
        </div>

        {/* Our Story section */}
        <section style={{ backgroundColor: "#ffffff", padding: "4rem 2rem" }}>
          <div
            style={{
              maxWidth: 1000,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3rem",
              alignItems: "center",
            }}
            className="about-grid"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/DSC_5195.jpg"
              alt="Judy and Michelle at The Cottage Playhouse"
              style={{
                borderRadius: "1rem",
                width: "100%",
                objectFit: "cover",
                aspectRatio: "4/3",
                display: "block",
              }}
            />
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-playfair-display), serif",
                  color: "var(--ink)",
                  marginBottom: "1.25rem",
                }}
              >
                Meet Judy &amp; Michelle
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-nunito-sans), sans-serif",
                  color: "var(--ink)",
                  fontSize: "1.05rem",
                  lineHeight: 1.9,
                  marginBottom: "1.25rem",
                }}
              >
                The Cottage Playhouse is a family owned business in the heart of
                Montclair, offering early age education in a nurturing home-like
                environment for children ages two to five. The mother-daughter
                duo, Judy Gray and Michelle Sosa, provide a personalized approach
                in learning pre-kindergarten essentials.
              </p>
              <p
                style={{
                  fontFamily: "var(--font-nunito-sans), sans-serif",
                  color: "var(--ink)",
                  fontSize: "1.05rem",
                  lineHeight: 1.9,
                }}
              >
                At the Cottage Playhouse, nurturing a child&apos;s natural
                curiosity and enthusiasm is emphasized through play-based
                education and peer socialization. Nestled in the hills between
                Montclair Elementary and the Oakland Public Library, the early
                age care center offers a safe and whimsical wooded environment
                rich in trees, flowers, and the occasional deer.
              </p>
            </div>
          </div>
        </section>

        {/* Daily Routine section */}
        <section
          style={{ backgroundColor: "var(--soft-yellow)", padding: "4rem 2rem" }}
        >
          <h2
            style={{
              textAlign: "center",
              fontFamily: "var(--font-playfair-display), serif",
              color: "var(--ink)",
              marginBottom: "2.5rem",
            }}
          >
            A Day at The Cottage Playhouse
          </h2>
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            {schedule.map((entry, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "100px 1fr",
                  gap: "1.25rem",
                  alignItems: "baseline",
                  paddingBottom: "1.1rem",
                  marginBottom: "1.1rem",
                  borderBottom: i < schedule.length - 1 ? "1px solid rgba(0,0,0,0.07)" : "none",
                }}
              >
                <span
                  style={{
                    color: "var(--teal)",
                    fontFamily: "var(--font-nunito-sans), sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {entry.time}
                </span>
                <span
                  style={{
                    color: "var(--ink)",
                    fontFamily: "var(--font-nunito-sans), sans-serif",
                    fontSize: "1rem",
                    lineHeight: 1.7,
                  }}
                >
                  {entry.description}
                </span>
              </div>
            ))}
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}

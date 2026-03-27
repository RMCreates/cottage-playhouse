const testimonials = [
  {
    quote:
      "Our son attended Cottage Playhouse from the time he was about three until graduation and we could not be happier with the experience. Michelle, Judy, and all the teachers are warm, loving, consistent, organized, and communicative. They created a nurturing and safe space for the children to play, learn, and grow.",
    attribution: "— Marnie and Jeff, parents",
  },
  {
    quote:
      "The Cottage Playhouse was a special place for our son for 3 years. It is a safe, nurturing and fun environment filled with great people who will take very good care of your child. Michelle, Judy and their teachers are truly a special group.",
    attribution: "— Mar Brandt, parent",
  },
  {
    quote:
      "From day one our family has loved The Cottage Playhouse. Michelle, Judy and their staff go above and beyond for the kids. My daughter is always happy in the morning to go there and see her friends.",
    attribution: "— Jamie Brown, parent",
  },
  {
    quote:
      "My daughter Emma is thriving and so happy at The Cottage Playhouse. She is only 2 and the transition couldn't have been smoother. The teachers provide such a warm nurturing environment.",
    attribution: "— Megan Taylor, parent",
  },
  {
    quote:
      "What I love most about The Cottage Playhouse is how sweet and serene the atmosphere is. The nurturing and loving environment along with the education and extra activities gave me peace of mind.",
    attribution: "— Dina Frandsen, parent",
  },
  {
    quote:
      "My son just graduated from The Cottage Playhouse and it was the best experience for him. He learned so many wonderful things every day which prepared him for kindergarten. We love the teachers.",
    attribution: "— Danielle Montague, parent",
  },
  {
    quote:
      "Dylan's Cottage Playhouse experience has been above and beyond what we expected. The teachers were absolutely perfect and created the best environment for learning and having fun!",
    attribution: "— Chris Montague, parent",
  },
  {
    quote:
      "This is the 2nd year my son has attended Cottage Playhouse and he loves it. The entire staff is nurturing and really get to know all of the children. He is thriving and learning so much here.",
    attribution: "— Julie Getze, parent",
  },
];

export default function Testimonials() {
  return (
    <section
      className="w-full py-16 px-4"
      style={{ backgroundColor: "var(--teal)" }}
    >
      <div className="mx-auto max-w-5xl">
        <h2
          className="text-3xl font-bold text-center mb-10 text-white"
          style={{ fontFamily: "var(--font-playfair-display), serif" }}
        >
          What Families Are Saying
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-8 bg-white"
            >
              <p
                className="mb-4"
                style={{
                  color: "var(--coral)",
                  fontFamily: "var(--font-playfair-display), serif",
                  fontSize: "6rem",
                  lineHeight: 0.5,
                }}
                aria-hidden="true"
              >
                &ldquo;
              </p>
              <p
                className="italic"
                style={{
                  color: "var(--ink)",
                  fontFamily: "var(--font-nunito-sans), sans-serif",
                  fontSize: "1.05rem",
                  lineHeight: 1.85,
                }}
              >
                {t.quote}
              </p>
              <p
                className="font-bold mt-4"
                style={{
                  color: "var(--teal-dark)",
                  fontFamily: "var(--font-nunito-sans), sans-serif",
                }}
              >
                {t.attribution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

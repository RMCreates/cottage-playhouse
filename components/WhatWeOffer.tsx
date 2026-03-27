const tiles = [
  {
    bg: "#C8EAEA",
    titleColor: "#3A9999",
    title: "Arts & Crafts",
    body: "Students begin their day creating and exploring different types of art. This gives the children an opportunity to express, invent, imagine, play, experiment, and develop all types of masterpieces.",
  },
  {
    bg: "#FAD5BC",
    titleColor: "#C4622D",
    title: "Classes",
    body: "We offer a variety of classes at no extra cost which include Spanish, science, kindermusik, creative movement, and dance.",
  },
  {
    bg: "#C8DFC0",
    titleColor: "#3A7A34",
    title: "Outdoor Space",
    body: "Our enclosed gated facility includes two outside play areas with a large multi function play structure, a playhouse filled with costumes, dolls and a kitchen for imaginative play, tricycles, ride-in cars, and a bubble machine.",
  },
  {
    bg: "#FFF6D6",
    titleColor: "#8A6A00",
    title: "Price Guarantee",
    body: "We guarantee your child's daily tuition rate for the duration of your child's enrollment at The Cottage Playhouse.",
  },
];

export default function WhatWeOffer() {
  return (
    <section
      className="w-full py-16 px-4"
      style={{ backgroundColor: "var(--soft-yellow)" }}
    >
      <div className="mx-auto max-w-5xl">
        <h2
          className="text-3xl font-bold text-center mb-10"
          style={{ color: "var(--ink)" }}
        >
          What We Offer
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tiles.map((tile) => (
            <div
              key={tile.title}
              className="rounded-2xl p-8 offer-tile"
              style={{
                backgroundColor: tile.bg,
                borderLeft: `4px solid ${tile.titleColor}`,
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
              }}
            >
              <h3
                className="font-bold mb-3"
                style={{
                  color: tile.titleColor,
                  fontSize: "1.2rem",
                  fontFamily: "var(--font-playfair-display), serif",
                }}
              >
                {tile.title}
              </h3>
              <p
                style={{
                  color: "var(--ink)",
                  fontFamily: "var(--font-nunito-sans), sans-serif",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                }}
              >
                {tile.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

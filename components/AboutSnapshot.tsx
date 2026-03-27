import Link from "next/link";

export default function AboutSnapshot() {
  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left: photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/DSC_5391.jpg"
          className="rounded-2xl w-full object-cover"
          style={{ aspectRatio: "4/3" }}
          alt="Children at The Cottage Playhouse"
        />

        {/* Right: text */}
        <div>
          <p
            className="uppercase font-semibold tracking-widest mb-3"
            style={{
              color: "var(--coral)",
              fontSize: "0.8rem",
              fontFamily: "var(--font-nunito-sans), sans-serif",
            }}
          >
            Our Philosophy
          </p>

          <h2
            className="text-3xl font-bold mb-4"
            style={{ color: "var(--ink)" }}
          >
            Nurturing Curiosity &amp; Enthusiasm
          </h2>

          <p
            className="mb-4 leading-relaxed"
            style={{
              color: "var(--ink)",
              fontFamily: "var(--font-nunito-sans), sans-serif",
              fontSize: "0.95rem",
              lineHeight: 1.8,
            }}
          >
            At the Cottage Playhouse, nurturing a child&apos;s natural curiosity
            and enthusiasm is emphasized through play-based education and peer
            socialization. Nestled in the hills between Montclair Elementary and
            the Oakland Public Library, the early age care center offers a safe
            and whimsical wooded environment rich in trees, flowers, and the
            occasional deer.
          </p>

          <p
            className="italic mb-5 text-sm"
            style={{
              color: "var(--teal-dark)",
              fontFamily: "var(--font-nunito-sans), sans-serif",
            }}
          >
            Judy Gray &amp; Michelle Sosa, Founders
          </p>

          <Link
            href="/about"
            className="font-semibold hover:opacity-80 transition-opacity"
            style={{
              color: "var(--coral)",
              fontFamily: "var(--font-nunito-sans), sans-serif",
            }}
          >
            Read our full story →
          </Link>
        </div>
      </div>
    </section>
  );
}

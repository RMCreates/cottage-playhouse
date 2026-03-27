import Link from "next/link";

export default function EnrollmentCTA() {
  return (
    <section
      className="w-full py-16 px-4 text-center"
      style={{ backgroundColor: "var(--coral)" }}
    >
      <div className="mx-auto max-w-3xl">
        <h2
          className="text-3xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-playfair-display), serif" }}
        >
          Ready to Find Your Child&apos;s New Favorite Place?
        </h2>
        <p
          className="text-white mb-8"
          style={{
            fontFamily: "var(--font-nunito-sans), sans-serif",
            fontSize: "1rem",
          }}
        >
          We&apos;d love to welcome your family. Space is limited — reach out
          today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/enrollment"
            className="rounded-full font-bold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--white)",
              color: "var(--coral)",
              padding: "0.75rem 1.5rem",
              fontFamily: "var(--font-nunito-sans), sans-serif",
              fontWeight: 700,
            }}
          >
            Schedule a Visit
          </Link>
          <a
            href="tel:5103397772"
            className="rounded-full font-bold transition-opacity hover:opacity-90"
            style={{
              border: "2px solid var(--white)",
              color: "var(--white)",
              padding: "0.75rem 1.5rem",
              fontFamily: "var(--font-nunito-sans), sans-serif",
              fontWeight: 700,
            }}
          >
            Call (510) 339-7772
          </a>
        </div>
        <p
          className="text-white"
          style={{
            fontFamily: "var(--font-nunito-sans), sans-serif",
            fontSize: "0.85rem",
            opacity: 0.85,
            marginTop: "1.5rem",
          }}
        >
          Licensed preschool • Family-owned since 1999 • Montclair, Oakland
        </p>
      </div>
    </section>
  );
}

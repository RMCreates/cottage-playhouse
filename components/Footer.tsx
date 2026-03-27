import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Enrollment", href: "/enrollment" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--teal-dark)" }}>
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Col 1: Logo + tagline */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Image
                src="/cottage-playhouse assets/logoCP.jpeg"
                alt="The Cottage Playhouse logo"
                width={48}
                height={48}
                className="rounded-full object-cover h-12 w-12"
              />
              <span
                className="text-white font-bold text-lg"
                style={{ fontFamily: "var(--font-playfair-display), serif" }}
              >
                The Cottage Playhouse
              </span>
            </div>
            <p
              className="text-white text-sm"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              A nurturing home away from home.
            </p>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <p
              className="text-white font-bold mb-3"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              Quick Links
            </p>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm footer-quick-link"
                    style={{
                      fontFamily: "var(--font-nunito-sans), sans-serif",
                      color: "rgba(255,255,255,0.85)",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact info */}
          <div className="flex flex-col gap-2">
            <p
              className="text-white font-bold mb-1"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              Contact
            </p>
            <p
              className="text-white text-sm"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              Montclair, Oakland CA
            </p>
            <a
              href="tel:5103397772"
              className="text-white text-sm hover:opacity-80 transition-opacity"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              (510) 339-7772
            </a>
            <p
              className="text-white text-sm"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              Mon–Fri 7:00am–3:00pm
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t text-center py-4 px-4"
        style={{ borderColor: "rgba(255,255,255,0.2)" }}
      >
        <p
          className="text-white text-sm"
          style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
        >
          © 2026 The Cottage Playhouse
        </p>
      </div>
    </footer>
  );
}

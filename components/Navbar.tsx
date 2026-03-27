"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Enrollment", href: "/enrollment" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{ backgroundColor: "var(--teal)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo + Site name */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/cottage-playhouse assets/logoCP.jpeg"
              alt="The Cottage Playhouse logo"
              width={56}
              height={56}
              className="rounded-full object-cover h-14 w-14"
            />
            <div className="leading-tight">
              <span
                className="block text-xs italic"
                style={{
                  color: "#5B4B8A",
                  fontFamily: "var(--font-playfair-display), serif",
                }}
              >
                The
              </span>
              <span
                className="block font-bold"
                style={{
                  color: "var(--white)",
                  fontFamily: "var(--font-playfair-display), serif",
                  fontSize: "1.4rem",
                  lineHeight: 1.1,
                }}
              >
                Cottage Playhouse
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-semibold text-sm nav-link"
                  style={{
                    fontFamily: "var(--font-nunito-sans), sans-serif",
                    color: "var(--white)",
                    transition: "color 0.2s ease",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: phone + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <span
              className="text-white text-sm font-semibold"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              (510) 339-7772
            </span>
            <Link
              href="/enrollment"
              className="rounded-full px-4 py-2 text-sm font-bold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--white)",
                color: "var(--teal)",
                fontFamily: "var(--font-nunito-sans), sans-serif",
              }}
            >
              Schedule a Visit
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-4 pb-4 pt-2"
          style={{ backgroundColor: "var(--teal-dark)" }}
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block text-white font-semibold text-base py-1"
                  style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <span
              className="text-white text-sm font-semibold"
              style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
            >
              (510) 339-7772
            </span>
            <Link
              href="/enrollment"
              className="rounded-full px-4 py-2 text-sm font-bold text-center transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--white)",
                color: "var(--teal)",
                fontFamily: "var(--font-nunito-sans), sans-serif",
              }}
              onClick={() => setMenuOpen(false)}
            >
              Schedule a Visit
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

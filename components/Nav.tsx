"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Hauptseite" },
  { href: "/services", label: "Services" },
  { href: "/jobs", label: "Jobs" },
  { href: "/jetzt-buchen", label: "Jetzt Buchen" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background,backdrop-filter,border-color,box-shadow] duration-700 ease-silk ${
        scrolled
          ? "backdrop-blur-xl bg-cream/85 border-b border-bordeaux/10 shadow-[0_1px_0_rgba(201,169,110,0.25)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className={`font-display tracking-tightest text-bordeaux-ink transition-[font-size,letter-spacing] duration-700 ease-silk ${
            scrolled ? "text-[17px]" : "text-[19px]"
          }`}
        >
          Petri‑Hof
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className="relative text-[13px] tracking-wide text-bordeaux-ink/75 hover:text-bordeaux transition-colors duration-500 ease-silk"
              >
                <span>{l.label}</span>
                <span
                  className={`pointer-events-none absolute left-0 right-0 -bottom-1 h-px origin-left bg-bordeaux transition-transform duration-500 ease-silk ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <button
          aria-label="Menü"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
        >
          <span className={`w-5 h-px bg-bordeaux-ink transition-transform duration-500 ease-silk ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`w-5 h-px bg-bordeaux-ink transition-transform duration-500 ease-silk ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden bg-cream/95 backdrop-blur-xl border-b border-bordeaux/10 transition-[max-height,opacity] duration-500 ease-silk ${
          open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base text-bordeaux-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

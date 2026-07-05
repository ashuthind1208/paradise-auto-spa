import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMenu, FiX } from "react-icons/fi";
import logoImage from "@/assets/photos/unnamed.webp";

const links = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-[var(--shadow-card)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-20 md:h-24 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white border border-border shadow-[var(--shadow-soft)] overflow-hidden group-hover:scale-110 transition-transform">
            <img src={logoImage} alt="Paradise Auto Spa logo" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-navy text-2xl md:text-3xl">Paradise</div>
            <div className="text-xs md:text-sm uppercase tracking-[0.2em] text-muted-foreground">Auto Spa</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-navy/80 hover:text-navy relative after:absolute after:bottom-[-6px] after:left-0 after:h-0.5 after:w-0 after:bg-aqua after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+15594675555"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:scale-105 transition-transform shadow-[var(--shadow-soft)]"
          >
            <FiPhone /> (559) 467-5555
          </a>
          <button
            className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-navy"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden glass border-t border-border"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-navy font-medium py-2"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+15594675555"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-navy text-white px-5 py-3 font-semibold"
            >
              <FiPhone /> Call Now
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}

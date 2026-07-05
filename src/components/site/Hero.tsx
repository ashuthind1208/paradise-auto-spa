import { motion } from "framer-motion";
import { FiPhone, FiArrowRight } from "react-icons/fi";
import heroImg from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Luxury vehicle being washed at Paradise Auto Spa"
          className="w-full h-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-white/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
      </div>

      {/* Floating bubbles */}
      {[...Array(8)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${(i * 13 + 8) % 90}%`,
            top: `${(i * 17 + 20) % 70}%`,
            width: `${20 + (i % 4) * 15}px`,
            height: `${20 + (i % 4) * 15}px`,
            background: "linear-gradient(135deg, oklch(0.9 0.08 200 / 0.6), oklch(0.95 0.05 180 / 0.3))",
            boxShadow: "inset -4px -4px 10px oklch(1 0 0 / 0.5), 0 6px 20px oklch(0.7 0.1 200 / 0.3)",
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, i % 2 ? 15 : -15, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{ duration: 5 + (i % 3), repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
        />
      ))}

      <div className="mx-auto max-w-7xl px-5 lg:px-8 relative">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-navy mb-6 border border-white/60"
          >
            <span className="w-2 h-2 rounded-full bg-mint" /> Now open in Tulare, CA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-navy leading-[1.02]"
          >
            Bringing the <span className="text-gradient">shine</span> back to every drive.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl"
          >
            Professional car wash & auto detailing in Tulare, California. Premium care,
            friendly service, and prices your driveway will love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="tel:+15594675555"
              className="group inline-flex items-center gap-3 rounded-full bg-navy text-white px-7 py-4 font-semibold shadow-[var(--shadow-glow)] hover:scale-105 transition-transform"
            >
              <FiPhone className="text-lg" /> Call Now
            </a>
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 rounded-full glass border border-white/70 text-navy px-7 py-4 font-semibold hover:bg-white transition-colors"
            >
              View Pricing
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <svg className="absolute bottom-0 inset-x-0 w-full text-background" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0,32 C240,80 480,80 720,48 C960,16 1200,16 1440,48 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}

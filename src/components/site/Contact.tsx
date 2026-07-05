import { motion } from "framer-motion";
import { FiPhone, FiMapPin, FiClock, FiNavigation } from "react-icons/fi";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-aqua font-semibold">Visit Us</span>
          <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-navy">Come say hi.</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Drop by any time — no appointment needed.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 rounded-3xl bg-navy text-white p-8 md:p-10 shadow-[var(--shadow-glow)]"
          >
            <h3 className="text-2xl font-bold">Paradise Auto Spa</h3>
            <p className="mt-2 text-white/70">Premium car wash in Tulare, California</p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-lg">
                  <FiMapPin />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/60">Address</div>
                  <div className="font-semibold mt-1">300 S J St, Tulare, CA</div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-lg">
                  <FiPhone />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/60">Phone</div>
                  <a href="tel:+15594675555" className="font-semibold mt-1 block hover:text-aqua transition-colors">
                    (559) 467-5555
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-lg">
                  <FiClock />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/60">Hours</div>
                  <div className="font-semibold mt-1">Mon–Sun · 8:00 AM – 6:00 PM</div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+15594675555"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-navy px-5 py-3 font-semibold hover:scale-105 transition-transform"
              >
                <FiPhone /> Call Now
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=300+S+J+St,+Tulare,+CA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 text-white px-5 py-3 font-semibold hover:bg-white/10 transition-colors"
              >
                <FiNavigation /> Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-3xl overflow-hidden shadow-[var(--shadow-card)] min-h-[400px] border border-border"
          >
            <iframe
              title="Paradise Auto Spa location map"
              src="https://www.google.com/maps?q=300+S+J+St,+Tulare,+CA&output=embed"
              className="w-full h-full min-h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

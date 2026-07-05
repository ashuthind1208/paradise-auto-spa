import { motion } from "framer-motion";
import { FiUser } from "react-icons/fi";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-aqua font-semibold">About Us</span>
          <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-navy leading-tight">
            A local car wash with a{" "}
            <span className="text-gradient">personal touch</span>.
          </h2>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
            Paradise Auto Spa was built on a simple idea: every driver in Tulare deserves a car wash
            that treats their vehicle — and their time — with respect. We combine modern, gentle
            equipment with a friendly local team who care about every detail.
          </p>
        </motion.div>

        {/* Owner card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-16 md:mt-20 grid md:grid-cols-5 gap-8 md:gap-10 items-center rounded-3xl bg-gradient-to-br from-secondary/60 to-background border border-border p-6 md:p-10 shadow-[var(--shadow-card)]"
        >
          <div className="md:col-span-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-aqua/40 to-primary/40 blur-2xl opacity-60" />
              <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-aqua/20 to-primary/20 border-4 border-white shadow-[var(--shadow-glow)] flex items-center justify-center overflow-hidden">
                {/* Replace this placeholder with <img src={ownerPhoto} /> once the photo is added */}
                <FiUser className="w-24 h-24 text-navy/40" />
              </div>
            </div>
          </div>

          <div className="md:col-span-3 text-center md:text-left">
            <span className="text-xs uppercase tracking-[0.3em] text-aqua font-semibold">
              Meet the Owner
            </span>
            <h3 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">
              Avtar Singh Chandi
            </h3>
            <p className="mt-2 text-sm md:text-base font-medium text-muted-foreground">
              Founder · Paradise Auto Spa
            </p>

            <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">
              Avtar's journey began halfway across the world. Born and raised in{" "}
              <span className="font-semibold text-navy">India</span>, he moved to{" "}
              <span className="font-semibold text-navy">Canada</span> chasing bigger opportunities,
              and eventually planted his roots here in the{" "}
              <span className="font-semibold text-navy">United States</span> — where he turned a
              lifelong dream into Paradise Auto Spa.
            </p>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              His philosophy is simple: treat every car like it's your own, and treat every customer
              like a neighbor. That immigrant grit, paired with old-fashioned hospitality, is what
              makes a wash here feel a little different — and a lot more personal.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="px-4 py-1.5 rounded-full bg-white border border-border text-sm font-semibold text-navy">
                🇮🇳 India
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white border border-border text-sm font-semibold text-navy">
                🇨🇦 Canada
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white border border-border text-sm font-semibold text-navy">
                🇺🇸 Tulare, CA
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

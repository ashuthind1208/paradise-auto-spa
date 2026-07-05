import { motion } from "framer-motion";
import { FiUsers, FiDollarSign, FiZap, FiSmile, FiAward, FiTool } from "react-icons/fi";
import detailImg from "@/assets/detailing.jpg";

const reasons = [
  { icon: FiUsers, title: "Experienced Staff", desc: "A team that truly knows cars, inside and out." },
  { icon: FiDollarSign, title: "Affordable Prices", desc: "Premium care that doesn't stretch your budget." },
  { icon: FiZap, title: "Fast Service", desc: "In and out quickly without cutting corners." },
  { icon: FiSmile, title: "Friendly Team", desc: "Local, warm, and always happy to help." },
  { icon: FiAward, title: "Spotless Finish", desc: "Every wash inspected before you drive away." },
  { icon: FiTool, title: "Modern Equipment", desc: "Professional equipment that's gentle on paint." },
];

export function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-glow)]">
            <img
              src={detailImg}
              alt="Professional car detailing at Paradise Auto Spa"
              loading="lazy"
              width={1280}
              height={1280}
              className="w-full h-[520px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 md:-right-10 glass rounded-2xl p-6 border border-white/70 shadow-[var(--shadow-soft)] max-w-[220px]">
            <div className="text-4xl font-extrabold text-navy">5★</div>
            <div className="text-xs text-muted-foreground mt-1">Loved by locals across Tulare county</div>
          </div>
        </motion.div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-aqua font-semibold">Why Paradise</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-navy leading-tight">
              A wash you'll actually look forward to.
            </h2>
          </motion.div>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-aqua/25 text-navy flex items-center justify-center text-lg">
                    <Icon />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy">{r.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

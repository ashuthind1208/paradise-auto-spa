import { motion } from "framer-motion";
import { GiCarWheel, GiWaterDrop, GiSparkles, GiVacuumCleaner } from "react-icons/gi";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  {
    icon: GiWaterDrop,
    title: "Express Wash",
    desc: "Fast, high-quality exterior cleaning in minutes. Perfect for a quick refresh on the go.",
    color: "from-sky to-aqua",
  },
  {
    icon: GiSparkles,
    title: "Hand Wash",
    desc: "Gentle hand wash with careful attention to every panel, curve and finish.",
    color: "from-mint to-aqua",
  },
  {
    icon: GiCarWheel,
    title: "Touchless Wash",
    desc: "Modern touchless equipment cleans your vehicle safely with zero brush contact.",
    color: "from-aqua to-sky",
  },
  {
    icon: GiVacuumCleaner,
    title: "Auto Detailing",
    desc: "Full interior & exterior detailing — vacuum, wax, tire shine and window cleaning.",
    color: "from-coral to-mint",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[var(--gradient-hero)] opacity-60" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-aqua font-semibold">Services</span>
          <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-navy leading-tight">
            Everything your car <span className="text-gradient">deserves</span>.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            From a quick express rinse to a full detail, every service is built around one goal:
            leaving your car looking better than the day you drove it home.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl bg-card p-8 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-shadow border border-white/70 overflow-hidden"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white text-2xl shadow-[var(--shadow-soft)] group-hover:scale-110 transition-transform`}>
                  <Icon />
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <FiArrowUpRight className="absolute top-6 right-6 text-navy/30 group-hover:text-navy group-hover:rotate-45 transition-all text-xl" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

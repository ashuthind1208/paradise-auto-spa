import { motion } from "framer-motion";
import { FaStar, FaGoogle, FaYelp } from "react-icons/fa";

const reviews = [
  {
    name: "Maria G.",
    rating: 5,
    text: "Best car wash in Tulare. Fast, friendly and my car looks brand new every time. The touchless option is my favorite.",
    source: "Google",
  },
  {
    name: "James R.",
    rating: 5,
    text: "Paradise Auto Spa did a full detail on my truck and I couldn't believe the results. Interior looked showroom-ready.",
    source: "Yelp",
  },
  {
    name: "Sofia L.",
    rating: 5,
    text: "Great prices for the quality. The staff is always kind and takes their time. Highly recommend!",
    source: "Google",
  },
  {
    name: "David M.",
    rating: 5,
    text: "Have been coming here for years. Consistent quality and honest pricing. Local gem.",
    source: "Google",
  },
  {
    name: "Ashley T.",
    rating: 5,
    text: "The premium wash is such a great deal. My car sparkles and the tire shine looks amazing.",
    source: "Yelp",
  },
  {
    name: "Carlos P.",
    rating: 5,
    text: "Quick express wash on my lunch break, back on the road in minutes. Perfect setup.",
    source: "Google",
  },
];

// Duplicate for infinite scroll effect
const marquee = [...reviews, ...reviews];

function ReviewCard({ r }: { r: (typeof reviews)[number] }) {
  const Icon = r.source === "Google" ? FaGoogle : FaYelp;
  return (
    <div className="w-[340px] md:w-[380px] flex-shrink-0 rounded-3xl bg-card p-7 border border-border shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-coral">
          {[...Array(r.rating)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>
        <Icon className={`text-xl ${r.source === "Google" ? "text-[#4285F4]" : "text-[#d32323]"}`} />
      </div>
      <p className="mt-5 text-foreground/85 leading-relaxed text-sm">"{r.text}"</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[var(--gradient-primary)] flex items-center justify-center text-white font-bold">
          {r.name[0]}
        </div>
        <div>
          <div className="font-semibold text-navy text-sm">{r.name}</div>
          <div className="text-xs text-muted-foreground">Verified on {r.source}</div>
        </div>
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-secondary/40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-aqua font-semibold">Reviews</span>
          <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-navy">Loved by our neighbors.</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Real feedback from real drivers across Tulare.
          </p>
        </motion.div>
      </div>

      <div className="mt-14 relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-secondary/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-secondary/80 to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {marquee.map((r, i) => (
            <ReviewCard key={i} r={r} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

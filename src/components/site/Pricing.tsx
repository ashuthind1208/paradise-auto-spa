import { motion, AnimatePresence } from "framer-motion";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiCloudRain,
  FiDisc,
  FiDroplet,
  FiShield,
  FiStar,
  FiTool,
  FiTruck,
  FiUsers,
  FiWind,
  FiZap,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { useState } from "react";

type PricingTier = {
  name: string;
  price: number;
  details: string[];
  highlight?: boolean;
  note?: string;
};

type ServiceCategory = {
  id: string;
  label: string;
  description: string;
};

type PricingTierCardProps = {
  t: PricingTier;
  i: number;
  label: string;
};

type ServiceSidebarProps = {
  categories: ServiceCategory[];
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
};

function getServiceIcon(detail: string): IconType {
  const normalized = detail.toLowerCase();

  if (normalized.includes("wash")) return FiDroplet;
  if (normalized.includes("foam")) return FiCloudRain;
  if (normalized.includes("rinse")) return FiWind;
  if (normalized.includes("protect") || normalized.includes("rain-x")) return FiShield;
  if (normalized.includes("wheel") || normalized.includes("tire")) return FiDisc;
  if (normalized.includes("under carriage")) return FiTruck;
  if (normalized.includes("dry")) return FiZap;
  if (normalized.includes("detail") || normalized.includes("premium")) return FiStar;
  if (normalized.includes("plan") || normalized.includes("monthly")) return FiCalendar;
  if (normalized.includes("per week") || normalized.includes("2x") || normalized.includes("1x")) return FiClock;
  if (normalized.includes("2 cars") || normalized.includes("cars")) return FiUsers;
  if (normalized.includes("prep") || normalized.includes("bugs")) return FiTool;

  return FiCheckCircle;
}

const serviceCategories = [
  { id: "express", label: "Express Wash", description: "Exterior wash packages" },
  { id: "touchless", label: "Touchless Wash", description: "Contact-free cleaning" },
  { id: "hand", label: "Hand Wash", description: "Premium hand detailing" },
  { id: "monthly-hand", label: "Monthly Hand Wash", description: "Recurring hand wash" },
  { id: "monthly-unlimited", label: "Monthly Unlimited", description: "Unlimited monthly plan" },
  { id: "his-her", label: "His/Her Monthly", description: "2 cars plan" },
  { id: "premium", label: "Premium Services", description: "Diamond & Signature" },
];

const tiers = [
  {
    name: "Silver",
    price: 9,
    details: ["Exterior Wash", "Clear Coat Protectant", "Spot Free Rinse"],
  },
  {
    name: "Gold",
    price: 13,
    details: [
      "Exterior Wash",
      "Triple Foam",
      "Clear Coat Protectant",
      "Wheel Cleaner",
      "Spot Free Rinse",
    ],
    highlight: true,
  },
  {
    name: "Platinum",
    price: 15,
    details: [
      "Exterior Wash",
      "Triple Foam",
      "Clear Coat Protectant",
      "Wheel Cleaner",
      "Spot Free Rinse",
      "Rain-X Complete Surface Protection",
      "Under Carriage Wash",
      "Tire Dressing",
    ],
  },
];

const touchlessTiers = [
  {
    name: "Gold",
    price: 10,
    details: ["No-Contact Wash", "Spot Free Rinse"],
  },
  {
    name: "Platinum",
    price: 12,
    details: ["No-Contact Wash", "Spot Free Rinse", "Enhanced Dry"],
    highlight: true,
  },
];

const handWashTiers = [
  {
    name: "Gold",
    price: 20,
    details: ["Hand Wash", "Towel Dry", "Exterior Detail"],
    note: "CAR • SUV/Pickup $25",
  },
  {
    name: "Platinum",
    price: 22,
    details: ["Hand Wash", "Towel Dry", "Exterior Detail", "Tire Dressing"],
    note: "CAR • SUV/Pickup $27",
    highlight: true,
  },
];

const monthlyHandTiers = [
  {
    name: "Gold",
    price: 80,
    details: ["Hand Wash", "2x per week", "Towel Dry"],
  },
  {
    name: "Platinum",
    price: 90,
    details: ["Hand Wash", "2x per week", "Towel Dry", "Tire Dressing"],
    highlight: true,
  },
];

const monthlyUnlimitedTiers = [
  {
    name: "Silver",
    price: 19.95,
    details: ["Unlimited Washes", "Express Wash", "Monthly Plan"],
  },
  {
    name: "Gold",
    price: 29.95,
    details: ["Unlimited Washes", "Express Wash", "Pressure Wash", "Prep Bugs"],
    highlight: true,
  },
  {
    name: "Platinum",
    price: 39.95,
    details: [
      "Unlimited Washes",
      "Express Wash",
      "Pressure Wash",
      "Prep Bugs",
      "Premium Finishes",
    ],
  },
];

const hisHerTiers = [
  {
    name: "Gold",
    price: 39.95,
    details: ["2 Cars", "1x per week each", "Express Wash"],
  },
  {
    name: "Platinum",
    price: 49.95,
    details: ["2 Cars", "1x per week each", "Express Wash", "Premium Finishes"],
    highlight: true,
  },
];

const additionalServices = [
  {
    category: "Express Wash - Inside & Outside",
    options: [
      { level: "Diamond", car: "$30", suvPickup: "$35" },
      { level: "Signature", car: "$40", suvPickup: "$45" },
    ],
  },
  {
    category: "Hand Wash - Inside & Outside",
    options: [
      { level: "Diamond", car: "$40", suvPickup: "$45" },
      { level: "Signature", car: "$50", suvPickup: "$55" },
    ],
  },
];

function PricingTierCard({ t, i, label }: PricingTierCardProps) {
  return (
    <motion.div
      key={t.name}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.1 }}
      whileHover={{ y: -10 }}
      className={`relative rounded-3xl p-6 md:p-8 transition-all ${
        t.highlight
          ? "bg-navy text-white shadow-[var(--shadow-glow)]"
          : "bg-card border border-border shadow-[var(--shadow-card)]"
      }`}
    >
      <h3 className={`text-lg font-bold uppercase tracking-wide ${t.highlight ? "text-white" : "text-navy"}`}>
        {t.name}
      </h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className={`text-5xl font-extrabold ${t.highlight ? "text-white" : "text-navy"}`}>
          ${t.price}
        </span>
        <span className={`text-sm ${t.highlight ? "text-white/60" : "text-muted-foreground"}`}>
          {label.includes("Monthly") ? "/month" : "/wash"}
        </span>
      </div>
      {t.note && (
        <div className={`text-xs mt-1 ${t.highlight ? "text-white/70" : "text-muted-foreground"}`}>
          {t.note}
        </div>
      )}

      <ul className="mt-6 space-y-2">
        {t.details.map((d) => {
          const ServiceIcon = getServiceIcon(d);

          return (
            <li key={d} className="flex items-start gap-2.5 text-xs">
              <ServiceIcon
                className={`mt-0.5 flex-shrink-0 text-[13px] ${
                  t.highlight ? "text-white/90" : "text-navy/80"
                }`}
              />
              <span className={t.highlight ? "text-white/90" : "text-foreground/80"}>{d}</span>
            </li>
          );
        })}
      </ul>

      <a
        href="tel:+15594675555"
        className={`mt-8 block text-center rounded-full py-2.5 text-sm font-semibold transition-transform hover:scale-[1.02] ${
          t.highlight
            ? "bg-white text-navy"
            : "bg-navy text-white"
        }`}
      >
        Choose {t.name}
      </a>
    </motion.div>
  );
}

function ServiceSidebar({ categories, activeCategory, onSelectCategory }: ServiceSidebarProps) {
  return (
    <div className="hidden md:block md:space-y-2">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelectCategory(cat.id)}
          className={`w-full text-left p-3 rounded-lg transition-all ${
            activeCategory === cat.id
              ? "bg-navy text-white shadow-[var(--shadow-card)]"
              : "bg-card text-navy hover:bg-card/80"
          }`}
        >
          <div className="font-semibold text-sm">{cat.label}</div>
          <div className={`text-xs mt-1 ${activeCategory === cat.id ? "text-white/70" : "text-muted-foreground"}`}>
            {cat.description}
          </div>
        </button>
      ))}
    </div>
  );
}

export function Pricing() {
  const [activeCategory, setActiveCategory] = useState("express");

  const renderContent = () => {
    switch (activeCategory) {
      case "express":
        return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tiers.map((t, i) => (
                <PricingTierCard key={t.name} t={t} i={i} label="Express Wash" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              <strong>Excessive Mud:</strong> $10 & up — Add Pressure Wash & Prep Bugs $5
            </p>
          </>
        );
      case "touchless":
        return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
              {touchlessTiers.map((t, i) => (
                <PricingTierCard key={t.name} t={t} i={i} label="Touchless Wash" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Add Pressure Wash & Prep Bugs $5
            </p>
          </>
        );
      case "hand":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
            {handWashTiers.map((t, i) => (
              <PricingTierCard key={t.name} t={t} i={i} label="Hand Wash" />
            ))}
          </div>
        );
      case "monthly-hand":
        return (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
              {monthlyHandTiers.map((t, i) => (
                <PricingTierCard key={t.name} t={t} i={i} label="Monthly Hand Wash" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Platinum with Tire Dressing: $100
            </p>
          </>
        );
      case "monthly-unlimited":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {monthlyUnlimitedTiers.map((t, i) => (
              <PricingTierCard key={t.name} t={t} i={i} label="Monthly Unlimited" />
            ))}
          </div>
        );
      case "his-her":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
            {hisHerTiers.map((t, i) => (
              <PricingTierCard key={t.name} t={t} i={i} label="Monthly His/Her" />
            ))}
          </div>
        );
      case "premium":
        return (
          <div className="grid gap-4">
            {additionalServices.map((service) => (
              <div key={service.category} className="bg-card rounded-lg p-4 border border-border/50">
                <h4 className="text-base font-semibold text-navy mb-3">{service.category}</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {service.options.map((opt) => (
                    <div key={opt.level} className="p-3 rounded bg-background border border-border/50">
                      <div className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">{opt.level}</div>
                      <div className="mt-1 text-xl font-bold text-navy">{opt.car}</div>
                      {opt.suvPickup && (
                        <div className="mt-1 text-xs text-muted-foreground">SUV/Pickup: {opt.suvPickup}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-aqua font-semibold">Pricing</span>
          <h2 className="mt-3 text-4xl md:text-6xl font-extrabold text-navy">Simple, honest pricing.</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            No hidden fees. No memberships required. Just great washes at fair prices.
          </p>
        </motion.div>

        <div className="mt-10 md:hidden">
          <label htmlFor="pricing-category" className="block text-sm font-semibold text-navy mb-2">
            Choose Service Category
          </label>
          <select
            id="pricing-category"
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-navy focus:outline-none focus:ring-2 focus:ring-aqua/40"
          >
            {serviceCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Left Sidebar + Right Content */}
        <div className="mt-16 grid md:grid-cols-4 lg:grid-cols-5 gap-6">
          {/* Left Sidebar */}
          <div className="md:col-span-1">
            <div className="md:sticky md:top-24">
              <ServiceSidebar
                categories={serviceCategories}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="md:col-span-3 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import heroBanner from "@/assets/hero-banner.jpg";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBanner} alt="Luxury living room with wooden furniture" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-cream/80 mb-4">
            Premium Furniture · Kannur, Kerala
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-cream leading-[1.1] mb-6">
            Crafting Comfort for Your Home
          </h1>
          <p className="font-body text-lg text-cream/80 leading-relaxed mb-10 max-w-lg">
            Handcrafted furniture made from the finest wood, designed to transform your living spaces into sanctuaries of elegance.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-semibold text-base hover:opacity-90 transition-opacity"
            >
              Explore Collection
            </a>
            <a
              href="#contact"
              className="border border-cream/30 text-cream px-8 py-4 rounded-lg font-body font-semibold text-base hover:bg-cream/10 transition-colors"
            >
              Visit Store
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

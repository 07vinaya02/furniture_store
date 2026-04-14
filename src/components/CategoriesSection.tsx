import { motion } from "framer-motion";
import categorySofas from "@/assets/category-sofas.jpg";
import categoryBeds from "@/assets/category-beds.jpg";
import categoryDining from "@/assets/category-dining.jpg";
import categoryOffice from "@/assets/category-office.jpg";

const categories = [
  { name: "Sofas", image: categorySofas },
  { name: "Beds", image: categoryBeds },
  { name: "Dining Tables", image: categoryDining },
  { name: "Office Furniture", image: categoryOffice },
];

export default function CategoriesSection() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">Browse by Category</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Our Collections</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/10 transition-colors duration-300" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground text-center">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

const products = [
  { name: "Milano L-Shape Sofa", price: "₹78,500", image: product1 },
  { name: "Teak King Bed Frame", price: "₹45,000", image: product2 },
  { name: "Walnut Round Dining Set", price: "₹52,000", image: product3 },
  { name: "Classic Teak Bookshelf", price: "₹18,500", image: product4 },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">Handpicked for You</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Featured Products</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-card-foreground mb-1">{product.name}</h3>
                <p className="font-body text-primary font-bold text-lg mb-4">{product.price}</p>
                <button className="w-full bg-secondary text-secondary-foreground py-2.5 rounded-lg font-body font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

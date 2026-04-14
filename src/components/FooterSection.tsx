export default function FooterSection() {
  return (
    <footer className="bg-foreground text-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">
              Woodcraft<span className="text-wood-light">.</span>
            </h3>
            <p className="font-body text-background/60 text-sm leading-relaxed">
              Crafting premium furniture in Kannur since 2005. Quality wood, timeless designs.
            </p>
          </div>

          <div>
            <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Products", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="font-body text-sm text-background/60 hover:text-background transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2 font-body text-sm text-background/60">
              <li>MG Road, Kannur, Kerala 670001</li>
              <li>+91 98765 43210</li>
              <li>info@woodcraft.in</li>
            </ul>
          </div>

          <div>
            <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">Business Hours</h4>
            <ul className="space-y-2 font-body text-sm text-background/60">
              <li>Mon – Sat: 9:00 AM – 7:00 PM</li>
              <li>Sunday: 10:00 AM – 5:00 PM</li>
            </ul>
            <div className="flex gap-3 mt-6">
              {["Facebook", "Instagram", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-background/20 hover:text-background transition-colors text-xs font-body font-semibold"
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center">
          <p className="font-body text-sm text-background/40">© 2025 Woodcraft Furniture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

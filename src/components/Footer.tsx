import { Link } from "react-router-dom";

const Footer = () => (
  <footer style={{ backgroundColor: "hsl(0 0% 5%)", color: "hsl(0 0% 70%)" }}>
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-heading text-2xl font-bold mb-4" style={{ color: "white" }}>
            LUXE<span className="text-primary">.</span>
          </h3>
          <p className="font-body text-sm leading-relaxed" style={{ color: "hsl(0 0% 55%)" }}>
            Curated premium lifestyle products for the modern individual.
          </p>
        </div>
        <div>
          <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: "hsl(0 0% 85%)" }}>Shop</h4>
          <div className="flex flex-col gap-2">
            <Link to="/products" className="text-sm transition-colors hover:opacity-100" style={{ color: "hsl(0 0% 55%)" }}>All Products</Link>
            <Link to="/products" className="text-sm transition-colors hover:opacity-100" style={{ color: "hsl(0 0% 55%)" }}>Electronics</Link>
            <Link to="/products" className="text-sm transition-colors hover:opacity-100" style={{ color: "hsl(0 0% 55%)" }}>Accessories</Link>
          </div>
        </div>
        <div>
          <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: "hsl(0 0% 85%)" }}>Company</h4>
          <div className="flex flex-col gap-2">
            <Link to="/about" className="text-sm transition-colors hover:opacity-100" style={{ color: "hsl(0 0% 55%)" }}>About Us</Link>
            <Link to="/contact" className="text-sm transition-colors hover:opacity-100" style={{ color: "hsl(0 0% 55%)" }}>Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: "hsl(0 0% 85%)" }}>Support</h4>
          <div className="flex flex-col gap-2">
            <span className="text-sm" style={{ color: "hsl(0 0% 55%)" }}>info@luxe-store.com</span>
            <span className="text-sm" style={{ color: "hsl(0 0% 55%)" }}>+1 (555) 123-4567</span>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 text-center" style={{ borderTop: "1px solid hsl(0 0% 15%)" }}>
        <p className="text-sm font-body" style={{ color: "hsl(0 0% 35%)" }}>© 2025 LUXE. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;

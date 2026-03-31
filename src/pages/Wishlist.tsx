import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <main className="container mx-auto px-4 py-20 text-center min-h-screen">
        <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="font-heading text-2xl font-bold mb-2">Your wishlist is empty</h1>
        <p className="text-muted-foreground font-body mb-6">Browse products and tap the heart to save your favorites.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-body font-semibold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10 md:py-16 min-h-screen">
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">My Wishlist</h1>
      <p className="text-muted-foreground font-body mb-8">{wishlist.length} item{wishlist.length > 1 ? "s" : ""} saved</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default Wishlist;

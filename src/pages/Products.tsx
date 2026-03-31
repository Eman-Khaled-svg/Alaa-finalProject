import { useState, useMemo } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
const maxPrice = Math.ceil(Math.max(...products.map((p) => p.price)));

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState([0, maxPrice]);

  const filtered = useMemo(() => {
    let result = activeCategory === "All"
      ? [...products]
      : products.filter((p) => p.category === activeCategory);

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }
    return result;
  }, [activeCategory, sortBy, priceRange]);

  return (
    <main className="container mx-auto px-4 py-10 md:py-16 min-h-screen">
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
        Our Products
      </h1>
      <p className="text-muted-foreground font-body mb-8">Browse our full collection</p>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort & Price Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start sm:items-center">
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Default</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="name-asc">Name: A - Z</SelectItem>
            <SelectItem value="name-desc">Name: Z - A</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-3 w-full sm:w-auto sm:min-w-[300px]">
          <span className="text-sm text-muted-foreground font-body whitespace-nowrap">
            ${priceRange[0]} — ${priceRange[1]}
          </span>
          <Slider
            min={0}
            max={maxPrice}
            step={5}
            value={priceRange}
            onValueChange={setPriceRange}
            className="flex-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-16 font-body">
          No products found.
        </p>
      )}
    </main>
  );
};

export default Products;

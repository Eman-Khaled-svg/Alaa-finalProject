import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 189.99,
    image: product1,
    category: "Electronics",
    description: "Experience crystal-clear audio with our premium wireless headphones. Featuring noise-cancellation technology, 30-hour battery life, and ultra-comfortable memory foam ear cushions. Perfect for music lovers and professionals alike.",
    featured: true,
  },
  {
    id: 2,
    name: "Classic Leather Watch",
    price: 249.99,
    image: product2,
    category: "Accessories",
    description: "A timeless leather watch crafted with precision. Features a genuine Italian leather strap, sapphire crystal glass, and Japanese quartz movement. Water-resistant up to 50 meters.",
    featured: true,
  },
  {
    id: 3,
    name: "Executive Desk Organizer",
    price: 79.99,
    image: product3,
    category: "Home & Office",
    description: "Keep your workspace pristine with this premium desk organizer. Made from high-quality walnut wood with dedicated compartments for all your essentials.",
    featured: true,
  },
  {
    id: 4,
    name: "Leather Messenger Bag",
    price: 299.99,
    image: product4,
    category: "Accessories",
    description: "Handcrafted from full-grain leather, this messenger bag combines style with functionality. Features multiple compartments, padded laptop sleeve, and adjustable shoulder strap.",
    featured: true,
  },
  {
    id: 5,
    name: "Artisan Ceramic Mug",
    price: 34.99,
    image: product5,
    category: "Home & Office",
    description: "Hand-thrown ceramic mug with a unique gradient glaze. Each piece is one-of-a-kind, microwave and dishwasher safe. Holds 12oz of your favorite beverage.",
    featured: false,
  },
  {
    id: 6,
    name: "Portable Bluetooth Speaker",
    price: 129.99,
    image: product6,
    category: "Electronics",
    description: "Compact yet powerful, this Bluetooth speaker delivers rich 360-degree sound. Waterproof design, 12-hour battery, and fabric-wrapped elegance for any setting.",
    featured: false,
  },
  {
    id: 7,
    name: "Premium Notebook Journal",
    price: 24.99,
    image: product7,
    category: "Stationery",
    description: "A beautifully bound notebook with 200 pages of premium ivory paper. Features a lay-flat binding, elastic closure, and ribbon bookmark. Perfect for journaling or sketching.",
    featured: false,
  },
  {
    id: 8,
    name: "Luxury Scented Candle",
    price: 44.99,
    image: product8,
    category: "Home & Office",
    description: "Hand-poured soy wax candle with notes of sandalwood, vanilla, and amber. Burns for 60+ hours. Comes in a reusable glass jar with a wooden lid.",
    featured: false,
  },
];

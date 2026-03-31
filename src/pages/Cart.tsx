import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="container mx-auto px-4 py-20 text-center min-h-screen">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="font-heading text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground font-body mb-6">Start shopping to add items to your cart.</p>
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
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 bg-card border rounded-lg p-4">
              <Link to={`/product/${product.id}`} className="w-24 h-24 rounded-md overflow-hidden bg-muted flex-shrink-0">
                <img src={product.image} alt={product.name} loading="lazy" width={96} height={96} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${product.id}`} className="font-heading font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
                  {product.name}
                </Link>
                <p className="text-primary font-body font-bold mt-1">${product.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border rounded-md">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="p-1.5 hover:bg-muted transition-colors">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 text-sm font-body font-semibold">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="p-1.5 hover:bg-muted transition-colors">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(product.id)} className="text-destructive hover:text-destructive/80 transition-colors p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="font-body font-bold text-foreground self-center">
                ${(product.price * quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-card border rounded-lg p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-heading text-xl font-bold text-foreground mb-4">Order Summary</h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-semibold">{totalPrice > 100 ? "Free" : "$9.99"}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-body">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-lg text-primary">
                ${(totalPrice > 100 ? totalPrice : totalPrice + 9.99).toFixed(2)}
              </span>
            </div>
          </div>
          <Link
            to="/checkout"
            className="block w-full text-center bg-primary text-primary-foreground py-3 rounded-lg font-body font-semibold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Cart;

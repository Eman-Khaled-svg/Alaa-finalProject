import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", zip: "", country: "",
  });

  const shipping = totalPrice > 100 ? 0 : 9.99;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <main className="container mx-auto px-4 py-20 text-center min-h-screen">
        <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
        <h1 className="font-heading text-3xl font-bold mb-3">Order Placed Successfully!</h1>
        <p className="text-muted-foreground font-body mb-8 max-w-md mx-auto">
          Thank you for your purchase. We'll send a confirmation to your email shortly.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-body font-semibold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10 md:py-16 min-h-screen">
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <div className="bg-card border rounded-lg p-6">
            <h2 className="font-heading text-xl font-bold mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "firstName", label: "First Name", type: "text" },
                { name: "lastName", label: "Last Name", type: "text" },
                { name: "email", label: "Email", type: "email" },
                { name: "phone", label: "Phone", type: "tel" },
              ].map(({ name, label, type }) => (
                <div key={name}>
                  <label className="block text-sm font-body font-medium text-foreground mb-1">{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={form[name as keyof typeof form]}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-2.5 font-body text-sm bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h2 className="font-heading text-xl font-bold mb-4">Shipping Address</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-1">Address</label>
                <input
                  type="text" name="address" value={form.address} onChange={handleChange} required
                  className="w-full border rounded-lg px-4 py-2.5 font-body text-sm bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: "city", label: "City" },
                  { name: "zip", label: "ZIP Code" },
                  { name: "country", label: "Country" },
                ].map(({ name, label }) => (
                  <div key={name}>
                    <label className="block text-sm font-body font-medium text-foreground mb-1">{label}</label>
                    <input
                      type="text" name={name} value={form[name as keyof typeof form]} onChange={handleChange} required
                      className="w-full border rounded-lg px-4 py-2.5 font-body text-sm bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-body font-semibold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            Place Order — ${(totalPrice + shipping).toFixed(2)}
          </button>
        </form>

        {/* Summary */}
        <div className="bg-card border rounded-lg p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-heading text-xl font-bold text-foreground mb-4">Your Order</h2>
          <div className="space-y-3 mb-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-sm font-body">
                <span className="text-muted-foreground">{product.name} × {quantity}</span>
                <span className="font-semibold">${(product.price * quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 space-y-2">
            <div className="flex justify-between text-sm font-body">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-body font-bold text-lg">
              <span>Total</span>
              <span className="text-primary">${(totalPrice + shipping).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;

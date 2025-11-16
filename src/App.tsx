import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Products, type Product } from "./components/Products";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CheckoutModal } from "./components/CheckoutModal";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // const handleAddToCart = (product: Product) => {
  //   setCartItems((prev) => {
  //     const existingItem = prev.find((item) => item.id === product.id);
  //     if (existingItem) {
  //       toast.success(`Increased quantity of ${product.name}`);
  //       return prev.map((item) =>
  //         item.id === product.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       );
  //     } else {
  //       toast.success(`${product.name} added to cart`);
  //       return [...prev, { ...product, quantity: 1 }];
  //     }
  //   });
  // };

  const handleCartClick = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setIsCheckoutOpen(true);
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="min-h-screen">
      <Header cartCount={totalItems} onCartClick={handleCartClick} />
      <Hero />
      <Features />
      <Products />
      <Services />
      <About />
      <Contact />
      <Footer />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />
      <Toaster position="top-right" />
    </div>
  );
}

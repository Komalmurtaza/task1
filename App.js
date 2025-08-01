import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import Products from "./components/product";
import Footer from "./components/footer";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Hero />
      <Products />
      <Footer />
    </CartProvider>
  );
}

export default App;

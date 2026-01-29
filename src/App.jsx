import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import ProductsHero from "./Components/ProductsHero";
import OrganicProducts from "./Components/OrganicProducts";
import CoffeeProducts from "./Components/CoffeeProducts";
import Promo2 from "./Components/Promo2";
import Footer from "./Components/Footer";
import ProductDetails from "./Components/ProductDetails";
import FloatingSocial from "./Components/FloatingSocial";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductsHero />
      <OrganicProducts />
      <CoffeeProducts />
      <Promo2 />
      <Footer />
        <FloatingSocial />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Product Details Page */}
        <Route path="/coffee-products" element={<CoffeeProducts />} />
        <Route path="/organic-products" element={<OrganicProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

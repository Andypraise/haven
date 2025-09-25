import React from "react";
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "./page/Home/Home";
import About from "./page/About/About";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Mission from "./page/Mission/Mission";
import Product from "./page/Product/Product";
import Contact from "./page/Contact/Contact";
import Footer from "./components/Footer/Footer";
import "flag-icons/css/flag-icons.min.css";

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Mission />
      <Product />
      <Contact />
      <Footer/>
      <ScrollToTop /> {/* 👈 added here */}
    </div>
  );
}

export default App;

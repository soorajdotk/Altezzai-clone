
import { Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Service";
import Works from "./pages/Works";
import Team from "./pages/Team";
import Cluesinsight from "./pages/Products/Cluesinsight";
import WhatsAppButton from "./components/Whatsapp/Whatsapp";
import Contact from "./pages/Contact";
import SmartSchool from "./pages/Products/SmartSchool";
import Shopunker from "./pages/Products/Shopunker";




function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/works" element={<Works />} />
        <Route path="/team" element={<Team />} />
        <Route path="/products/cluesinsight" element={<Cluesinsight />} />
        <Route path="/products/SmartSchool" element={<SmartSchool />} />
        <Route path="/products/Shopunker" element={<Shopunker />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <WhatsAppButton />

      <Footer />
    </>
  );
}

export default App;

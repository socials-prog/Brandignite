// src/App.jsx
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Healthcare from "./pages/Healthcare";
import IndustriesIT from "./pages/IndustriesIT"; // ✅ add this
import IndustriesManufacturing from "./pages/IndustriesManufacturing";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Core pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Industry pages */}
        <Route path="/industries/healthcare" element={<Healthcare />} />

        {/* Future expansion */}
{/* ✅ industries */}
      <Route path="/industries/it" element={<IndustriesIT />} />   
      <Route path="/industries/manufacturing" element={<IndustriesManufacturing />} />
     {/* <Route path="/industries/manufacturing" element={<Manufacturing />} /> */}
      </Routes>
    </>
  );
}

// src/App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Healthcare from "./pages/Healthcare";
import BrandIgnite from "./pages/Individualdoc";
import IndustriesManufacturing from "./pages/IndustriesManufacturing";

import Multispeciality from "./pages/Multispeciality";
import SuperSpeciality from "./pages/Superspeciality";


import Clinic from "./pages/Clinic";
import { initMetaPixel, trackPageView } from "./metaPixel";

function PixelTracker() {
  const location = useLocation();

  useEffect(() => {
    initMetaPixel();
  }, []);

  useEffect(() => {
    trackPageView();
  }, [location]);

  return null;
}

export default function App() {
  return (
    <>
      <PixelTracker />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/industries/healthcare" element={<Healthcare />} />
<Route
  path="/industries/healthcare/individual-doctor-brand"
  element={<BrandIgnite />}
/>        <Route
          path="/industries/manufacturing"
          element={<IndustriesManufacturing />}

        />
        <Route path="industries/healthcare/clinic" element={<Clinic />} />
        <Route path="industries/healthcare/Superspeciality" element={< SuperSpeciality/>} />
  <Route 
    path="/industries/healthcare/Multispeciality" 
    element={<Multispeciality />} 
  />      </Routes>
    </>
  );
}
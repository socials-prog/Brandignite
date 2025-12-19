// src/App.jsx
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Healthcare from "./pages/Healthcare";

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
        {/* <Route path="/industries/it" element={<IT />} /> */}
        {/* <Route path="/industries/manufacturing" element={<Manufacturing />} /> */}
      </Routes>
    </>
  );
}

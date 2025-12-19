import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

// temporary placeholders (so routes don’t break)
function Placeholder({ title }) {
  return (
    <div className="pt-32 px-6 font-mont text-2xl font-bold text-slate-800">
      {title} page coming soon
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Placeholder title="About Us" />} />
        <Route path="/solutions" element={<Placeholder title="Solutions" />} />
        <Route path="/contact" element={<Placeholder title="Contact" />} />
      </Routes>
    </div>
  );
}

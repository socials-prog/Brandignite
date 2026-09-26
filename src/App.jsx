// src/App.jsx
import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import FMCGPage from "./pages/FMCGPage";
import Navbar from "./components/Navbar";
import "./App.css";


import NewHome from "./pages/NewHome";


// Lazy loaded pages
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Healthcare = lazy(() => import("./pages/Healthcare"));
const BrandIgnite = lazy(() => import("./pages/Individualdoc"));
const IndustriesManufacturing = lazy(() =>
  import("./pages/IndustriesManufacturing")
);
const Multispeciality = lazy(() => import("./pages/Multispeciality"));
const SuperSpeciality = lazy(() => import("./pages/Superspeciality"));
const Clinic = lazy(() => import("./pages/Clinic"));

function PageLoader() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#080014",
      }}
    />
  );
}

function RouteTracker() {
  const location = useLocation();

  useEffect(() => {
    // Track route changes only after tracking scripts are loaded from index.html
    if (window.gtag) {
      window.gtag("config", "G-00RYVFGSNX", {
        page_path: location.pathname + location.search,
      });
    }

    if (window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [location]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteTracker />

      <Navbar />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/industries/healthcare" element={<Healthcare />} />

          <Route
            path="/industries/healthcare/individual-doctor-brand"
            element={<BrandIgnite />}
          />

          <Route
            path="/industries/manufacturing"
            element={<IndustriesManufacturing />}
          />

          <Route
            path="/industries/healthcare/clinic"
            element={<Clinic />}
          />

          <Route
            path="/industries/healthcare/superspeciality"
            element={<SuperSpeciality />}
          />
<Route path="/industries/fmcg" element={<FMCGPage />} />
          <Route
            path="/industries/healthcare/multispeciality"
            element={<Multispeciality />}
          />


          <Route path="/new-home" element={<NewHome />} />

          
        </Routes>



      </Suspense>
    </>
  );
}
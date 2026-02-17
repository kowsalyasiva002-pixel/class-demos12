import React from "react";
import { Routes, Route } from "react-router-dom";

import HeaderBanner from "./HeaderBanner";
import MainNavbar from "./MainNavbar";
import FlatPage from "./FlatsPage";


function HomeLayout() {
  return (
    <>
      <HeaderBanner />
      <MainNavbar />
     
     
    </>
  );
}

function App() {
  return (
    <Routes>

      {/* ===== HOME PAGE ===== */}
      <Route path="/" element={<HomeLayout />} />

      {/* ===== FLATS PAGE ===== */}
      <Route path="/buy/flats" element={<FlatPage />} />

      {/* ===== OTHER BUY ROUTES ===== */}
      <Route path="/buy/floor" element={<FlatPage />} />
      <Route path="/buy/independent-house" element={<FlatPage />} />

    </Routes>
  );
}

export default App;














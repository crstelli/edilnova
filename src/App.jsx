import { BrowserRouter, Routes, Route } from "react-router";

import { Home } from "./features/home/pages/Home";
import { ChiSiamo } from "./features/chi-siamo/pages/ChiSiamo";
import { Progetti } from "./features/progetti/pages/Progetti";
import { Contatti } from "./features/contatti/pages/Contatti";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/chi-siamo" element={<ChiSiamo />} />
        <Route path="/progetti" element={<Progetti />} />
        <Route path="/contatti" element={<Contatti />} />
      </Routes>
    </BrowserRouter>
  );
}

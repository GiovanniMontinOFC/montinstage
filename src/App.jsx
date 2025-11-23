import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Componente Inicial
import LandingPage from "./components/landingPage";

// Componentes - Páginas do site
import PagePrologo from "./components/pages/pgPrologo";
import PrimeiroAto from "./components/pages/primAto";
import SegundoAto from "./components/pages/secAto";
import PageEpilogo from "./components/pages/pgEpilogo";

// Componente principal do site
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/Prologo" element={<PagePrologo />} />
        <Route path="/PrimeiroAto" element={<PrimeiroAto />} />
        <Route path="/SegundoAto" element={<SegundoAto />} />
        <Route path="/Epilogo" element={<PageEpilogo />} />
      </Routes>
    </BrowserRouter>
  );
}

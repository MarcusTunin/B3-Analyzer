import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Fundos from "./pages/Fundos";
import Acoes from "./pages/Acoes";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fundos" element={<Fundos />} />
        <Route path="/acoes" element={<Acoes />} />
      </Routes>
    </BrowserRouter>
  );
}

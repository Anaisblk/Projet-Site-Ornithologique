import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Catalog from "./pages/Catalog";
import AddSpecies from "./pages/AddSpecies";
import AddTaxonomy from "./pages/AddTaxonomy";
import EspeceDetails from "./pages/EspeceDetails.jsx";
import EditSpecies from "./pages/EditSpecies.jsx";
import Footer from "./components/Footer";
import TableSpecies from "./pages/TableSpecies.jsx";
import DetectSpecies from "./pages/DetectSpecies";

export default function App() {
  return (
    <BrowserRouter>
      <div className="appShell">
        <Navbar />
        <main className="appMain">
          <Routes>
            <Route path="/" element={<Catalog />} />
            <Route path="/especes/add" element={<AddSpecies />} />
            <Route path="/taxonomies/add" element={<AddTaxonomy />} />
            <Route path="/especes/:id" element={<EspeceDetails />} />
            <Route path="/especes/:id/edit" element={<EditSpecies />} />
            <Route path="/table" element={<TableSpecies />} />
            <Route path="/detect" element={<DetectSpecies />} />
            {/* fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
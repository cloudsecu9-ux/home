import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import CompanyPage from "./pages/CompanyPage";
import ConsultingPage from "./pages/ConsultingPage";
import ExposureAssessmentPage from "./pages/ExposureAssessmentPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import PenetrationTestingPage from "./pages/PenetrationTestingPage";
import PrivacyPage from "./pages/PrivacyPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductsPage from "./pages/ProductsPage";
import SupportPage from "./pages/SupportPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route
          path="products/graf"
          element={<Navigate to="/products/aspm" replace />}
        />
        <Route path="products/:slug" element={<ProductDetailPage />} />
        <Route path="consulting" element={<ConsultingPage />} />
        <Route
          path="penetration-testing"
          element={<PenetrationTestingPage />}
        />
        <Route path="company" element={<CompanyPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route
          path="exposure-assessment"
          element={<ExposureAssessmentPage />}
        />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

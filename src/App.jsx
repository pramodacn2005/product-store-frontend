import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import Navbar from "./components/Navbar";
import CartPage from "./pages/CartPage";
import SubCategoryPage from "./pages/SubCategoryPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AllCategoriesPage from "./pages/AllCategoriesPage";
import "./App.css"
import LoginModal from "./components/LoginModal";
import ProfilePage from "./pages/ProfilePage";
import MaintenanceCard from "./components/MaintenanceCard";
import CategoryListing from "./components/CategoryListing/CategoryListing";

function App() {
  return (
    <Router>
      <MaintenanceCard />
      <Navbar />
      <LoginModal />
      <Routes>
        {/* Customer */}
        <Route path="/" element={<HomePage />} />

        <Route path="/profile" element={<ProfilePage />} />
        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Staff */}
        <Route path="/staff" element={<StaffDashboard />} />

        <Route path="/cart" element={<CartPage />} />

        <Route path="/categories" element={<AllCategoriesPage />} />

        {/* cn => category name/navigation , cid =>categoryId, scid => sub category id */}
        <Route
          path="/cn/:categorySlug/:subCategorySlug/cid/:categoryId/scid/:subCategoryId"
          element={<SubCategoryPage />}
        />
        <Route
          path="/pn/:slug/pvid/:productId"
          element={<ProductDetailPage />}
        />
        {/* FS-02 Example Usage */}
        <Route path="/fs02" element={
          <div style={{ padding: '20px' }}>
            <h2>Fs-02 Category Listing Demo</h2>
            <CategoryListing categories={[
              { id: 1, name: "Electronics", icon: "📱" },
              { id: 2, name: "Fashion", icon: "👕" },
              { id: 3, name: "Home", icon: "🏠" },
              { id: 4, name: "Beauty", icon: "💄" },
              { id: 5, name: "Sports", icon: "⚽" },
              { id: 6, name: "Toys", icon: "🧸" },
              { id: 7, name: "Automotive", icon: "🚗" },
              { id: 8, name: "Books", icon: "📚" }
            ]} />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;

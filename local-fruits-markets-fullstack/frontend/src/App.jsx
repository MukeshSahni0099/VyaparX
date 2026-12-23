import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import FruitListPage from "./pages/FruitListPage";
import FruitDetailsPage from "./pages/FruitDetailsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import ProfilePage from "./pages/ProfilePage";
import CustomerDashboardPage from "./pages/CustomerDashboardPage";
import OwnerDashboardPage from "./pages/OwnerDashboardPage";
import ShopManagementPage from "./pages/ShopManagementPage";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/products" element={<FruitListPage />} />
        <Route path="/products/:id" element={<FruitDetailsPage />} />
        <Route path="/fruits" element={<FruitListPage />} />
        <Route path="/fruits/:id" element={<FruitDetailsPage />} />
        <Route path="/customer/dashboard" element={<ProtectedRoute role="customer"><CustomerDashboardPage /></ProtectedRoute>} />
        <Route path="/owner/dashboard" element={<ProtectedRoute role="shop_owner"><OwnerDashboardPage /></ProtectedRoute>} />
        <Route path="/shop-management" element={<ProtectedRoute role="shop_owner"><ShopManagementPage /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute role="customer"><CartPage /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute role="customer"><CheckoutPage /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MainLayout>
  );
}

import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Home from "./client/Home";
import FaqSection from "./client/FAQ";
import About from "./client/About2";
import Footer from "./client/Footer";
import ContactUs from "./client/ContactUs";
import Navbar from "./client/Navbar";
import BottomTabBarWrapper from "./client/BottomTabBarWrapper";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import Login from "./client/Login";
import PageNotFound from "./PageNotFound";
import Collection from "./client/Collection";
import ProductDetail from "./client/ProductDetailsPage";
import OrderHistory from "./client/OrderHistory";
import AddToCart from "./client/AddToCart";
import Layout from "./dashboard/Layout";
import HomeDashboard from "./dashboard/HomeDashboard";
import HeroImageUpload from "./dashboard/HeroImageUpload";
import CategoryManager from "./dashboard/CategoryManager";
import InventoryManager from "./dashboard/InventoryManager";
import OrderManagement from "./dashboard/OrderManagement";
import PrivacyPolicy from "./client/PrivacyPolicy";
import TermsAndConditions from "./client/TermsAndConditions";
import ReturnRefundPolicy from "./client/ReturnRefundPolicy";
import PaymentCallbackMerged from "./client/PaymentCallbackMerged";
import OrderConfirmation from "./client/OrderConfirmation";
import SearchPage from "./client/SearchPage";
import BulkTShirtFormAntd from "./client/BulkTShirtForm";
import WhatsAppFloat from "./client/WhatsAppFloat";
import ShipmentFormWithTable from "./dashboard/ShipmentFormWithTable";
import ShippingPolicy from "./client/ShippingPolicy";
import UserManagement from './dashboard/UserManagement'
function App() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />
      {!isAdminPath && <Navbar />}

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collection />} />
        <Route path="/collections/:collections" element={<Collection />} />
        <Route path="/faq" element={<FaqSection />} />
        <Route path="/about" element={<About />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/return-refund-policy" element={<ReturnRefundPolicy />} />
        <Route path="/payment-callback" element={<PaymentCallbackMerged />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/bulk" element={<BulkTShirtFormAntd />} />
        <Route
          path="/collections/:collections/:id"
          element={<ProductDetail />}
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/order"
          element={
            <PrivateRoute>
              <OrderHistory />
            </PrivateRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <AddToCart />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <PrivateRoute
              allowedRoles={["admin", "super-admin", "employee", "D-partner"]}
            >
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<HomeDashboard />} />
          <Route path="hero" element={<HeroImageUpload />} />
          <Route path="category" element={<CategoryManager />} />
          <Route path="inventory" element={<InventoryManager />} />
          <Route path="order-management" element={<OrderManagement />} />
          {/* <Route path="order-management" element={<ShipmentFormWithTable />} /> */}
          <Route path="role" element={<UserManagement />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      {!isAdminPath && <Footer />}
      {!isAdminPath && <BottomTabBarWrapper />}
      <WhatsAppFloat />
    </>
  );
}

export default App;

import { useState, type ReactNode } from "react";
import { Routes, Route } from "react-router-dom";

// Context & Route Protection
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Sadeel's Pages (Storefront)
import Home from "./pages/Home.jsx";
import Shop from "./pages/shop.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";

// Besan's Pages (Auth & Cart/Checkout)
import Login from "./pages/Login.jsx";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

// Aleen's Components & Dashboard Pages
import Header from "./components/Header";
import AsaHeader from "./components/AsaHeader.js";
import SideBar from "./components/SideBar";
import AddProductPage from "./containers/Add_product_page";
import AdminDashboard from "./containers/Admin_dashboard";
import SellerDashboard from "./containers/Seller_dashboard";
import NotFound from "./containers/NotFound";

function DashboardLayout({ children }: { children: any }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-secondary text-darkText font-body">
      <AsaHeader
        onMenuClick={() => setIsSidebarOpen((prev) => !prev)}
        isMenuOpen={isSidebarOpen}
      />
      <SideBar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="w-full min-w-0 md:pl-64">{children}</div>
    </div>  
  );
}

function App() {
  return (
    <AuthProvider>
     
        <div className="min-h-screen bg-[#FBF8F2]">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Storefront & Checkout Routes */}
            <Route
              path="/shop"
              element={<Shop />}
            />
            <Route
              path="/product-details"
              element={<ProductDetails />}
            />
            <Route
              path="/product/:id"
              element={
                <ProtectedRoute>
                  <ProductDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />

            {/* Dashboard Routes */}
            <Route
              path="/add-product"
              element={
                <ProtectedRoute>
                <DashboardLayout>
                  <AddProductPage />
                </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute>
                <DashboardLayout>
                  <AdminDashboard />
                </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/overview"
              element={
                <ProtectedRoute>
                <DashboardLayout>
                  <SellerDashboard />
                </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Fallback Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

    </AuthProvider>
  );
}

export default App;
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./i18n";

const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const DashboardLayout = lazy(() => import("./pages/dashboard/DashboardLayout"));
const DashboardHome = lazy(() => import("./pages/dashboard/DashboardHome"));
const Products = lazy(() => import("./pages/dashboard/Products"));
const AddEditProduct = lazy(() => import("./pages/dashboard/AddEditProduct"));
const Brands = lazy(() => import("./pages/dashboard/Brands"));
const WhatsAppNumbers = lazy(() => import("./pages/dashboard/WhatsAppNumbers"));
const AdminUsers = lazy(() => import("./pages/dashboard/AdminUsers"));
const ChangePassword = lazy(() => import("./pages/dashboard/ChangePassword"));

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    // Hash anchors exist only on Home (/)
    if (location.pathname !== "/") return;

    const hash = location.hash?.replace("#", "");
    if (!hash) return;

    const target = document.getElementById(hash);
    if (!target) return;

    // Defer to allow layout/sections to render
    setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }, [location.pathname, location.hash]);

  return null;
}

function AppInner() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Layout>
            <ScrollToHash />
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:slug" element={<ProductDetail />} />

                <Route
                  path="/admin"
                  element={<Navigate to="/admin/login" replace />}
                />
                <Route path="/admin/login" element={<AdminLogin />} />

                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<DashboardHome />} />
                  <Route path="products" element={<Products />} />
                  <Route path="products/new" element={<AddEditProduct />} />
                  <Route
                    path="products/edit/:id"
                    element={<AddEditProduct />}
                  />
                  <Route path="brands" element={<Brands />} />
                  <Route path="whatsapp" element={<WhatsAppNumbers />} />
                  <Route
                    path="admins"
                    element={
                      <ProtectedRoute requireSuperAdmin>
                        <AdminUsers />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="change-password" element={<ChangePassword />} />
                </Route>
              </Routes>
            </Suspense>

            <Toaster
              position="top-center"
              toastOptions={{
                duration: 4000,
                style: {
                  background: "#333",
                  color: "#fff",
                },
                success: {
                  style: { background: "#10B981", color: "#fff" },
                },
                error: {
                  style: { background: "#EF4444", color: "#fff" },
                },
              }}
            />
          </Layout>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppInner />
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
}

export default App;

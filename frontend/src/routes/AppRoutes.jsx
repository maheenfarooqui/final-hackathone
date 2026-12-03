import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import DashboardLayout from "../components/layout/DashboardLayout";
import { PageLoader } from "../components/ui/Spinner";

// Har page alag chunk mein load hota hai (fast first load)
const LandingPage = lazy(() => import("../pages/landing/LandingPage"));
const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const SignupPage = lazy(() => import("../pages/auth/SignupPage"));
const GoogleSuccessPage = lazy(() => import("../pages/auth/GoogleSuccessPage"));
const OverviewPage = lazy(() => import("../pages/dashboard/OverviewPage"));
const ProductsPage = lazy(() => import("../pages/dashboard/ProductsPage"));
const CartPage = lazy(() => import("../pages/dashboard/CartPage"));
const OrdersPage = lazy(() => import("../pages/dashboard/OrdersPage"));
const MessagesPage = lazy(() => import("../pages/dashboard/MessagesPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        {/* Google login ke baad backend yahan bhejta hai */}
        <Route path="/auth/google/success" element={<GoogleSuccessPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<OverviewPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route element={<ProtectedRoute roles={["user"]} />}>
              <Route path="cart" element={<CartPage />} />
            </Route>
            <Route path="orders" element={<OrdersPage />} />
            <Route element={<ProtectedRoute roles={["admin"]} />}>
              <Route path="messages" element={<MessagesPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

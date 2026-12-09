import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { ToastContainer } from './components/common/ToastContainer';
import { PortalProvider } from './context/PortalContext';
import { AdminLayout } from './layouts/AdminLayout';
import { CustomerLayout } from './layouts/CustomerLayout';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminModerationPage } from './pages/admin/AdminModerationPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { CustomerDashboardPage } from './pages/customer/CustomerDashboardPage';
import { CustomerProductsPage } from './pages/customer/CustomerProductsPage';
import { CustomerProfilePage } from './pages/customer/CustomerProfilePage';
import { MyReviewsPage } from './pages/customer/MyReviewsPage';
import { ProductDetailsPage } from './pages/customer/ProductDetailsPage';
import { PublicReviewsPage } from './pages/customer/PublicReviewsPage';
import { SubmitReviewPage } from './pages/customer/SubmitReviewPage';
import { AdminLoginPage } from './pages/public/AdminLoginPage';
import { CustomerLoginPage } from './pages/public/CustomerLoginPage';
import { CustomerRegisterPage } from './pages/public/CustomerRegisterPage';
import { LandingPage } from './pages/public/LandingPage';

export default function App() {
  return (
    <PortalProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<CustomerLoginPage />} />
            <Route path="/register" element={<CustomerRegisterPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
          </Route>

          {/* Customer Portal Routes */}
          <Route element={<ProtectedRoute allowedRole="customer" />}>
            <Route path="/customer" element={<CustomerLayout />}>
              <Route index element={<Navigate to="/customer/dashboard" replace />} />
              <Route path="dashboard" element={<CustomerDashboardPage />} />
              <Route path="products" element={<CustomerProductsPage />} />
              <Route path="products/:productId" element={<ProductDetailsPage />} />
              <Route path="submit-review" element={<SubmitReviewPage />} />
              <Route path="my-reviews" element={<MyReviewsPage />} />
              <Route path="reviews" element={<PublicReviewsPage />} />
              <Route path="profile" element={<CustomerProfilePage />} />
            </Route>
          </Route>

          {/* Administrator Portal Routes */}
          <Route element={<ProtectedRoute allowedRole="admin" />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="reviews" element={<AdminReviewsPage />} />
              <Route path="moderation" element={<AdminModerationPage />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="customers" element={<AdminCustomersPage />} />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </PortalProvider>
  );
}

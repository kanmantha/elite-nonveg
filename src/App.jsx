import { useEffect } from 'react';
import { HashRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import CartDrawer from './components/layout/CartDrawer';
import AiAssistant from './components/layout/AiAssistant';
import QuickViewModal from './components/storefront/QuickViewModal';
import AdminLayout from './components/layout/AdminLayout';
import RiderLayout from './components/layout/RiderLayout';

import HomePage from './pages/storefront/HomePage';
import ShopPage from './pages/storefront/ShopPage';
import ProductDetailPage from './pages/storefront/ProductDetailPage';
import CartPage from './pages/storefront/CartPage';
import CheckoutPage from './pages/storefront/CheckoutPage';
import OrdersPage from './pages/storefront/OrdersPage';
import OrderDetailPage from './pages/storefront/OrderDetailPage';
import AccountPage from './pages/storefront/AccountPage';
import WishlistPage from './pages/storefront/WishlistPage';
import MembershipPage from './pages/storefront/MembershipPage';
import RiderJoinPage from './pages/storefront/RiderJoinPage';
import AboutPage from './pages/storefront/AboutPage';
import ComparePage from './pages/storefront/ComparePage';
import ContactPage from './pages/storefront/ContactPage';
import LostPasswordPage from './pages/storefront/LostPasswordPage';
import NotFoundPage from './pages/storefront/NotFoundPage';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminCustomersPage from './pages/admin/AdminCustomersPage';
import AdminReviewsPage from './pages/admin/AdminReviewsPage';
import AdminGrowthPage from './pages/admin/AdminGrowthPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminTeamPage from './pages/admin/AdminTeamPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminInventoryPage from './pages/admin/AdminInventoryPage';
import AdminRidersPage from './pages/admin/AdminRidersPage';
import AdminSupportPage from './pages/admin/AdminSupportPage';
import AdminBulkOrdersPage from './pages/admin/AdminBulkOrdersPage';
import AdminMembershipPage from './pages/admin/AdminMembershipPage';
import AdminQualityPage from './pages/admin/AdminQualityPage';
import AdminSecurityPage from './pages/admin/AdminSecurityPage';
import AdminForecastPage from './pages/admin/AdminForecastPage';
import AdminVendorsPage from './pages/admin/AdminVendorsPage';
import AdminPurchasesPage from './pages/admin/AdminPurchasesPage';
import AdminExpensesPage from './pages/admin/AdminExpensesPage';
import AdminInvoicesPage from './pages/admin/AdminInvoicesPage';
import AdminStockLedgerPage from './pages/admin/AdminStockLedgerPage';
import AdminGrnPage from './pages/admin/AdminGrnPage';
import AdminSupplierPaymentsPage from './pages/admin/AdminSupplierPaymentsPage';
import AdminPurchaseReturnsPage from './pages/admin/AdminPurchaseReturnsPage';
import AdminCreditNotesPage from './pages/admin/AdminCreditNotesPage';
import AdminRefundsPage from './pages/admin/AdminRefundsPage';
import AdminStockAdjustmentsPage from './pages/admin/AdminStockAdjustmentsPage';
import AdminAuditLogsPage from './pages/admin/AdminAuditLogsPage';

import RiderOrdersPage from './pages/rider/RiderOrdersPage';
import RiderPerformancePage from './pages/rider/RiderPerformancePage';
import RiderNavigationPage from './pages/rider/RiderNavigationPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function StorefrontLayout() {
  return (
    <div className="sf-app">
      <SiteHeader />
      <main className="sf-main">
        <Outlet />
      </main>
      <SiteFooter />
      <CartDrawer />
      <QuickViewModal />
      <AiAssistant />
      <button className="sf-scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top">
        <ArrowUp size={17} />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<StorefrontLayout />}>
          <Route index element={<HomePage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="product/:id" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="orders/:id" element={<OrderDetailPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="my-account" element={<AccountPage />} />
          <Route path="my-account/lost-password" element={<LostPasswordPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="compare" element={<ComparePage />} />
          <Route path="membership" element={<MembershipPage />} />
          <Route path="rider-join" element={<RiderJoinPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact-us" element={<ContactPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="customers" element={<AdminCustomersPage />} />
          <Route path="reviews" element={<AdminReviewsPage />} />
          <Route path="growth" element={<AdminGrowthPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="forecast" element={<AdminForecastPage />} />
          <Route path="inventory" element={<AdminInventoryPage />} />
          <Route path="stock-ledger" element={<AdminStockLedgerPage />} />
          <Route path="stock-adjustments" element={<AdminStockAdjustmentsPage />} />
          <Route path="vendors" element={<AdminVendorsPage />} />
          <Route path="purchases" element={<AdminPurchasesPage />} />
          <Route path="grn" element={<AdminGrnPage />} />
          <Route path="purchase-returns" element={<AdminPurchaseReturnsPage />} />
          <Route path="expenses" element={<AdminExpensesPage />} />
          <Route path="invoices" element={<AdminInvoicesPage />} />
          <Route path="credit-notes" element={<AdminCreditNotesPage />} />
          <Route path="refunds" element={<AdminRefundsPage />} />
          <Route path="supplier-payments" element={<AdminSupplierPaymentsPage />} />
          <Route path="riders" element={<AdminRidersPage />} />
          <Route path="support" element={<AdminSupportPage />} />
          <Route path="bulk-orders" element={<AdminBulkOrdersPage />} />
          <Route path="membership" element={<AdminMembershipPage />} />
          <Route path="quality" element={<AdminQualityPage />} />
          <Route path="security" element={<AdminSecurityPage />} />
          <Route path="audit-logs" element={<AdminAuditLogsPage />} />
          <Route path="team" element={<AdminTeamPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>

        <Route path="/rider" element={<RiderLayout />}>
          <Route index element={<RiderOrdersPage />} />
          <Route path="performance" element={<RiderPerformancePage />} />
          <Route path="navigation" element={<RiderNavigationPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { HomePage } from '@/pages/public/HomePage';
import { DEFAULT_LANGUAGE } from '@/lib/i18n';
import { routeLoaders } from '@/lib/routePrefetch';

// Lazy-loaded public pages (HomePage stays eager for instant First Contentful Paint)
const AboutPage = lazy(() => routeLoaders.about().then((m) => ({ default: m.AboutPage })));
const SafarisPage = lazy(() => routeLoaders.safaris().then((m) => ({ default: m.SafarisPage })));
const SafariDetailPage = lazy(() => routeLoaders.safariDetail().then((m) => ({ default: m.SafariDetailPage })));
const ZanzibarPage = lazy(() => routeLoaders.zanzibar().then((m) => ({ default: m.ZanzibarPage })));
const KilimanjaroPage = lazy(() => routeLoaders.kilimanjaro().then((m) => ({ default: m.KilimanjaroPage })));
const DestinationsPage = lazy(() => routeLoaders.destinations().then((m) => ({ default: m.DestinationsPage })));
const DestinationDetailPage = lazy(() =>
  routeLoaders.destinationDetail().then((m) => ({ default: m.DestinationDetailPage }))
);
const CulturalExperiencesPage = lazy(() =>
  routeLoaders.cultural().then((m) => ({ default: m.CulturalExperiencesPage }))
);
const TailorMadePage = lazy(() => routeLoaders.tailorMade().then((m) => ({ default: m.TailorMadePage })));
const GalleryPage = lazy(() => routeLoaders.gallery().then((m) => ({ default: m.GalleryPage })));
const JournalPage = lazy(() => routeLoaders.journal().then((m) => ({ default: m.JournalPage })));
const TravelInfoPage = lazy(() => routeLoaders.travelInfo().then((m) => ({ default: m.TravelInfoPage })));
const FaqPage = lazy(() => routeLoaders.faq().then((m) => ({ default: m.FaqPage })));
const ContactPage = lazy(() => routeLoaders.contact().then((m) => ({ default: m.ContactPage })));
const BookingPage = lazy(() => routeLoaders.booking().then((m) => ({ default: m.BookingPage })));
const PrivacyPolicyPage = lazy(() => routeLoaders.privacy().then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => routeLoaders.terms().then((m) => ({ default: m.TermsPage })));
const ProposalPublicPage = lazy(() => routeLoaders.proposal().then((m) => ({ default: m.ProposalPublicPage })));

// Lazy-loaded private staff portal (zero admin JS downloaded by public visitors)
const AdminLayout = lazy(() =>
  import('@/components/admin/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminOverviewPage = lazy(() =>
  import('@/pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage }))
);
const AdminReportsPage = lazy(() =>
  import('@/pages/admin/AdminReportsPage').then((m) => ({ default: m.AdminReportsPage }))
);
const AdminToursPage = lazy(() =>
  import('@/pages/admin/AdminToursPage').then((m) => ({ default: m.AdminToursPage }))
);
const AdminItineraryBuilderPage = lazy(() =>
  import('@/pages/admin/AdminItineraryBuilderPage').then((m) => ({
    default: m.AdminItineraryBuilderPage,
  }))
);
const AdminDestinationsPage = lazy(() =>
  import('@/pages/admin/AdminDestinationsPage').then((m) => ({ default: m.AdminDestinationsPage }))
);
const AdminBookingsPage = lazy(() =>
  import('@/pages/admin/AdminBookingsPage').then((m) => ({ default: m.AdminBookingsPage }))
);
const AdminInquiriesPage = lazy(() =>
  import('@/pages/admin/AdminInquiriesPage').then((m) => ({ default: m.AdminInquiriesPage }))
);
const AdminCustomersPage = lazy(() =>
  import('@/pages/admin/AdminCustomersPage').then((m) => ({ default: m.AdminCustomersPage }))
);
const AdminQuotationsPage = lazy(() =>
  import('@/pages/admin/AdminQuotationsPage').then((m) => ({ default: m.AdminQuotationsPage }))
);
const AdminPaymentsPage = lazy(() =>
  import('@/pages/admin/AdminPaymentsPage').then((m) => ({ default: m.AdminPaymentsPage }))
);
const AdminMediaPage = lazy(() =>
  import('@/pages/admin/AdminMediaPage').then((m) => ({ default: m.AdminMediaPage }))
);
const AdminTranslationsPage = lazy(() =>
  import('@/pages/admin/AdminTranslationsPage').then((m) => ({ default: m.AdminTranslationsPage }))
);
const AdminSettingsPage = lazy(() =>
  import('@/pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage }))
);
const AdminPagesManagerPage = lazy(() =>
  import('@/pages/admin/AdminPagesManagerPage').then((m) => ({ default: m.AdminPagesManagerPage }))
);
const AdminModulePage = lazy(() =>
  import('@/pages/admin/AdminModulesPage').then((m) => ({ default: m.AdminModulePage }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[55vh] flex items-center justify-center bg-ivory">
      <div className="h-7 w-7 rounded-full border-2 border-olive-700/20 border-t-olive-700 animate-spin" />
    </div>
  );
}

function withSuspense(node: ReactNode) {
  return <Suspense fallback={<RouteLoadingFallback />}>{node}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={`/${DEFAULT_LANGUAGE}`} replace />,
  },
  {
    path: '/proposal/:token',
    element: withSuspense(<ProposalPublicPage />),
  },
  {
    path: '/matata/login',
    element: withSuspense(<AdminLoginPage />),
  },
  {
    path: '/matata',
    element: withSuspense(<AdminLayout />),
    children: [
      { index: true, element: withSuspense(<AdminOverviewPage />) },
      { path: 'reports', element: withSuspense(<AdminReportsPage />) },
      { path: 'tours', element: withSuspense(<AdminToursPage />) },
      { path: 'itineraries', element: withSuspense(<AdminItineraryBuilderPage />) },
      { path: 'destinations', element: withSuspense(<AdminDestinationsPage />) },
      { path: 'activities', element: withSuspense(<AdminModulePage module="activities" />) },
      { path: 'accommodations', element: withSuspense(<AdminModulePage module="accommodations" />) },
      { path: 'bookings', element: withSuspense(<AdminBookingsPage />) },
      { path: 'inquiries', element: withSuspense(<AdminInquiriesPage />) },
      { path: 'customers', element: withSuspense(<AdminCustomersPage />) },
      { path: 'quotations', element: withSuspense(<AdminQuotationsPage />) },
      { path: 'payments', element: withSuspense(<AdminPaymentsPage />) },
      { path: 'media', element: withSuspense(<AdminMediaPage />) },
      { path: 'pages', element: withSuspense(<AdminPagesManagerPage />) },
      { path: 'blog', element: withSuspense(<AdminModulePage module="blog" />) },
      { path: 'testimonials', element: withSuspense(<AdminModulePage module="testimonials" />) },
      { path: 'faqs', element: withSuspense(<AdminModulePage module="faqs" />) },
      { path: 'translations', element: withSuspense(<AdminTranslationsPage />) },
      { path: 'staff', element: withSuspense(<AdminModulePage module="staff" />) },
      { path: 'notifications', element: withSuspense(<AdminModulePage module="notifications" />) },
      { path: 'settings', element: withSuspense(<AdminSettingsPage mode="general" />) },
      { path: 'seo', element: withSuspense(<AdminSettingsPage mode="seo" />) },
      { path: 'audit-logs', element: withSuspense(<AdminModulePage module="audit-logs" />) },
    ],
  },
  {
    path: '/:lang',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: withSuspense(<AboutPage />) },
      { path: 'safaris', element: withSuspense(<SafarisPage />) },
      { path: 'safaris/:slug', element: withSuspense(<SafariDetailPage />) },
      { path: 'zanzibar', element: withSuspense(<ZanzibarPage />) },
      { path: 'kilimanjaro', element: withSuspense(<KilimanjaroPage />) },
      { path: 'destinations', element: withSuspense(<DestinationsPage />) },
      { path: 'destinations/:slug', element: withSuspense(<DestinationDetailPage />) },
      { path: 'cultural-experiences', element: withSuspense(<CulturalExperiencesPage />) },
      { path: 'tailor-made', element: withSuspense(<TailorMadePage />) },
      { path: 'gallery', element: withSuspense(<GalleryPage />) },
      { path: 'journal', element: withSuspense(<JournalPage />) },
      { path: 'travel-info', element: withSuspense(<TravelInfoPage />) },
      { path: 'faq', element: withSuspense(<FaqPage />) },
      { path: 'contact', element: withSuspense(<ContactPage />) },
      { path: 'booking', element: withSuspense(<BookingPage />) },
      { path: 'privacy-policy', element: withSuspense(<PrivacyPolicyPage />) },
      { path: 'terms-and-conditions', element: withSuspense(<TermsPage />) },
    ],
  },
  {
    path: '*',
    element: <Navigate to={`/${DEFAULT_LANGUAGE}`} replace />,
  },
]);

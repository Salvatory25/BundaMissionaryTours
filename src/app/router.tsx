import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { HomePage } from '@/pages/public/HomePage';
import { AboutPage } from '@/pages/public/AboutPage';
import { SafarisPage } from '@/pages/public/SafarisPage';
import { SafariDetailPage } from '@/pages/public/SafariDetailPage';
import { ZanzibarPage } from '@/pages/public/ZanzibarPage';
import { KilimanjaroPage } from '@/pages/public/KilimanjaroPage';
import { DestinationsPage } from '@/pages/public/DestinationsPage';
import { DestinationDetailPage } from '@/pages/public/DestinationDetailPage';
import { CulturalExperiencesPage } from '@/pages/public/CulturalExperiencesPage';
import { TailorMadePage } from '@/pages/public/TailorMadePage';
import { GalleryPage } from '@/pages/public/GalleryPage';
import { JournalPage } from '@/pages/public/JournalPage';
import { TravelInfoPage } from '@/pages/public/TravelInfoPage';
import { FaqPage } from '@/pages/public/FaqPage';
import { ContactPage } from '@/pages/public/ContactPage';
import { BookingPage } from '@/pages/public/BookingPage';
import { PrivacyPolicyPage } from '@/pages/public/PrivacyPolicyPage';
import { TermsPage } from '@/pages/public/TermsPage';
import { ProposalPublicPage } from '@/pages/public/ProposalPublicPage';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { AdminOverviewPage } from '@/pages/admin/AdminOverviewPage';
import { AdminToursPage } from '@/pages/admin/AdminToursPage';
import { AdminItineraryBuilderPage } from '@/pages/admin/AdminItineraryBuilderPage';
import { AdminDestinationsPage } from '@/pages/admin/AdminDestinationsPage';
import { AdminBookingsPage } from '@/pages/admin/AdminBookingsPage';
import { AdminInquiriesPage } from '@/pages/admin/AdminInquiriesPage';
import { AdminCustomersPage } from '@/pages/admin/AdminCustomersPage';
import { AdminQuotationsPage } from '@/pages/admin/AdminQuotationsPage';
import { AdminPaymentsPage } from '@/pages/admin/AdminPaymentsPage';
import { AdminMediaPage } from '@/pages/admin/AdminMediaPage';
import { AdminTranslationsPage } from '@/pages/admin/AdminTranslationsPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';
import { AdminPagesManagerPage } from '@/pages/admin/AdminPagesManagerPage';
import { AdminReportsPage } from '@/pages/admin/AdminReportsPage';
import { AdminModulePage } from '@/pages/admin/AdminModulesPage';
import { DEFAULT_LANGUAGE } from '@/lib/i18n';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={`/${DEFAULT_LANGUAGE}`} replace />,
  },
  {
    path: '/proposal/:token',
    element: <ProposalPublicPage />,
  },
  {
    path: '/matata/login',
    element: <AdminLoginPage />,
  },
  {
    path: '/matata',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminOverviewPage /> },
      { path: 'reports', element: <AdminReportsPage /> },
      { path: 'tours', element: <AdminToursPage /> },
      { path: 'itineraries', element: <AdminItineraryBuilderPage /> },
      { path: 'destinations', element: <AdminDestinationsPage /> },
      { path: 'activities', element: <AdminModulePage module="activities" /> },
      { path: 'accommodations', element: <AdminModulePage module="accommodations" /> },
      { path: 'bookings', element: <AdminBookingsPage /> },
      { path: 'inquiries', element: <AdminInquiriesPage /> },
      { path: 'customers', element: <AdminCustomersPage /> },
      { path: 'quotations', element: <AdminQuotationsPage /> },
      { path: 'payments', element: <AdminPaymentsPage /> },
      { path: 'media', element: <AdminMediaPage /> },
      { path: 'pages', element: <AdminPagesManagerPage /> },
      { path: 'blog', element: <AdminModulePage module="blog" /> },
      { path: 'testimonials', element: <AdminModulePage module="testimonials" /> },
      { path: 'faqs', element: <AdminModulePage module="faqs" /> },
      { path: 'translations', element: <AdminTranslationsPage /> },
      { path: 'staff', element: <AdminModulePage module="staff" /> },
      { path: 'notifications', element: <AdminModulePage module="notifications" /> },
      { path: 'settings', element: <AdminSettingsPage mode="general" /> },
      { path: 'seo', element: <AdminSettingsPage mode="seo" /> },
      { path: 'audit-logs', element: <AdminModulePage module="audit-logs" /> },
    ],
  },
  {
    path: '/:lang',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'safaris', element: <SafarisPage /> },
      { path: 'safaris/:slug', element: <SafariDetailPage /> },
      { path: 'zanzibar', element: <ZanzibarPage /> },
      { path: 'kilimanjaro', element: <KilimanjaroPage /> },
      { path: 'destinations', element: <DestinationsPage /> },
      { path: 'destinations/:slug', element: <DestinationDetailPage /> },
      { path: 'cultural-experiences', element: <CulturalExperiencesPage /> },
      { path: 'tailor-made', element: <TailorMadePage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'journal', element: <JournalPage /> },
      { path: 'travel-info', element: <TravelInfoPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'booking', element: <BookingPage /> },
      { path: 'privacy-policy', element: <PrivacyPolicyPage /> },
      { path: 'terms-and-conditions', element: <TermsPage /> },
    ],
  },
  {
    path: '*',
    element: <Navigate to={`/${DEFAULT_LANGUAGE}`} replace />,
  },
]);

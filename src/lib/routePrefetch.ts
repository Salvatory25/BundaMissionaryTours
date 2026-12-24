// Route chunk loaders shared between React.lazy in router.tsx and hover/touch prefetching

export const routeLoaders = {
  about: () => import('@/pages/public/AboutPage'),
  safaris: () => import('@/pages/public/SafarisPage'),
  safariDetail: () => import('@/pages/public/SafariDetailPage'),
  zanzibar: () => import('@/pages/public/ZanzibarPage'),
  kilimanjaro: () => import('@/pages/public/KilimanjaroPage'),
  destinations: () => import('@/pages/public/DestinationsPage'),
  destinationDetail: () => import('@/pages/public/DestinationDetailPage'),
  cultural: () => import('@/pages/public/CulturalExperiencesPage'),
  tailorMade: () => import('@/pages/public/TailorMadePage'),
  gallery: () => import('@/pages/public/GalleryPage'),
  journal: () => import('@/pages/public/JournalPage'),
  travelInfo: () => import('@/pages/public/TravelInfoPage'),
  faq: () => import('@/pages/public/FaqPage'),
  contact: () => import('@/pages/public/ContactPage'),
  booking: () => import('@/pages/public/BookingPage'),
  privacy: () => import('@/pages/public/PrivacyPolicyPage'),
  terms: () => import('@/pages/public/TermsPage'),
  proposal: () => import('@/pages/public/ProposalPublicPage'),
} as const;

export type PublicRouteKey = keyof typeof routeLoaders;

const prefetched = new Set<string>();

export function prefetchRoute(key: PublicRouteKey) {
  if (prefetched.has(key)) return;
  prefetched.add(key);
  void routeLoaders[key]();
}

export function prefetchByPath(path: string) {
  const clean = path.replace(/^\/(en|fr|de)(?=\/|$)/, '') || '/';
  if (clean.startsWith('/safaris/')) return prefetchRoute('safariDetail');
  if (clean.startsWith('/safaris')) return prefetchRoute('safaris');
  if (clean.startsWith('/zanzibar')) return prefetchRoute('zanzibar');
  if (clean.startsWith('/kilimanjaro')) return prefetchRoute('kilimanjaro');
  if (clean.startsWith('/destinations/')) return prefetchRoute('destinationDetail');
  if (clean.startsWith('/destinations')) return prefetchRoute('destinations');
  if (clean.startsWith('/cultural-experiences')) return prefetchRoute('cultural');
  if (clean.startsWith('/tailor-made')) return prefetchRoute('tailorMade');
  if (clean.startsWith('/about')) return prefetchRoute('about');
  if (clean.startsWith('/contact')) return prefetchRoute('contact');
  if (clean.startsWith('/booking')) return prefetchRoute('booking');
  if (clean.startsWith('/gallery')) return prefetchRoute('gallery');
  if (clean.startsWith('/journal')) return prefetchRoute('journal');
  if (clean.startsWith('/travel-info')) return prefetchRoute('travelInfo');
  if (clean.startsWith('/faq')) return prefetchRoute('faq');
}

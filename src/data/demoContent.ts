import type { PricingBasis } from '@/lib/currency';

export interface DemoItineraryDay {
  dayNumber: number;
  title: string;
  destination: string;
  description: string;
  activities: string[];
  accommodation: string;
  meals: string;
  transport: string;
}

export interface DemoTour {
  id: string;
  slug: string;
  title: string;
  tierLabel: 'Luxury' | 'Mid-Range' | 'Boutique' | 'Expedition';
  categorySlug:
    | 'wildlife-safaris'
    | 'zanzibar-holidays'
    | 'mountain-trekking'
    | 'cultural-experiences'
    | 'safari-zanzibar'
    | 'honeymoon-packages'
    | 'tailor-made';
  categoryLabel: string;
  destination: string;
  destinations: string[];
  startingLocation: string;
  tourType: string;
  days: number;
  nights: number;
  minTravelers: number;
  maxTravelers: number;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  galleryImages: string[];
  /** Indicative starting-from rate (fully editable per tour in /admin/tours). */
  price: number | null;
  currency: 'USD' | 'EUR' | 'TZS';
  pricingBasis: PricingBasis;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: DemoItineraryDay[];
  featured: boolean;
  isDemo: true;
}

export interface DemoDestination {
  id: string;
  slug: string;
  name: string;
  region: string;
  summary: string;
  description: string;
  mainImage: string;
  galleryImages: string[];
  activities: string[];
  bestTimeToVisit: string;
  gettingThere: string;
  isDemo: true;
}

export interface DemoArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  body: string[];
  coverImage: string;
  isDemo: true;
}

export interface DemoFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
  isDemo: true;
}

export const DEMO_TOURS: DemoTour[] = [
  {
    id: 'demo-tour-1',
    slug: 'grand-serengeti-ngorongoro-zanzibar-signature',
    title: 'Grand Migration Safari & Zanzibar Sanctuary',
    tierLabel: 'Luxury',
    categorySlug: 'safari-zanzibar',
    categoryLabel: 'Bush & Beach',
    destination: 'Arusha · Tarangire · Ngorongoro Crater · Serengeti · Stone Town · Nungwi Coast',
    destinations: ['serengeti-national-park', 'ngorongoro-crater', 'zanzibar-archipelago'],
    startingLocation: 'Arusha / Kilimanjaro (JRO)',
    tourType: 'Private Luxury Journey',
    days: 10,
    nights: 9,
    minTravelers: 2,
    maxTravelers: 8,
    shortDescription:
      'Track seasonal herds across the Serengeti and Ngorongoro Crater before flying direct to Zanzibar for boutique coastal serenity.',
    fullDescription:
      'Our flagship ten-day Bush-to-Beach journey pairs Tanzania’s most celebrated northern wildlife reserves with effortless coastal restoration in Zanzibar. Every lodge, bush flight, and game drive is paced privately around your travel dates.',
    coverImage:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 5450,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Private game drives across Tarangire, Ngorongoro Crater, and the Serengeti',
      'Direct regional bush flight from Serengeti airstrip to Zanzibar',
      'Guided Stone Town Swahili heritage walk and spice plantation visit',
      'Three restorative nights along Zanzibar’s northern turquoise coast',
    ],
    included: [
      'Private 4x4 safari vehicle with experienced driver-guide',
      'National park conservation and crater service fees',
      'Regional flight from Serengeti to Zanzibar',
      'Handpicked luxury lodges, tented camps, and beachfront resort',
    ],
    excluded: [
      'International flights and Tanzania entry visa',
      'Comprehensive travel and medical insurance',
      'Optional excursions, personal items, and gratuities',
    ],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival in Northern Tanzania',
        destination: 'Arusha',
        description: 'Private airport meet-and-greet and transfer to your tranquil garden lodge.',
        activities: ['Airport welcome', 'Pre-safari briefing'],
        accommodation: 'Luxury Arusha Lodge',
        meals: 'Dinner',
        transport: 'Private Transfer',
      },
      {
        dayNumber: 2,
        title: 'Baobabs & Elephants of Tarangire',
        destination: 'Tarangire',
        description: 'Full game drive among ancient baobab silhouettes and riverine elephant herds.',
        activities: ['Afternoon game drive'],
        accommodation: 'Tarangire Tented Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Ngorongoro Crater Floor',
        destination: 'Ngorongoro Crater',
        description: 'Descend into the caldera for dense wildlife viewing across grasslands and soda lakes.',
        activities: ['Crater floor game drive', 'Picnic lunch'],
        accommodation: 'Ngorongoro Highlands Lodge',
        meals: 'Breakfast, Picnic Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Onto the Endless Serengeti Plains',
        destination: 'Serengeti',
        description: 'Enter the Serengeti with wildlife viewing en route to your luxury bush camp.',
        activities: ['En-route game drive'],
        accommodation: 'Luxury Serengeti Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 5,
        title: 'Full Day Tracking Serengeti Wildlife',
        destination: 'Serengeti',
        description: 'Sunrise and golden-hour game drives tailored to seasonal migration corridors.',
        activities: ['Morning & sunset game drives'],
        accommodation: 'Luxury Serengeti Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 6,
        title: 'Bush Flight Direct to Zanzibar',
        destination: 'Stone Town, Zanzibar',
        description: 'Fly straight from the savannah to Zanzibar and unwind in historic Stone Town.',
        activities: ['Regional bush flight', 'Evening waterfront walk'],
        accommodation: 'Boutique Stone Town Hotel',
        meals: 'Breakfast, Dinner',
        transport: 'Regional Flight & Private Transfer',
      },
      {
        dayNumber: 7,
        title: 'Stone Town Heritage & Spice Farms to the Coast',
        destination: 'Nungwi Coast',
        description: 'Morning guided heritage walk and aromatic spice tour before transferring north.',
        activities: ['Stone Town tour', 'Spice plantation visit'],
        accommodation: 'Luxury Zanzibar Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Private Vehicle',
      },
      {
        dayNumber: 8,
        title: 'Indian Ocean Leisure & Sunset Dhow',
        destination: 'Nungwi Coast',
        description: 'Relax on white-sand beaches with a late-afternoon wooden dhow sail.',
        activities: ['Beach leisure', 'Sunset dhow cruise'],
        accommodation: 'Luxury Zanzibar Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Traditional Dhow',
      },
      {
        dayNumber: 9,
        title: 'Reef Snorkeling & Coastal Serenity',
        destination: 'Zanzibar Coast',
        description: 'Optional coral reef snorkeling or unhurried spa and ocean time.',
        activities: ['Optional reef excursion'],
        accommodation: 'Luxury Zanzibar Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'At Leisure',
      },
      {
        dayNumber: 10,
        title: 'Departure from Zanzibar',
        destination: 'Zanzibar Airport (ZNZ)',
        description: 'Private transfer to Abeid Amani Karume International Airport.',
        activities: ['Departure transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: 'Private Transfer',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-2',
    slug: 'kilimanjaro-foothills-savannah-zanzibar-retreat',
    title: 'Kilimanjaro Foothills, Savannah & Spice Island',
    tierLabel: 'Mid-Range',
    categorySlug: 'safari-zanzibar',
    categoryLabel: 'Bush & Beach',
    destination: 'Moshi · Tarangire · Ngorongoro Crater · Serengeti · Zanzibar',
    destinations: ['ngorongoro-crater', 'serengeti-national-park', 'zanzibar-archipelago'],
    startingLocation: 'Kilimanjaro (JRO)',
    tourType: 'Private Customizable Journey',
    days: 9,
    nights: 8,
    minTravelers: 2,
    maxTravelers: 8,
    shortDescription:
      'Blend lush Kilimanjaro coffee foothills and classic northern parks with warm Indian Ocean days in Zanzibar.',
    fullDescription:
      'A well-balanced nine-day journey combining cultural foothill walks, three iconic wildlife reserves, and relaxing Zanzibar beach days in carefully chosen mid-range lodges and tented camps.',
    coverImage:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 3890,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Coffee farm and waterfall walk in the Kilimanjaro foothills',
      'Elephant herds in Tarangire and big cats in the Serengeti',
      'Full-day game drive inside Ngorongoro Crater',
      'Three nights on Zanzibar’s palm-fringed coast',
    ],
    included: [
      'Private 4x4 safari vehicle and driver-guide',
      'Park fees, foothill excursion, and regional flight to Zanzibar',
      'Comfortable handpicked lodges, tented camps, and beach hotel',
    ],
    excluded: ['International flights, visa, travel insurance, and gratuities'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival & Kilimanjaro Foothills',
        destination: 'Moshi',
        description: 'Arrive at Kilimanjaro Airport and settle in beneath Africa’s highest peak.',
        activities: ['Airport pickup', 'Evening briefing'],
        accommodation: 'Moshi Boutique Lodge',
        meals: 'Dinner',
        transport: 'Private Transfer',
      },
      {
        dayNumber: 2,
        title: 'Coffee Heritage & Tarangire',
        destination: 'Tarangire',
        description: 'Morning coffee roasting walk followed by afternoon wildlife viewing in Tarangire.',
        activities: ['Coffee farm visit', 'Afternoon game drive'],
        accommodation: 'Tarangire Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Ngorongoro Crater',
        destination: 'Ngorongoro Crater',
        description: 'Full day exploring the Ngorongoro caldera floor.',
        activities: ['Crater game drive'],
        accommodation: 'Karatu Highlands Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Serengeti National Park',
        destination: 'Serengeti',
        description: 'Drive onto the central Serengeti plains with game viewing en route.',
        activities: ['Afternoon game drive'],
        accommodation: 'Serengeti Tented Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 5,
        title: 'Full Day in the Serengeti',
        destination: 'Serengeti',
        description: 'Full day exploring wildlife-rich river valleys and rocky kopjes.',
        activities: ['Morning & afternoon game drives'],
        accommodation: 'Serengeti Tented Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 6,
        title: 'Fly to Zanzibar',
        destination: 'Zanzibar',
        description: 'Direct bush flight to Zanzibar and private transfer to your beach retreat.',
        activities: ['Regional flight', 'Coastal check-in'],
        accommodation: 'Zanzibar Beach Hotel',
        meals: 'Breakfast, Dinner',
        transport: 'Regional Flight & Transfer',
      },
      {
        dayNumber: 7,
        title: 'Stone Town & Spice Plantation',
        destination: 'Zanzibar',
        description: 'Guided discovery of Stone Town and rural spice farms.',
        activities: ['Heritage walk', 'Spice tour'],
        accommodation: 'Zanzibar Beach Hotel',
        meals: 'Breakfast, Dinner',
        transport: 'Private Vehicle',
      },
      {
        dayNumber: 8,
        title: 'Indian Ocean Leisure',
        destination: 'Zanzibar',
        description: 'Unhurried beach day with optional snorkeling or dhow sailing.',
        activities: ['Coastal leisure'],
        accommodation: 'Zanzibar Beach Hotel',
        meals: 'Breakfast, Dinner',
        transport: 'At Leisure',
      },
      {
        dayNumber: 9,
        title: 'Departure',
        destination: 'Zanzibar Airport (ZNZ)',
        description: 'Private transfer to Zanzibar Airport.',
        activities: ['Airport transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: 'Private Transfer',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-3',
    slug: 'honeymoon-savannah-and-indian-ocean-escape',
    title: 'Honeymoon: Golden Plains & Zanzibar Coast',
    tierLabel: 'Boutique',
    categorySlug: 'honeymoon-packages',
    categoryLabel: 'Honeymoon',
    destination: 'Tarangire · Ngorongoro Crater · Central Serengeti · Kendwa Beach',
    destinations: ['serengeti-national-park', 'ngorongoro-crater', 'zanzibar-archipelago'],
    startingLocation: 'Arusha',
    tourType: 'Private Romantic Journey',
    days: 8,
    nights: 7,
    minTravelers: 2,
    maxTravelers: 2,
    shortDescription:
      'Intimate candlelit bush camps in the Serengeti paired with sunset dhow sails and quiet beaches in Zanzibar.',
    fullDescription:
      'Designed exclusively for couples celebrating a honeymoon or anniversary, balancing exhilarating private game drives with secluded coastal elegance in Zanzibar.',
    coverImage:
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 4280,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Private 4x4 safari vehicle exclusively for the two of you',
      'Intimate tented camp stays under Serengeti stars',
      'Private sunset wooden dhow cruise off Zanzibar’s coast',
    ],
    included: [
      'Private safari vehicle, park fees, and domestic flight to Zanzibar',
      'Romantic boutique camps and beachfront suite',
      'Private sunset dhow experience',
    ],
    excluded: ['International airfare, visas, insurance, and personal extras'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Tarangire Wilderness',
        destination: 'Tarangire',
        description: 'Private game drive among baobab groves and sundowners overlooking the valley.',
        activities: ['Game drive', 'Sundowner'],
        accommodation: 'Boutique Tarangire Camp',
        meals: 'Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 2,
        title: 'Ngorongoro Crater Descent',
        destination: 'Ngorongoro Crater',
        description: 'Early descent into the volcanic crater for remarkable wildlife encounters.',
        activities: ['Crater game drive'],
        accommodation: 'Highlands Boutique Lodge',
        meals: 'Breakfast, Picnic Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Serengeti Savannah',
        destination: 'Central Serengeti',
        description: 'Journey onto the Serengeti plains to your intimate tented camp.',
        activities: ['Afternoon game drive'],
        accommodation: 'Romantic Serengeti Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Sunrise Over the Serengeti',
        destination: 'Central Serengeti',
        description: 'Optional hot-air balloon flight followed by relaxed afternoon wildlife tracking.',
        activities: ['Game drives', 'Optional balloon flight'],
        accommodation: 'Romantic Serengeti Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 5,
        title: 'Fly from Bush to Beach',
        destination: 'Kendwa Beach, Zanzibar',
        description: 'Direct flight to Zanzibar and transfer to your oceanfront retreat.',
        activities: ['Bush flight', 'Beach check-in'],
        accommodation: 'Boutique Zanzibar Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Regional Flight & Transfer',
      },
      {
        dayNumber: 6,
        title: 'Private Sunset Dhow & Ocean Time',
        destination: 'Zanzibar Coast',
        description: 'Slow morning by the sea followed by a private sunset dhow sail.',
        activities: ['Beach leisure', 'Private sunset dhow'],
        accommodation: 'Boutique Zanzibar Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Traditional Dhow',
      },
      {
        dayNumber: 7,
        title: 'Stone Town & Spice Discovery',
        destination: 'Zanzibar',
        description: 'Optional guided stroll through Stone Town’s historic lanes and spice markets.',
        activities: ['Optional Stone Town visit'],
        accommodation: 'Boutique Zanzibar Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Private Vehicle',
      },
      {
        dayNumber: 8,
        title: 'Farewell Zanzibar',
        destination: 'Zanzibar Airport (ZNZ)',
        description: 'Private transfer to Zanzibar Airport.',
        activities: ['Departure transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: 'Private Transfer',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-4',
    slug: 'northern-circuit-classic-wildlife-safari',
    title: 'Northern Circuit Classic Wildlife Safari',
    tierLabel: 'Mid-Range',
    categorySlug: 'wildlife-safaris',
    categoryLabel: 'Wildlife Safari',
    destination: 'Arusha · Tarangire · Lake Manyara · Ngorongoro Crater · Serengeti',
    destinations: ['ngorongoro-crater', 'serengeti-national-park'],
    startingLocation: 'Arusha',
    tourType: 'Private Wildlife Safari',
    days: 7,
    nights: 6,
    minTravelers: 2,
    maxTravelers: 6,
    shortDescription:
      'Seven dedicated days exploring Tanzania’s northern parks — baobabs, flamingo lakes, big cats, and the Ngorongoro Crater.',
    fullDescription:
      'Built for wildlife lovers and photographers who want maximum time inside Tanzania’s four signature northern parks without rushing.',
    coverImage:
      'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 3350,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Four distinct ecosystems across Tarangire, Manyara, Ngorongoro, and Serengeti',
      'Two full nights deep inside Serengeti National Park',
      'Private 4x4 safari vehicle with pop-up photographic roof',
    ],
    included: ['Private 4x4 vehicle, guide, park fees, full-board lodges and camps'],
    excluded: ['International flights, visa, travel insurance, and gratuities'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Tarangire National Park',
        destination: 'Tarangire',
        description: 'Game viewing among baobab landscapes and elephant herds.',
        activities: ['Afternoon game drive'],
        accommodation: 'Tarangire Lodge',
        meals: 'Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 2,
        title: 'Lake Manyara National Park',
        destination: 'Lake Manyara',
        description: 'Explore groundwater forests, hippo pools, and lakeside birdlife.',
        activities: ['Manyara game drive'],
        accommodation: 'Karatu Highlands Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Into the Serengeti',
        destination: 'Serengeti',
        description: 'Cross the Ngorongoro Highlands onto the vast Serengeti plains.',
        activities: ['En-route game drive'],
        accommodation: 'Serengeti Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Full Day Serengeti',
        destination: 'Serengeti',
        description: 'Morning and late-afternoon wildlife tracking across prime big-cat territory.',
        activities: ['Full-day game drives'],
        accommodation: 'Serengeti Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 5,
        title: 'Serengeti to Ngorongoro Rim',
        destination: 'Ngorongoro',
        description: 'Morning Serengeti drive before ascending to the Ngorongoro Highlands.',
        activities: ['Morning game drive', 'Scenic transfer'],
        accommodation: 'Ngorongoro Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 6,
        title: 'Ngorongoro Crater Floor',
        destination: 'Ngorongoro Crater',
        description: 'Full-day caldera safari seeking black rhino, lions, and flamingos.',
        activities: ['Crater game drive'],
        accommodation: 'Karatu Lodge',
        meals: 'Breakfast, Picnic Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 7,
        title: 'Return to Arusha',
        destination: 'Arusha',
        description: 'Transfer back to Arusha or Kilimanjaro Airport (or connect onward to Zanzibar).',
        activities: ['Return transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: '4x4 Safari Vehicle',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-5',
    slug: 'zanzibar-island-spice-and-coast',
    title: 'Zanzibar Spice Heritage & Turquoise Shores',
    tierLabel: 'Boutique',
    categorySlug: 'zanzibar-holidays',
    categoryLabel: 'The Island',
    destination: 'Stone Town · Spice Plantations · Jozani Forest · Nungwi Beach',
    destinations: ['zanzibar-archipelago'],
    startingLocation: 'Zanzibar (ZNZ)',
    tourType: 'Island Holiday & Cultural Excursions',
    days: 6,
    nights: 5,
    minTravelers: 1,
    maxTravelers: 10,
    shortDescription:
      'Immerse yourself in Stone Town’s Swahili heritage, aromatic spice farms, Jozani Forest, and serene Indian Ocean beaches.',
    fullDescription:
      'Crafted by our team in Arusha with trusted Zanzibar local partners, this six-day island journey balances authentic cultural encounters with sun-drenched coastal relaxation.',
    coverImage:
      'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 1850,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Guided walking tour through UNESCO-listed Stone Town',
      'Sensory spice plantation tour and Jozani Forest red colobus walk',
      'Traditional sunset dhow sail and coral reef snorkeling',
    ],
    included: ['Zanzibar airport transfers, private guided excursions, boutique accommodation'],
    excluded: ['Flights to Zanzibar, travel insurance, optional water sports'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Welcome to Zanzibar & Stone Town',
        destination: 'Stone Town',
        description: 'Meet our local Zanzibar team at the airport and check into your heritage hotel.',
        activities: ['Airport welcome', 'Waterfront sunset stroll'],
        accommodation: 'Stone Town Heritage Hotel',
        meals: 'Dinner',
        transport: 'Private Transfer',
      },
      {
        dayNumber: 2,
        title: 'Stone Town & Spice Plantation',
        destination: 'Spice Region',
        description: 'Discover Swahili doors, historic markets, and fragrant spice estates.',
        activities: ['Stone Town tour', 'Spice tour'],
        accommodation: 'Zanzibar Coastal Boutique Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Private Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Jozani Forest & Coastal Relaxation',
        destination: 'Jozani & Coast',
        description: 'Morning walk among red colobus monkeys and mangroves, afternoon by the sea.',
        activities: ['Jozani Forest visit'],
        accommodation: 'Zanzibar Coastal Boutique Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Private Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Coral Reef & Sandbank Excursion',
        destination: 'Indian Ocean',
        description: 'Boat excursion for reef snorkeling and a fresh coastal seafood lunch.',
        activities: ['Boat trip', 'Snorkeling'],
        accommodation: 'Zanzibar Coastal Boutique Resort',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'Traditional Boat',
      },
      {
        dayNumber: 5,
        title: 'Beach Leisure & Sunset Dhow',
        destination: 'Nungwi Beach',
        description: 'Relax on white sand before sailing out on a wooden dhow at dusk.',
        activities: ['Beach leisure', 'Sunset dhow cruise'],
        accommodation: 'Zanzibar Coastal Boutique Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Dhow Sailboat',
      },
      {
        dayNumber: 6,
        title: 'Departure',
        destination: 'Zanzibar Airport (ZNZ)',
        description: 'Private transfer to Zanzibar Airport.',
        activities: ['Departure transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: 'Private Transfer',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-6',
    slug: 'kilimanjaro-lemosho-scenic-ascent',
    title: 'Mount Kilimanjaro — Lemosho Scenic Ascent',
    tierLabel: 'Expedition',
    categorySlug: 'mountain-trekking',
    categoryLabel: 'The Mountain',
    destination: 'Lemosho Gate · Shira Plateau · Barranco Wall · Uhuru Peak',
    destinations: ['mount-kilimanjaro'],
    startingLocation: 'Moshi / Kilimanjaro (JRO)',
    tourType: 'Guided Mountain Expedition',
    days: 8,
    nights: 7,
    minTravelers: 1,
    maxTravelers: 8,
    shortDescription:
      'Eight-day western ascent across rainforest, Shira Plateau, and alpine desert with gradual acclimatization to Uhuru Peak.',
    fullDescription:
      'The Lemosho Route is widely loved for its sweeping wilderness views and gentle acclimatization profile, maximizing comfort and summit readiness.',
    coverImage:
      'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 2950,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Gradual 8-day acclimatization profile across five climate zones',
      'Remote western rainforest approach and Shira Plateau crossing',
      'Experienced mountain guides, porters, and full-board camp meals',
    ],
    included: ['Kilimanjaro park, camping & rescue fees, guides, porters, tents, mountain meals'],
    excluded: ['International flights, high-altitude insurance, personal gear, crew gratuities'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Lemosho Gate to Mti Mkubwa',
        destination: 'Rainforest Zone',
        description: 'Trek beneath ancient montane canopy to Big Tree Camp.',
        activities: ['3–4 hrs trek'],
        accommodation: 'Mountain Camp',
        meals: 'Lunch, Dinner',
        transport: '4x4 Transfer & Trekking',
      },
      {
        dayNumber: 2,
        title: 'Mti Mkubwa to Shira 1',
        destination: 'Shira Plateau',
        description: 'Climb out of rainforest into open heather and moorland.',
        activities: ['5–6 hrs trek'],
        accommodation: 'Mountain Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'On Foot',
      },
      {
        dayNumber: 3,
        title: 'Shira 1 to Shira 2',
        destination: 'Shira Plateau',
        description: 'Gentle acclimatization hike across the high plateau.',
        activities: ['3–4 hrs trek'],
        accommodation: 'Mountain Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'On Foot',
      },
      {
        dayNumber: 4,
        title: 'Lava Tower to Barranco Camp',
        destination: 'Barranco Valley',
        description: 'Climb high past Lava Tower and descend to sleep low at Barranco.',
        activities: ['6–7 hrs trek'],
        accommodation: 'Barranco Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'On Foot',
      },
      {
        dayNumber: 5,
        title: 'Barranco Wall to Karanga',
        destination: 'Karanga Valley',
        description: 'Ascend the Barranco Wall with panoramic views toward Kibo.',
        activities: ['4–5 hrs trek'],
        accommodation: 'Karanga Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'On Foot',
      },
      {
        dayNumber: 6,
        title: 'Karanga to Barafu Base Camp',
        destination: 'Barafu Camp',
        description: 'Reach alpine desert base camp and rest ahead of summit night.',
        activities: ['3–4 hrs trek'],
        accommodation: 'Barafu Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'On Foot',
      },
      {
        dayNumber: 7,
        title: 'Uhuru Peak Summit & Mweka Camp',
        destination: 'Uhuru Peak (5,895 m)',
        description: 'Midnight summit push to Africa’s roof, then descend to Mweka Camp.',
        activities: ['Summit ascent & descent'],
        accommodation: 'Mweka Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'On Foot',
      },
      {
        dayNumber: 8,
        title: 'Mweka Gate & Hotel Transfer',
        destination: 'Moshi',
        description: 'Final rainforest descent and private transfer to Moshi.',
        activities: ['3–4 hrs descent'],
        accommodation: 'Departure / Optional Hotel',
        meals: 'Breakfast, Lunch',
        transport: 'On Foot & Private Transfer',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-7',
    slug: 'family-safari-crater-and-zanzibar-shores',
    title: 'Family Safari: Elephants, Crater & Zanzibar Shores',
    tierLabel: 'Mid-Range',
    categorySlug: 'safari-zanzibar',
    categoryLabel: 'Family Safari',
    destination: 'Tarangire · Lake Manyara · Ngorongoro Crater · Zanzibar Coast',
    destinations: ['ngorongoro-crater', 'zanzibar-archipelago'],
    startingLocation: 'Arusha',
    tourType: 'Private Family Journey',
    days: 9,
    nights: 8,
    minTravelers: 3,
    maxTravelers: 8,
    shortDescription:
      'Unhurried driving days, family-friendly safari lodges, and calm Zanzibar swimming beaches crafted for all generations.',
    fullDescription:
      'Thoughtfully paced for families traveling with children or grandparents — shorter game-drive hops, welcoming lodges with pools, and gentle Indian Ocean beach days.',
    coverImage:
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 3640,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Kid-friendly elephant and giraffe tracking in Tarangire & Manyara',
      'Full-day Ngorongoro Crater wildlife picnic',
      'Four relaxing beach nights in Zanzibar with calm swimming lagoons',
    ],
    included: ['Private 4x4 family vehicle, park fees, domestic flight to Zanzibar, family suites'],
    excluded: ['International flights, visas, travel insurance, optional water sports'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrival in Arusha',
        destination: 'Arusha',
        description: 'Warm welcome and transfer to a peaceful family lodge with gardens.',
        activities: ['Airport welcome'],
        accommodation: 'Family Garden Lodge',
        meals: 'Dinner',
        transport: 'Private Transfer',
      },
      {
        dayNumber: 2,
        title: 'Elephants of Tarangire',
        destination: 'Tarangire',
        description: 'Gentle afternoon safari spotting elephants beneath giant baobabs.',
        activities: ['Family game drive'],
        accommodation: 'Tarangire Family Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Lake Manyara Wildlife & Treetops',
        destination: 'Lake Manyara',
        description: 'Spot baboons, hippos, and tree-climbing lions along the Rift Valley.',
        activities: ['Manyara game drive'],
        accommodation: 'Karatu Highlands Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Ngorongoro Crater Safari',
        destination: 'Ngorongoro Crater',
        description: 'Descend into the crater for an unforgettable full-day family wildlife adventure.',
        activities: ['Crater game drive', 'Picnic lunch'],
        accommodation: 'Karatu Highlands Lodge',
        meals: 'Breakfast, Picnic Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 5,
        title: 'Fly to Zanzibar Coast',
        destination: 'Zanzibar',
        description: 'Short flight to Zanzibar and transfer to your beachfront family resort.',
        activities: ['Flight to Zanzibar', 'Beach check-in'],
        accommodation: 'Zanzibar Family Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Regional Flight & Transfer',
      },
      {
        dayNumber: 6,
        title: 'Jozani Forest Monkeys & Spice Farm',
        destination: 'Zanzibar',
        description: 'Fun interactive morning meeting red colobus monkeys and tasting tropical fruits.',
        activities: ['Jozani Forest', 'Spice farm'],
        accommodation: 'Zanzibar Family Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'Private Vehicle',
      },
      {
        dayNumber: 7,
        title: 'Ocean Snorkeling & Sandbank Picnic',
        destination: 'Zanzibar Coast',
        description: 'Calm lagoon boat excursion suitable for swimmers of all ages.',
        activities: ['Boat excursion', 'Snorkeling'],
        accommodation: 'Zanzibar Family Beach Resort',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'Boat',
      },
      {
        dayNumber: 8,
        title: 'Beach Leisure Day',
        destination: 'Zanzibar Coast',
        description: 'Relax by the pool or ocean before your farewell coastal dinner.',
        activities: ['Beach leisure'],
        accommodation: 'Zanzibar Family Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'At Leisure',
      },
      {
        dayNumber: 9,
        title: 'Departure',
        destination: 'Zanzibar Airport (ZNZ)',
        description: 'Private airport transfer for your flight home.',
        activities: ['Departure transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: 'Private Transfer',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-8',
    slug: 'fly-in-serengeti-ngorongoro-zanzibar-express',
    title: 'Zanzibar Fly-In: Serengeti & Ngorongoro Express',
    tierLabel: 'Luxury',
    categorySlug: 'safari-zanzibar',
    categoryLabel: 'Fly-In Safari',
    destination: 'Zanzibar · Serengeti Fly-In · Ngorongoro Crater · Arusha',
    destinations: ['zanzibar-archipelago', 'serengeti-national-park', 'ngorongoro-crater'],
    startingLocation: 'Zanzibar (ZNZ)',
    tourType: 'Private Fly-In Safari',
    days: 5,
    nights: 4,
    minTravelers: 2,
    maxTravelers: 6,
    shortDescription:
      'Already staying in Zanzibar? Fly directly into the heart of the Serengeti for five seamless days of big-five wildlife.',
    fullDescription:
      'Ideal for Zanzibar holidaymakers who want to add Tanzania’s premier mainland wildlife parks without long overland drives — departing directly from Zanzibar Airport.',
    coverImage:
      'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 2680,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Direct morning bush flight from Zanzibar straight into Seronera Airstrip',
      'Two nights inside Serengeti National Park with private game drives',
      'Full-day descent into Ngorongoro Crater before returning to Zanzibar or Arusha',
    ],
    included: ['Direct Zanzibar–Serengeti bush flight, private 4x4 safari, park fees, full-board camps'],
    excluded: ['International flights, visa, travel insurance, gratuities'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Fly Direct from Zanzibar to Serengeti',
        destination: 'Serengeti',
        description: 'Morning flight from Zanzibar landing right on the savannah for afternoon game drives.',
        activities: ['Bush flight', 'Afternoon safari'],
        accommodation: 'Serengeti Tented Camp',
        meals: 'Lunch, Dinner',
        transport: 'Regional Flight & 4x4',
      },
      {
        dayNumber: 2,
        title: 'Full Day Serengeti Big-Cat Tracking',
        destination: 'Serengeti',
        description: 'Sunrise and sunset game drives across central Serengeti plains.',
        activities: ['Full-day game drives'],
        accommodation: 'Serengeti Tented Camp',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Serengeti to Ngorongoro Highlands',
        destination: 'Ngorongoro',
        description: 'Morning wildlife viewing en route to the lush crater rim.',
        activities: ['En-route safari'],
        accommodation: 'Ngorongoro Rim Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Ngorongoro Crater Floor',
        destination: 'Ngorongoro Crater',
        description: 'Descend into the caldera for dense wildlife sightings.',
        activities: ['Crater floor game drive'],
        accommodation: 'Karatu Boutique Lodge',
        meals: 'Breakfast, Picnic Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 5,
        title: 'Return Flight to Zanzibar or Arusha',
        destination: 'Arusha / Zanzibar',
        description: 'Transfer to Arusha Airport for your return flight to Zanzibar or international connection.',
        activities: ['Return transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: 'Private Transfer & Flight',
      },
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-tour-9',
    slug: 'cultural-savannah-and-swahili-coast-immersion',
    title: 'Cultural Tanzania, Wildlife & Swahili Coast',
    tierLabel: 'Mid-Range',
    categorySlug: 'cultural-experiences',
    categoryLabel: 'Cultural & Safari',
    destination: 'Mto wa Mbu · Ngorongoro Highlands · Lake Eyasi · Stone Town · Zanzibar',
    destinations: ['ngorongoro-crater', 'zanzibar-archipelago'],
    startingLocation: 'Arusha',
    tourType: 'Cultural & Wildlife Journey',
    days: 8,
    nights: 7,
    minTravelers: 2,
    maxTravelers: 8,
    shortDescription:
      'Pair respectful mainland cultural visits and Ngorongoro wildlife with Zanzibar’s centuries-old Swahili traditions.',
    fullDescription:
      'Crafted for curious travelers who want to connect with Tanzania’s people, heritage, and culinary traditions alongside classic wildlife viewing.',
    coverImage:
      'https://images.unsplash.com/photo-1526319238109-524eecb9b913?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1526319238109-524eecb9b913?auto=format&fit=crop&w=1400&q=80',
    ],
    price: 3420,
    currency: 'USD',
    pricingBasis: 'starting_from',
    highlights: [
      'Guided village market and banana-plantation walk in Mto wa Mbu',
      'Ngorongoro Crater game drive and highlands cultural encounters',
      'Stone Town architecture walk, spice cooking class, and coastal stays',
    ],
    included: ['Private 4x4 safari, cultural guides, park fees, flight to Zanzibar, boutique stays'],
    excluded: ['International flights, visa, travel insurance, gratuities'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arusha to Mto wa Mbu Village',
        destination: 'Mto wa Mbu',
        description: 'Explore local crafts, banana farms, and enjoy a freshly prepared Swahili lunch.',
        activities: ['Village walk', 'Local lunch'],
        accommodation: 'Highlands Lodge',
        meals: 'Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 2,
        title: 'Lake Eyasi Cultural Morning',
        destination: 'Lake Eyasi',
        description: 'Respectful, locally guided cultural visit in the Rift Valley.',
        activities: ['Guided cultural encounter'],
        accommodation: 'Karatu Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 3,
        title: 'Ngorongoro Crater Wildlife',
        destination: 'Ngorongoro Crater',
        description: 'Full day exploring the extraordinary wildlife of Ngorongoro Crater.',
        activities: ['Crater game drive'],
        accommodation: 'Karatu Lodge',
        meals: 'Breakfast, Picnic Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 4,
        title: 'Tarangire National Park',
        destination: 'Tarangire',
        description: 'Full day among Tarangire’s baobabs and elephant families.',
        activities: ['Game drive'],
        accommodation: 'Tarangire Lodge',
        meals: 'Breakfast, Lunch, Dinner',
        transport: '4x4 Safari Vehicle',
      },
      {
        dayNumber: 5,
        title: 'Fly to Zanzibar & Stone Town',
        destination: 'Stone Town',
        description: 'Fly to Zanzibar and settle into the historic heart of Stone Town.',
        activities: ['Flight to Zanzibar', 'Evening spice market'],
        accommodation: 'Stone Town Heritage Hotel',
        meals: 'Breakfast, Dinner',
        transport: 'Regional Flight & Transfer',
      },
      {
        dayNumber: 6,
        title: 'Stone Town Heritage & Swahili Cooking',
        destination: 'Zanzibar',
        description: 'Morning architectural walk followed by an aromatic spice farm and cooking session.',
        activities: ['Heritage walk', 'Spice cooking class'],
        accommodation: 'Zanzibar Beach Resort',
        meals: 'Breakfast, Lunch, Dinner',
        transport: 'Private Vehicle',
      },
      {
        dayNumber: 7,
        title: 'Indian Ocean Coastal Day',
        destination: 'Zanzibar Coast',
        description: 'Unwind along the beach with an optional traditional dhow sail.',
        activities: ['Beach leisure'],
        accommodation: 'Zanzibar Beach Resort',
        meals: 'Breakfast, Dinner',
        transport: 'At Leisure',
      },
      {
        dayNumber: 8,
        title: 'Departure',
        destination: 'Zanzibar Airport (ZNZ)',
        description: 'Private transfer to Zanzibar Airport.',
        activities: ['Airport transfer'],
        accommodation: 'Departure',
        meals: 'Breakfast',
        transport: 'Private Transfer',
      },
    ],
    featured: true,
    isDemo: true,
  },
];

export const DEMO_DESTINATIONS: DemoDestination[] = [
  {
    id: 'demo-dest-1',
    slug: 'zanzibar-archipelago',
    name: 'Zanzibar',
    region: 'Indian Ocean Archipelago',
    summary:
      'Historic Stone Town alleys, fragrant spice farms, and luminous Indian Ocean beaches — the ideal coastal pairing with a mainland safari.',
    description:
      'Zanzibar blends centuries of Swahili, Omani, Indian, and East African heritage with coral-fringed beaches and tranquil turquoise lagoons. Whether as a standalone island escape or the restful finale after a mainland safari, Zanzibar offers deep cultural texture and coastal serenity.',
    mainImage:
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
    ],
    activities: [
      'Stone Town UNESCO Heritage Walks',
      'Spice Plantation Tours',
      'Jozani Forest & Red Colobus Monkeys',
      'Sunset Dhow Sailing & Snorkeling',
    ],
    bestTimeToVisit: 'June to October and December to February offer the driest coastal weather.',
    gettingThere: 'Direct international and regional flights into Abeid Amani Karume International Airport (ZNZ), plus ferries from Dar es Salaam.',
    isDemo: true,
  },
  {
    id: 'demo-dest-2',
    slug: 'serengeti-national-park',
    name: 'Serengeti',
    region: 'Northern Tanzania',
    summary:
      'Endless savannah horizons, big-cat habitats, and the annual Great Migration across northern and central plains.',
    description:
      'Tanzania’s flagship wilderness spans sweeping grasslands, rocky kopjes, and riverine woodlands. Depending on the season, travelers can witness calving herds in the south, dramatic river crossings in the north, or year-round resident wildlife across central Seronera.',
    mainImage:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
    ],
    activities: [
      'Morning & Sunset Game Drives',
      'Seasonal Great Migration Tracking',
      'Optional Hot-Air Balloon Safaris',
    ],
    bestTimeToVisit: 'Year-round destination; dry season (June–October) and calving season (January–March) are especially popular.',
    gettingThere: 'Accessible by overland safari from Arusha/Ngorongoro or direct bush flights from Zanzibar and Arusha.',
    isDemo: true,
  },
  {
    id: 'demo-dest-3',
    slug: 'ngorongoro-crater',
    name: 'Ngorongoro Crater',
    region: 'Ngorongoro Conservation Area',
    summary:
      'A dramatic volcanic caldera sheltering dense wildlife populations across grasslands, springs, and acacia forest.',
    description:
      'Formed millions of years ago, the Ngorongoro Crater creates a natural amphitheater where elephants, lions, hippos, flamingos, and endangered black rhinos coexist within a breathtaking rim-framed landscape.',
    mainImage:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
    ],
    activities: ['Crater Floor Game Drives', 'Highlands Walks', 'Maasai Cultural Visits'],
    bestTimeToVisit: 'Excellent wildlife viewing year-round; green highlands from November to May and crisp skies from June to October.',
    gettingThere: 'Overland drive from Arusha or Lake Manyara airstrip.',
    isDemo: true,
  },
  {
    id: 'demo-dest-4',
    slug: 'mount-kilimanjaro',
    name: 'Mount Kilimanjaro',
    region: 'Kilimanjaro Region',
    summary:
      'Africa’s highest peak rising from tropical rainforest to alpine desert and glacial summit ridges.',
    description:
      'Standing at 5,895 meters, Mount Kilimanjaro is the world’s tallest free-standing mountain. Thoughtful route selection — such as Lemosho, Machame, or Rongai — gives trekkers the time needed to acclimatize safely.',
    mainImage:
      'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1400&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1400&q=80',
    ],
    activities: ['Multi-Day Summit Treks', 'Day Hikes on Shira Plateau', 'Coffee & Foothill Tours'],
    bestTimeToVisit: 'January to March and June to October provide the clearest climbing conditions.',
    gettingThere: 'Fly into Kilimanjaro International Airport (JRO) with easy transfers to Moshi or Arusha.',
    isDemo: true,
  },
];

export const DEMO_ARTICLES: DemoArticle[] = [
  {
    id: 'demo-art-1',
    slug: 'planning-a-bush-to-beach-tanzania-zanzibar-journey',
    title: 'How to Pair a Tanzania Safari with a Zanzibar Island Escape',
    category: 'Trip Planning',
    readTime: '5 min read',
    excerpt:
      'A practical guide to sequencing mainland game drives and Indian Ocean relaxation without rushed transit days.',
    body: [
      'Pairing the wild open plains of Northern Tanzania with the calm coast of Zanzibar is one of East Africa’s most rewarding travel rhythms. Starting with safari allows you to enjoy early morning game drives while energy is high, before unwinding by the Indian Ocean.',
      'Direct regional flights connect Serengeti airstrips and Arusha with Zanzibar (ZNZ), turning what would otherwise be a long overland return into a seamless mid-morning hop.',
      'Combining northern Tanzania’s iconic wildlife parks with Zanzibar’s Indian Ocean beaches is one of East Africa’s most rewarding journeys. Direct regional bush flights link Serengeti airstrips and Arusha smoothly to Zanzibar, allowing you to move effortlessly from morning game drives to turquoise coastal waters.',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
    isDemo: true,
  },
  {
    id: 'demo-art-2',
    slug: 'best-time-to-visit-zanzibar-and-tanzania',
    title: 'Understanding Tanzania’s Seasons: When to Travel',
    category: 'Travel Information',
    readTime: '4 min read',
    excerpt:
      'Dry savannah months, lush green seasons, and coastal monsoon winds explained simply for international travelers.',
    body: [
      'Tanzania welcomes travelers throughout the year, with each season offering a distinct character. June through October brings dry skies, crisp mornings, and concentrated wildlife around water sources.',
      'January and February offer warm coastal weather in Zanzibar alongside the southern Serengeti calving season. April and May represent the quieter long rains, favored by photographers seeking emerald landscapes and uncrowded parks.',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80',
    isDemo: true,
  },
];

export const DEMO_FAQS: DemoFaq[] = [
  {
    id: 'demo-faq-1',
    category: 'Booking & Planning',
    question: 'How does the booking and quotation process work?',
    answer:
      'You can either submit a booking request on a specific tour page or complete our Tailor-Made Inquiry form. Our team reviews availability, confirms accommodations and logistics, and sends a detailed itemized quotation before any payment is required.',
    isDemo: true,
  },
  {
    id: 'demo-faq-2',
    category: 'Booking & Planning',
    question: 'Can every itinerary be customized to our dates and travel style?',
    answer:
      'Yes. All itineraries can be adjusted in duration, accommodation tier, pacing, and destination combinations — including seamless connections between mainland safaris and Zanzibar.',
    isDemo: true,
  },
  {
    id: 'demo-faq-3',
    category: 'Travel Practicalities',
    question: 'Do I need a visa to visit Tanzania and Zanzibar?',
    answer:
      'Many international travelers require a Tanzanian tourist visa, which can be applied for online through the official Tanzania Immigration e-Visa portal prior to travel. Always confirm current entry and Zanzibar travel insurance requirements with your embassy before departure.',
    isDemo: true,
  },
  {
    id: 'demo-faq-4',
    category: 'Payments & Currencies',
    question: 'Which currencies are supported for quotations?',
    answer:
      'Quotations are prepared clearly in USD, EUR, or TZS depending on your preference and applicable park or supplier billing terms, with transparent deposit and balance schedules.',
    isDemo: true,
  },
];

export type PageFieldType = 'text' | 'textarea' | 'image' | 'gallery';

export interface PageFieldDef {
  key: string;
  label: string;
  type: PageFieldType;
  defaultValue: string;
  hint?: string;
}

export interface PageSectionDef {
  title: string;
  description?: string;
  fields: PageFieldDef[];
}

export interface EditablePageDef {
  id: string;
  name: string;
  publicPath: string;
  summary: string;
  sections: PageSectionDef[];
}

export const EDITABLE_PAGES: EditablePageDef[] = [
  {
    id: 'home',
    name: 'Home Page',
    publicPath: '/en',
    summary: 'Main hero banner, monthly season ribbon, intro story, Zanzibar FAQ photo, and travel guide section.',
    sections: [
      {
        title: '1. Main Hero Banner',
        description: 'The first full-screen section visitors see when they open your website.',
        fields: [
          { key: 'hero_headline', label: 'Main Big Headline', type: 'text', defaultValue: 'DISCOVER TANZANIA' },
          { key: 'hero_script_line', label: 'Handwritten Underlined Line', type: 'text', defaultValue: 'Experience Africa' },
          {
            key: 'hero_subheadline',
            label: 'Short Welcome Message',
            type: 'textarea',
            defaultValue:
              'Thoughtfully crafted wildlife safaris, Zanzibar island escapes, and Mount Kilimanjaro expeditions planned from our base in Arusha, Tanzania.',
          },
          {
            key: 'hero_images',
            label: 'Hero Slideshow Photos (Auto-Changing Background)',
            type: 'gallery',
            hint: 'These photos change automatically every few seconds on your homepage hero. Add 3 or more photos, replace any slide, reorder them, or remove slides anytime.',
            defaultValue: JSON.stringify([
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85',
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=2000&q=85',
              'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=2000&q=85',
            ]),
          },
        ],
      },
      {
        title: '2. Monthly Season Bar',
        description: 'The dark green bar right under the hero highlighting what is happening this month.',
        fields: [
          { key: 'ribbon_wildlife_title', label: 'Mainland Wildlife Highlight', type: 'text', defaultValue: 'Southern Serengeti & Ndutu' },
          { key: 'ribbon_wildlife_sub', label: 'Mainland Wildlife Note', type: 'text', defaultValue: 'Seasonal wildlife plains' },
          { key: 'ribbon_coast_title', label: 'Zanzibar & Coast Highlight', type: 'text', defaultValue: 'Warm Indian Ocean Season' },
          { key: 'ribbon_coast_sub', label: 'Zanzibar & Coast Note', type: 'text', defaultValue: 'Ideal for safari & beach pairings' },
        ],
      },
      {
        title: '3. Four Chapters Section ("Explore in Any Order")',
        description: 'Photos displayed alongside each of the 4 experience chapters on your homepage.',
        fields: [
          {
            key: 'chapter_1_image',
            label: 'Chapter I — The Plains (Safaris) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80',
          },
          {
            key: 'chapter_2_image',
            label: 'Chapter II — The Island (Zanzibar) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
          },
          {
            key: 'chapter_3_image',
            label: 'Chapter III — The Mountain (Kilimanjaro) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1400&q=80',
          },
          {
            key: 'chapter_4_image',
            label: 'Chapter IV — Living Culture Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80',
          },
        ],
      },
      {
        title: '4. Story Introduction ("A Word From Arusha")',
        fields: [
          { key: 'intro_heading', label: 'Section Heading', type: 'text', defaultValue: 'A JOURNEY WORTH LIVING' },
          { key: 'intro_script', label: 'Script Subtitle', type: 'text', defaultValue: 'A word from Arusha' },
          {
            key: 'intro_paragraph_1',
            label: 'First Paragraph',
            type: 'textarea',
            defaultValue:
              'Bunda Missionary Tours welcomes international travelers from our home base in Arusha, Tanzania. Rather than handing you a rigid off-the-shelf itinerary, we start with your dates, your travel companions, and the landscapes you most want to experience — and craft the journey around them.',
          },
          {
            key: 'intro_paragraph_2',
            label: 'Second Paragraph',
            type: 'textarea',
            defaultValue:
              'From private wildlife drives across the Serengeti and Ngorongoro Crater to guided Kilimanjaro ascents and unhurried days along Zanzibar’s spice-scented coast, every proposal is transparent, itemized, and coordinated with genuine local care.',
          },
          {
            key: 'intro_image',
            label: 'Left Side Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1400&q=80',
          },
        ],
      },
      {
        title: '5. Wildlife Showcase ("Who You Might Meet")',
        description: 'Manage the wildlife photos shown in the Big Five showcase on your homepage.',
        fields: [
          {
            key: 'wildlife_lion_image',
            label: 'Lion (Simba) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=80',
          },
          {
            key: 'wildlife_leopard_image',
            label: 'Leopard (Chui) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=900&q=80',
          },
          {
            key: 'wildlife_elephant_image',
            label: 'African Elephant (Tembo) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80',
          },
          {
            key: 'wildlife_buffalo_image',
            label: 'Cape Buffalo (Nyati) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80',
          },
          {
            key: 'wildlife_rhino_image',
            label: 'Black Rhino (Kifaru) Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=900&q=80',
          },
        ],
      },
      {
        title: '6. FAQ Section Photo & Headings',
        fields: [
          { key: 'faq_heading', label: 'FAQ Heading', type: 'text', defaultValue: 'BEFORE YOU BEGIN' },
          { key: 'faq_script', label: 'FAQ Script Subtitle', type: 'text', defaultValue: 'What travelers ask us first' },
          {
            key: 'faq_image',
            label: 'Left Side Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80',
          },
        ],
      },
      {
        title: '7. Bottom Travel Guide Banner',
        fields: [
          { key: 'guide_heading', label: 'Banner Heading', type: 'text', defaultValue: 'YOUR TANZANIA TRAVEL GUIDE' },
          { key: 'guide_script', label: 'Banner Script Line', type: 'text', defaultValue: 'Everything you need before you fly' },
          {
            key: 'guide_description',
            label: 'Banner Description',
            type: 'textarea',
            defaultValue:
              'Explore our practical planning pages covering the best months for wildlife and Zanzibar beaches, entry visas, packing lists for bush flights, and how custom quotations work.',
          },
          {
            key: 'guide_image',
            label: 'Travel Guide Card Photo (Optional)',
            type: 'image',
            hint: 'Add a cover photo for the Travel Guide card, or remove it to show the classic Bunda emblem card.',
            defaultValue: '',
          },
        ],
      },
    ],
  },
  {
    id: 'about',
    name: 'About Us Page',
    publicPath: '/en/about',
    summary: 'Your company story, Zanzibar identity, banner photo, and how you work.',
    sections: [
      {
        title: 'Page Banner & Story',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Bunda Missionary Tours' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Grounded in Arusha, Tanzania — creating thoughtful safari, island, mountain, and cultural journeys for international travelers.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80',
          },
          { key: 'story_heading', label: 'Story Heading', type: 'text', defaultValue: 'Authentic East African Travel Planned from Zanzibar' },
          {
            key: 'story_body',
            label: 'Company Story Text',
            type: 'textarea',
            defaultValue:
              'Bunda Missionary Tours is a tourism and safari company based in Arusha, Tanzania. We specialize in helping couples, families, solo explorers, and private groups experience the natural beauty and cultural richness of Tanzania with clarity and personal care.',
          },
        ],
      },
    ],
  },
  {
    id: 'safaris',
    name: 'Safari Experiences Page',
    publicPath: '/en/safaris',
    summary: 'Banner title, photo, and introduction above your safari tour packages.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Safari Experiences' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Explore our curated itineraries. Every journey can be customized by duration, lodge tier, and travel dates.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'zanzibar',
    name: 'Zanzibar Experiences Page',
    publicPath: '/en/zanzibar',
    summary: 'Zanzibar island banner, subtitle, and coastal photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Zanzibar Experiences' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'From Stone Town’s living Swahili heritage to tranquil Indian Ocean beaches — curated by our team in Arusha, Tanzania.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'kilimanjaro',
    name: 'Kilimanjaro Trekking Page',
    publicPath: '/en/kilimanjaro',
    summary: 'Kilimanjaro page banner, subtitle, and mountain photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Kilimanjaro Trekking' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Ascend Africa’s highest mountain with thoughtful acclimatization profiles and optional post-climb recovery in Zanzibar.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'destinations',
    name: 'Destinations Page',
    publicPath: '/en/destinations',
    summary: 'Destinations overview banner title, subtitle, and photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Destinations' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Discover the national parks, volcanic highlands, and Indian Ocean islands that shape every Bunda Missionary Tours journey.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'cultural',
    name: 'Cultural Experiences Page',
    publicPath: '/en/cultural-experiences',
    summary: 'Cultural tours page title, intro, and banner photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Cultural Experiences' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Meaningful, respectful encounters with Zanzibar’s Swahili heritage and Tanzania’s local communities.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'tailor-made',
    name: 'Tailor-Made Tours Page',
    publicPath: '/en/tailor-made',
    summary: 'Custom trip inquiry page banner title, subtitle, and photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Plan Your Journey' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Share your travel dates, desired experiences, and preferences. Our Arusha team will prepare a personalized itinerary and itemized quotation.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'gallery',
    name: 'Gallery Page',
    publicPath: '/en/gallery',
    summary: 'Gallery banner title, subtitle, and header photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Travel Gallery' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue: 'Landscapes and moments across Zanzibar and mainland Tanzania.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'journal',
    name: 'Travel Journal (Blog) Page',
    publicPath: '/en/journal',
    summary: 'Travel Journal header title, subtitle, and photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Travel Journal' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Thoughtful insights on Tanzania’s seasons, wildlife corridors, and Zanzibar coastal travel.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'travel-info',
    name: 'Travel Information Page',
    publicPath: '/en/travel-info',
    summary: 'Practical guide page banner title, subtitle, and photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Travel Information' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Essential planning guidance to help you prepare smoothly for Tanzania and Zanzibar.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'faq',
    name: 'FAQ Page',
    publicPath: '/en/faq',
    summary: 'Frequently Asked Questions page banner title, subtitle, and photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Frequently Asked Questions' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Clear answers on planning, quotations, travel logistics, and customizing your Tanzania experience.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'contact',
    name: 'Contact Us Page',
    publicPath: '/en/contact',
    summary: 'Contact banner title, subtitle, and photo (office email & phone are in Contact Settings).',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Contact Us' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Reach our team in Arusha, Tanzania for personalized guidance on safaris, island holidays, and group travel.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'booking',
    name: 'Tour Booking Page',
    publicPath: '/en/booking',
    summary: 'Direct tour booking page title, subtitle, and banner photo.',
    sections: [
      {
        title: 'Page Banner',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Request Your Booking' },
          {
            key: 'hero_subtitle',
            label: 'Banner Subtitle',
            type: 'textarea',
            defaultValue:
              'Select your preferred experience and travel dates. Our team verifies availability and sends your official confirmation and payment instructions.',
          },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'privacy',
    name: 'Privacy Policy Page',
    publicPath: '/en/privacy-policy',
    summary: 'Editable Privacy Policy text and banner photo.',
    sections: [
      {
        title: 'Privacy Policy Content',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Privacy Policy' },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80',
          },
          {
            key: 'body_text',
            label: 'Privacy Policy Text',
            type: 'textarea',
            defaultValue:
              'Bunda Missionary Tours (Zanzibar, Tanzania) respects your privacy and handles personal traveler data solely for responding to inquiries, preparing travel quotations, coordinating national park permits and hotel reservations, and providing customer support.',
          },
        ],
      },
    ],
  },
  {
    id: 'terms',
    name: 'Terms & Conditions Page',
    publicPath: '/en/terms-and-conditions',
    summary: 'Editable booking terms & conditions text and banner photo.',
    sections: [
      {
        title: 'Terms & Conditions Content',
        fields: [
          { key: 'hero_title', label: 'Page Title', type: 'text', defaultValue: 'Terms and Conditions' },
          {
            key: 'hero_image',
            label: 'Banner Photo',
            type: 'image',
            defaultValue:
              'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80',
          },
          {
            key: 'body_text',
            label: 'Terms & Conditions Text',
            type: 'textarea',
            defaultValue:
              'Submitting a tour booking request or custom inquiry does not automatically confirm a reservation. A trip is confirmed only after Bunda Missionary Tours verifies accommodation and permit availability and issues written booking confirmation in accordance with the agreed quotation.',
          },
        ],
      },
    ],
  },
];

export function getPageDefaults(pageId: string): Record<string, string> {
  const def = EDITABLE_PAGES.find((p) => p.id === pageId);
  const out: Record<string, string> = {};
  if (!def) return out;
  for (const sec of def.sections) {
    for (const f of sec.fields) {
      out[f.key] = f.defaultValue;
    }
  }
  return out;
}

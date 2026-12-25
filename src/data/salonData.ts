export type ServiceCategoryId =
  | 'hair-styling'
  | 'botanical-color'
  | 'holistic-facials'
  | 'massage-body';

export type RitualService = {
  id: string;
  name: string;
  duration: string;
  price: number;
  summary: string;
  botanicals: string;
  tag?: string;
};

export type ServiceCategory = {
  id: ServiceCategoryId;
  label: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  services: RitualService[];
};

export type Practitioner = {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  philosophy: string;
  favoriteBotanical: string;
  studioDays: string;
  initials: string;
  accentNote: string;
};

export type SpaPackage = {
  id: string;
  name: string;
  duration: string;
  price: number;
  subtitle: string;
  includes: string[];
  idealFor: string;
  featured?: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  detail: string;
  ritual: string;
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair-styling',
    label: 'Hair Styling',
    heading: 'Sculpted cuts & quiet finish',
    description:
      'Every appointment opens with a scalp assessment, steamed rosemary towel compress, and dry-or-wet structural shaping tailored to your natural movement.',
    image: '/images/ritual-body.jpg',
    imageAlt: 'Botanical hair serum bottles, wooden bristle brush, and folded towel on travertine stone',
    services: [
      {
        id: 'cut-signature',
        name: 'Signature Botanical Haircut',
        duration: '75 min',
        price: 115,
        summary:
          'Aroma-infused scalp cleanse, precision dry/wet cut, soothing neck massage, and effortless round-brush or air-dry styling.',
        botanicals: 'Rosemary hydrosol, oat protein, camellia oil',
        tag: 'Most booked',
      },
      {
        id: 'cut-curl',
        name: 'Textured & Curl Architecture',
        duration: '90 min',
        price: 135,
        summary:
          'Carved dry to honor natural coil and wave patterns, followed by moisture-binding hydration mask and diffuser finish.',
        botanicals: 'Marsh mallow root, squalane, aloe nectar',
      },
      {
        id: 'scalp-spa',
        name: 'Japanese-Inspired Head Spa Ritual',
        duration: '60 min',
        price: 140,
        summary:
          'Microscopic scalp consultation, mineral clay detox, cascading warm herbal rinse, and rhythmic tension release.',
        botanicals: 'Hinoki cypress, green clay, burdock root',
        tag: 'Signature',
      },
      {
        id: 'silk-blowout',
        name: 'Botanical Blowout & Gloss Refresh',
        duration: '50 min',
        price: 78,
        summary:
          'Lightweight heat-protected blow dry paired with a clear botanical shine mist for soft movement lasting days.',
        botanicals: 'Argan kernel, white tea, neroli water',
      },
    ],
  },
  {
    id: 'botanical-color',
    label: 'Botanical Color',
    heading: 'Low-tox dimension & luster',
    description:
      'Ammonia-free mineral clays and plant-derived pigments formulated to protect hair integrity while delivering soft, sun-lived tone.',
    image: '/images/ritual-body.jpg',
    imageAlt: 'Amber glass apothecary bottles and dried botanical stems for low-tox hair color',
    services: [
      {
        id: 'color-balayage',
        name: 'Hand-Painted Clay Balayage',
        duration: '165 min',
        price: 265,
        summary:
          'Open-air kaolin clay painting for seamless grow-out, finished with an acidic botanical gloss and silk blowout.',
        botanicals: 'Kaolin clay, jojoba lipid, chamomile extract',
        tag: 'Low-tox',
      },
      {
        id: 'color-root',
        name: 'Organic Root Melt & Shine Veil',
        duration: '105 min',
        price: 165,
        summary:
          'Full grey coverage or root depth using ammonia-free, plant-oil color cream plus a restorative protein seal.',
        botanicals: 'Certified organic argan, calendula, flaxseed',
      },
      {
        id: 'color-gloss',
        name: 'Tonal Glaze & Bond Infusion',
        duration: '60 min',
        price: 98,
        summary:
          'Neutralizes brassiness or deepens brunette richness while restoring mirror-like cuticle clarity between color visits.',
        botanicals: 'Meadowfoam seed, elderflower, hibiscus acid',
      },
      {
        id: 'color-partial',
        name: 'Lived-In Partial Highlight',
        duration: '135 min',
        price: 215,
        summary:
          'Delicate face-framing and crown brightness designed to catch natural Oregon daylight with minimal maintenance.',
        botanicals: 'Rice amino acids, sunflower seed, bamboo',
      },
    ],
  },
  {
    id: 'holistic-facials',
    label: 'Holistic Facials',
    heading: 'Slow skincare for calm radiance',
    description:
      'Unrushed skin therapy blending lymphatic sculpting, enzyme resurfacing, and cold-pressed botanical serums inside candlelit plaster suites.',
    image: '/images/ritual-facial.jpg',
    imageAlt: 'Serene holistic facial suite with draped linen bed and stoneware clay mask bowls',
    services: [
      {
        id: 'facial-signature',
        name: 'The Velvet Botanical Facial',
        duration: '75 min',
        price: 155,
        summary:
          'Custom double cleanse, gentle fruit enzyme steam, prolonged buccal & lymphatic lifting massage, and soothing algae mask.',
        botanicals: 'Blue tansy, rosehip CO2, sea buckthorn',
        tag: 'Most booked',
      },
      {
        id: 'facial-sculpt',
        name: 'Gua Sha & Buccal Lift Ritual',
        duration: '90 min',
        price: 190,
        summary:
          'Deep facial fascia release using chilled nephrite jade and intra-oral sculpting to soften jaw tension and brighten contour.',
        botanicals: 'Prickly pear, helichrysum, tamanu oil',
        tag: 'Signature',
      },
      {
        id: 'facial-barrier',
        name: 'Barrier Restore & LED Sanctuary',
        duration: '60 min',
        price: 138,
        summary:
          'Calming oat-beta glucan infusion paired with medical-grade red & near-infrared light to quiet redness and fatigue.',
        botanicals: 'Colloidal oat, centella, chamomile azulene',
      },
      {
        id: 'facial-express',
        name: 'Midday Renewal Facial',
        duration: '45 min',
        price: 98,
        summary:
          'Focused pore refinement, hydration layering, and acupressure scalp release crafted for a restorative lunch break.',
        botanicals: 'Green tea ferment, willow bark, hyaluronic moss',
      },
    ],
  },
  {
    id: 'massage-body',
    label: 'Massage & Body',
    heading: 'Grounding touch & thermal rest',
    description:
      'Each body treatment begins with a bespoke herbal inhalation ritual and concludes with house-steeped Pacific Northwest tea in our quiet lounge.',
    image: '/images/ritual-body.jpg',
    imageAlt: 'Heated basalt stones on cedar tray with herbal tea and oat linen spa towels',
    services: [
      {
        id: 'body-stone',
        name: 'Warm Basalt & Cedar Massage',
        duration: '75 min',
        price: 158,
        summary:
          'Slow, rhythmic strokes paired with river-smoothed heated basalt stones to dissolve deep shoulder and lumbar tension.',
        botanicals: 'Western red cedar, frankincense, warm sesame',
        tag: 'Most booked',
      },
      {
        id: 'body-lymphatic',
        name: 'Manual Lymphatic Drainage',
        duration: '60 min',
        price: 145,
        summary:
          'Feather-light directional bodywork supporting circulation, immune clarity, and calm nervous system reset.',
        botanicals: 'Sweet fennel, cypress, grapefruit peel',
      },
      {
        id: 'body-polish',
        name: 'Mineral Salt & Camellia Body Polish',
        duration: '90 min',
        price: 185,
        summary:
          'Full-body dry brushing, micro-mineral exfoliation, warm rain-shower rinse, and cocooning botanical oil massage.',
        botanicals: 'Pacific sea salt, vetiver, white camellia',
        tag: 'Signature',
      },
      {
        id: 'body-prenatal',
        name: 'Mother-to-Be Cushion Massage',
        duration: '60 min',
        price: 135,
        summary:
          'Thoughtfully supported side-lying bodywork using unscented cold-pressed botanicals to ease hips, back, and swelling.',
        botanicals: 'Organic sweet almond, calendula, shea butter',
      },
    ],
  },
];

export const PRACTITIONERS: Practitioner[] = [
  {
    id: 'clara',
    name: 'Clara Lindholm',
    role: 'Founder & Master Hair Architect',
    experience: '14 years experience',
    specialties: ['Precision Dry Cutting', 'Japanese Head Spa', 'Low-Tox Formulation'],
    philosophy:
      'A great haircut should settle effortlessly into your morning rather than demand forty minutes of styling. I cut for how hair grows, dries, and softens over months.',
    favoriteBotanical: 'Hinoki Cypress & Rosemary Hydrosol',
    studioDays: 'Tue – Fri',
    initials: 'CL',
    accentNote: 'Trained in Portland & Copenhagen',
  },
  {
    id: 'nadia',
    name: 'Nadia Okafor',
    role: 'Lead Botanical Colorist',
    experience: '10 years experience',
    specialties: ['Clay Balayage', 'Dimensional Brunettes', 'Grey Blending'],
    philosophy:
      'Color should feel quiet and believable—like you simply spent a restful week in coastal light. Protecting the health of every strand always comes before brightness.',
    favoriteBotanical: 'Chamomile Oil & Kaolin Clay',
    studioDays: 'Wed – Sat',
    initials: 'NO',
    accentNote: 'Ammonia-free color specialist',
  },
  {
    id: 'soren',
    name: 'Soren Takahashi',
    role: 'Senior Holistic Esthetician',
    experience: '9 years experience',
    specialties: ['Buccal Sculpting', 'Gua Sha Rituals', 'Barrier Repair'],
    philosophy:
      'Skin responds best to steady nervous-system calm. When we slow down the hands and support the lipid barrier, glow arrives without aggressive resurfacing.',
    favoriteBotanical: 'Blue Tansy & Prickly Pear Seed',
    studioDays: 'Thu – Sun',
    initials: 'ST',
    accentNote: 'Certified lymphatic & buccal therapist',
  },
  {
    id: 'maya',
    name: 'Maya Patel',
    role: 'Licensed Massage Therapist',
    experience: '11 years experience',
    specialties: ['Warm Basalt Therapy', 'Lymphatic Drainage', 'Prenatal Care'],
    philosophy:
      'Every body carries its own cadence of holding and letting go. I pair steady anatomical awareness with unhurried thermal warmth so you leave genuinely rested.',
    favoriteBotanical: 'Western Red Cedar & Vetiver',
    studioDays: 'Tue – Sat',
    initials: 'MP',
    accentNote: 'OR License #24198',
  },
];

export const SPA_PACKAGES: SpaPackage[] = [
  {
    id: 'pkg-morning',
    name: 'The Quiet Morning',
    duration: '2.5 hours',
    price: 275,
    subtitle: 'A restorative reset crafted for midweek stillness.',
    includes: [
      'Japanese-Inspired Head Spa Ritual (60 min)',
      'Midday Renewal Facial (45 min)',
      'Botanical Blowout & Shine Mist',
      'House-steeped nettle & pear tea service',
    ],
    idealFor: 'First-time guests & deep scalp-to-skin resets',
  },
  {
    id: 'pkg-renewal',
    name: 'Botanical Renewal Journey',
    duration: '4 hours',
    price: 425,
    subtitle: 'Our signature half-day immersion inside the Pearl District sanctuary.',
    includes: [
      'Warm Basalt & Cedar Massage (75 min)',
      'The Velvet Botanical Facial (75 min)',
      'Mineral Salt & Camellia Back Polish',
      'Signature Botanical Haircut or Head Spa',
      'Seasonal bento plate & herbal tonic in the tea room',
    ],
    idealFor: 'Birthdays, seasonal transitions & unhurried weekends',
    featured: true,
  },
  {
    id: 'pkg-bridal',
    name: 'Event & Bridal Atelier',
    duration: '3 hours',
    price: 360,
    subtitle: 'Quiet preparation for photographs, celebrations, and intimate gatherings.',
    includes: [
      'Gua Sha & Buccal Lift Ritual (90 min)',
      'Tonal Glaze & Bond Infusion',
      'Editorial Event Styling or Silk Blowout',
      'Private dressing suite & chamomile spritzer',
    ],
    idealFor: 'Bridal prep, milestone dinners & editorial portraits',
  },
];

export const GIFT_AMOUNTS = [100, 175, 250, 400] as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Stepping through the arched doorway feels like leaving Portland traffic behind completely. Clara gave me the best haircut I have had in years, and my head spa session felt deeply restorative.',
    author: 'Hannah Lindstrom',
    detail: 'Pearl District guest · 2 years',
    ritual: 'Signature Haircut & Head Spa',
  },
  {
    id: 't2',
    quote:
      'Soren transformed my sensitive skin without a single harsh peel. The studio smells subtly of cedar and chamomile—quiet luxury without ever feeling intimidating.',
    author: 'David Alverez',
    detail: 'NW 23rd neighbor · Regular',
    ritual: 'The Velvet Botanical Facial',
  },
  {
    id: 't3',
    quote:
      'Nadia’s clay balayage grew out so softly that I went five months before needing a gloss refresh. Truly the calmest three hours of my entire season.',
    author: 'Priya Menon',
    detail: 'Laurelhurst guest · 18 months',
    ritual: 'Hand-Painted Clay Balayage',
  },
];

export const STUDIO_HOURS = [
  { day: 'Tuesday – Friday', hours: '9:30 AM – 7:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', hours: '10:00 AM – 5:00 PM' },
  { day: 'Monday', hours: 'Closed for apothecary prep' },
];

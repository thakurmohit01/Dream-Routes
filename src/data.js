/**
 * Single source of truth for Dream Routes content and demo pricing.
 *
 * TODO(client-pricing): Replace DEMO room category prices with confirmed
 *   per-person rates from Dream Routes.
 * TODO(payment-policy): Confirm which payment schedule applies — the client
 *   quote lists two conflicting policies: (a) 30% / 50% / 20% instalments, and
 *   (b) 50% advance or a 25% non-refundable token. Currently using 30% advance
 *   or 100% full payment for demo purposes.
 * TODO(photos): Replace gradient photo slots in SIGHTS and package cards with
 *   real high-resolution Himachal Pradesh photography from the client.
 */

export const COMPANY = {
  name: 'Dream Routes',
  tagline: 'You relax. We lead.',
  footerLine: 'Come as a tourist, go as a friend.',
  phone: '7018654848',
  whatsappNumber: '917018654848',
  // TODO(brand): Confirm official email and domain for Dream Routes.
  email: 'dreamroutes@gmail.com',
  website: 'www.dreamroutes.com',
  offices: [
    {
      label: 'Head Office',
      address: 'Near Bus Stand, Kalpa, Kinnaur (H.P.) 172107',
    },
    {
      label: 'Branch Office',
      address: 'Near Bus Stand, Karsog, Mandi (H.P.) 175011',
    },
  ],
};

export const HERO_IMAGE = {
  // TODO(photos): Replace temporary Wikimedia Commons Kinnaur Kailash peaks photo with real client hero photo.
  url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kinnaur_Kailash,_Himachal,_India.jpg?width=1800',
  alt: 'Snow-capped Kinnaur Kailash Himalayan mountain peaks in golden light, Himachal Pradesh',
};

export const ROUTE_STOPS = [
  { name: 'Delhi', detail: 'Pick-up' },
  { name: 'Shimla', detail: '2 nights' },
  { name: 'Manali', detail: '3 nights' },
  { name: 'Naggar', detail: 'Drop-off' },
];

export const PRICING_RULES = {
  // TODO(client-pricing): Confirm child rate and advance percentage with client.
  childRateMultiplier: 0.75, // Children 6 to 12 pay 75%
  underSixRateMultiplier: 0, // Children under 6 stay free in parents' room
  advancePercent: 30, // 30% advance or 100% full payment
};

export const CANCELLATION_SLABS = [
  {
    id: 'over-45',
    label: 'More than 45 days before travel',
    minDays: 46,
    feePercent: 20,
    refundNote: '20% cancellation fee (80% refundable)',
  },
  {
    id: '30-to-45',
    label: '45 to 30 days before travel',
    minDays: 30,
    feePercent: 35,
    refundNote: '35% cancellation fee (65% refundable)',
  },
  {
    id: '10-to-30',
    label: '30 to 10 days before travel',
    minDays: 10,
    feePercent: 50,
    refundNote: '50% cancellation fee (50% refundable)',
  },
  {
    id: 'under-10',
    label: 'Less than 10 days before travel',
    minDays: 0,
    feePercent: 100,
    refundNote: 'No refund (100% cancellation fee)',
  },
];

export const PACKAGES = [
  {
    slug: 'shimla-manali-by-cab',
    title: 'Shimla Manali by Cab',
    days: 6,
    nights: 5,
    routeSummary: 'Delhi → Shimla → Manali → Naggar',
    summary:
      'A relaxed 6-day Himachal road trip in a private cab with handpicked deluxe hotels, daily breakfast and dinner, and local sightseeing across Shimla, Manali, Solang Valley, and Naggar.',
    highlights: [
      'Private cab for 6 days',
      'Deluxe hotels',
      '5 breakfasts & 5 dinners',
      'Delhi pick-up, Volvo stand drop',
    ],
    // TODO(client-pricing): Replace demo per-person rates once client confirms.
    categories: [
      {
        id: 'standard',
        name: 'Standard',
        pricePerPerson: 12999,
        hotelsSummary: 'Clean, comfortable stays in Shimla & Manali (on request)',
      },
      {
        id: 'deluxe',
        name: 'Deluxe',
        pricePerPerson: 15999,
        hotelsSummary: 'The Ivory Pine (Shimla) • Anant Meadows / Hotel Paradise or similar (Manali)',
      },
      {
        id: 'super-deluxe',
        name: 'Super Deluxe',
        pricePerPerson: 19999,
        hotelsSummary: 'Upgraded scenic mountain stays in Shimla & Manali (on request)',
      },
    ],
    hotelsTable: [
      {
        city: 'Shimla',
        nights: '2 nights',
        deluxe: 'The Ivory Pine (or similar)',
        other: 'Standard & Super Deluxe on request',
      },
      {
        city: 'Manali',
        nights: '3 nights',
        deluxe: 'Anant Meadows, Hotel Paradise (or similar)',
        other: 'Standard & Super Deluxe on request',
      },
    ],
    inclusions: [
      'Welcome drink on arrival',
      'Private cab for pick-up, transfers, and all sightseeing for 6 days',
      'Fuel, toll taxes, parking, and driver night halt charges',
      '5 nights of hotel accommodation (2 nights Shimla, 3 nights Manali)',
      '5 breakfasts and 5 dinners at the hotel',
    ],
    exclusions: [
      'Train or air fare to and from Delhi / Himachal',
      'Personal expenses such as laundry, phone calls, room heater, drinks, and bottled water',
      'Any items or services not listed under inclusions',
      'Tips and gratuities',
      'Lunches and any meals other than the included breakfasts and dinners',
      'Adventure activity fees (rafting, zorbing, cable car, skiing, paragliding, etc.)',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Shimla',
        meals: 'Dinner',
        description:
          'Pick-up from Delhi in your private cab and scenic drive up into the Shivalik hills to Shimla. Check in to your hotel, unwind after the journey, and enjoy dinner.',
        places: ['Delhi Pick-up', 'Shimla Check-in'],
      },
      {
        day: 2,
        title: 'Shimla Sightseeing',
        meals: 'Breakfast & Dinner',
        description:
          'After breakfast, head out to Kufri and the Himalayan Nature Park, followed by Shimla’s classic ridge-top landmarks, temples, and evening strolls along Lakkar Bazar and The Ridge.',
        places: [
          'Kufri',
          'Himalayan Nature Park',
          'Adventure Park',
          'Jakhu Temple',
          'Jhansi Park',
          'Christ Church',
          'Lakkar Bazar',
          'The Ridge',
        ],
      },
      {
        day: 3,
        title: 'Shimla to Manali',
        meals: 'Breakfast & Dinner',
        description:
          'Check out after breakfast for the mountain drive from Shimla to Manali along the Beas valley, with optional stops for river rafting, heritage Naggar Castle, and local Kullu shawl factories.',
        places: ['River Rafting Point', 'Naggar Castle', 'Shawl Factories', 'Manali Check-in'],
      },
      {
        day: 4,
        title: 'Manali Sightseeing',
        meals: 'Breakfast & Dinner',
        description:
          'Explore Manali’s cedar forests, riverside spots, and timeless wooden architecture at a comfortable pace.',
        places: [
          'Hadimba Devi Temple',
          'Nehru Park',
          'Club House',
          'Van Vihar',
          'Beas River Point',
        ],
      },
      {
        day: 5,
        title: 'Solang Valley & Vashisht',
        meals: 'Breakfast & Dinner',
        description:
          'Spend the day amid snow peaks and open meadows at Solang Valley with optional adventure sports, then visit Nehru Kund and the hot-spring village of Vashisht Temple.',
        places: [
          'Solang Valley',
          'Zorbing',
          'Cable Car',
          'Skiing',
          'Paragliding',
          'Nehru Kund',
          'Vashisht Temple',
        ],
      },
      {
        day: 6,
        title: 'Naggar, Kullu & Departure',
        meals: 'Breakfast',
        description:
          'After breakfast, check out and visit Naggar and Kullu before your driver drops you comfortably at the Volvo bus stand for your onward journey.',
        places: ['Naggar', 'Kullu', 'Volvo Bus Stand Drop'],
      },
    ],
    policies: {
      children:
        'Children under 6 years stay free in the parents’ room. Children aged 6 to 12 years pay 75% of the adult rate, and guests above 12 are charged as adults.',
      goodToKnow: [
        'Rates are subject to change during festive seasons and peak holiday dates.',
        'A similar hotel category will be provided if a listed property is sold out.',
        'Standard hotel check-in and check-out time is 12:00 noon.',
        'Package rates apply to resident Indian citizens only.',
        'Rohtang Pass permit is subject to Himachal Pradesh government rules and availability.',
        'Air conditioning (AC) is usually not available in hill-station hotels.',
      ],
    },
  },
];

export const WHY_US = [
  {
    code: '01',
    title: 'Local Himachal team',
    text: 'Based in Kalpa (Kinnaur) and Karsog (Mandi), we know the mountain roads, seasons, and trusted hoteliers firsthand.',
  },
  {
    code: '02',
    title: 'Private cab, your pace',
    text: 'No rushed group buses. Enjoy a dedicated cab for all 6 days with fuel, tolls, parking, and driver halt included.',
  },
  {
    code: '03',
    title: 'Clear inclusions',
    text: 'Know exactly what is covered — stays, breakfasts, dinners, and sightseeing — with zero hidden transport surprises.',
  },
];

export const SIGHTS = [
  {
    name: 'The Ridge & Christ Church',
    location: 'Shimla • Day 2',
    description:
      'Sweeping Himalayan views, colonial architecture, and lively evening walks from Lakkar Bazar to Jakhu.',
    // TODO(photos): Replace temporary Wikimedia Commons demo photo with real client photo
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Christ_Church_Shimla.jpg?width=800',
    imageAlt: 'Christ Church on The Ridge in Shimla, Himachal Pradesh',
    photoNote: 'Shimla Ridge & Christ Church',
    altGradient: false,
  },
  {
    name: 'Hadimba Devi Temple',
    location: 'Manali • Day 4',
    description:
      'An iconic 16th-century cedarwood temple tucked beneath towering deodar trees near Van Vihar and the Beas river.',
    // TODO(photos): Replace temporary Wikimedia Commons demo photo with real client photo
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Hadimba_Temple.jpg?width=800',
    imageAlt: 'Hadimba Devi Temple surrounded by cedar trees in Manali',
    photoNote: 'Hadimba Devi Temple, Manali',
    altGradient: true,
  },
  {
    name: 'Solang Valley',
    location: 'Manali • Day 5',
    description:
      'Wide alpine meadows framed by glaciers — the hub for cable car rides, paragliding, zorbing, and winter skiing.',
    // TODO(photos): Replace temporary Wikimedia Commons demo photo with real client photo
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Solang_Valley,_India.jpg?width=800',
    imageAlt: 'Snow-capped peaks and meadows of Solang Valley near Manali',
    photoNote: 'Solang Valley peaks',
    altGradient: false,
  },
  {
    name: 'Naggar Castle & Kullu',
    location: 'Naggar • Day 3 & 6',
    description:
      'Historic stone-and-wood architecture overlooking the Kullu valley, plus traditional woollen shawl craft.',
    // TODO(photos): Replace temporary Wikimedia Commons demo photo with real client photo
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Naggar_Castle_city_view.jpg?width=800',
    imageAlt: 'View of the Kullu valley from historic Naggar Castle',
    photoNote: 'Naggar Castle valley view',
    altGradient: true,
  },
];

export const GALLERY_PHOTOS = [
  // TODO(photos): Replace temporary Wikimedia Commons demo photos with real client photography.
  {
    id: 'shimla-ridge',
    title: 'Christ Church & The Ridge',
    location: 'Shimla',
    category: 'Shimla',
    caption: 'Iconic hilltop church and promenade overlooking the Shivalik ranges.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Christ_Church_Shimla.jpg?width=1000',
    imageAlt: 'Christ Church on The Ridge in Shimla, Himachal Pradesh',
    altGradient: false,
  },
  {
    id: 'shimla-mall-road',
    title: 'Mall Road, Shimla',
    location: 'Shimla',
    category: 'Shimla',
    caption: 'Evening walks past heritage facades, cafes, and Lakkar Bazar.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Shimla,_Mall_Road.JPG?width=1000',
    imageAlt: 'Mall Road in Shimla surrounded by hills and heritage buildings',
    altGradient: true,
  },
  {
    id: 'jakhu-temple',
    title: 'Jakhu Temple',
    location: 'Shimla',
    category: 'Shimla',
    caption: 'Perched on Shimla’s highest peak amid tall deodar forests.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jakhu_Temple_Shimla.jpg?width=1000',
    imageAlt: 'Jakhu Temple on Jakhu Hill in Shimla',
    altGradient: false,
  },
  {
    id: 'hadimba-temple',
    title: 'Hadimba Devi Temple',
    location: 'Manali',
    category: 'Manali',
    caption: '16th-century cedarwood pagoda temple nestled in Dhungri forest.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Hadimba_Temple.jpg?width=1000',
    imageAlt: 'Hadimba Devi Temple surrounded by tall cedar trees in Manali',
    altGradient: true,
  },
  {
    id: 'solang-valley',
    title: 'Solang Valley',
    location: 'Manali',
    category: 'Manali',
    caption: 'Snow-ringed meadows for cable car rides, paragliding, and skiing.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Solang_Valley,_India.jpg?width=1000',
    imageAlt: 'Snow peaks and meadows of Solang Valley near Manali',
    altGradient: false,
  },
  {
    id: 'rohtang-view',
    title: 'High Mountain Views from Rohtang',
    location: 'Manali',
    category: 'Manali',
    caption: 'Sweeping Himalayan passes above the Kullu and Lahaul valleys.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Kullu_Valley_from_Rohtang_Pass,_India.jpg?width=1000',
    imageAlt: 'Panoramic view of Kullu Valley from Rohtang Pass in Himachal Pradesh',
    altGradient: true,
  },
  {
    id: 'beas-near-manali',
    title: 'Beas River near Manali',
    location: 'Manali',
    category: 'Manali',
    caption: 'Crystal-clear glacial waters winding past pine slopes and boulders.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Kullu_Valley,_Beas_River_near_Manali,_India.jpg?width=1000',
    imageAlt: 'Beas River flowing through Kullu Valley near Manali',
    altGradient: false,
  },
  {
    id: 'naggar-castle',
    title: 'Naggar Castle Valley View',
    location: 'Naggar',
    category: 'Kullu & Naggar',
    caption: 'Heritage stone-and-wood architecture looking out across the valley.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Naggar_Castle_city_view.jpg?width=1000',
    imageAlt: 'Valley panorama seen from historic Naggar Castle',
    altGradient: true,
  },
  {
    id: 'beas-kullu',
    title: 'Beas River at Kullu',
    location: 'Kullu',
    category: 'Kullu & Naggar',
    caption: 'Scenic riverside stretches and river rafting points along the highway.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Beas_River_at_Kullu,_Himachal_Pradesh.jpg?width=1000',
    imageAlt: 'Beas River flowing past Kullu town in Himachal Pradesh',
    altGradient: false,
  },
  {
    id: 'kullu-valley',
    title: 'Kullu Valley Panorama',
    location: 'Kullu',
    category: 'Kullu & Naggar',
    caption: 'Orchards, terraced hillsides, and traditional shawl-weaving towns.',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Beas_River,_Kullu_Valley.jpg?width=1000',
    imageAlt: 'Lush Kullu Valley and Beas River landscape in Himachal Pradesh',
    altGradient: true,
  },
];

export const BLOG_POSTS = [
  {
    slug: 'best-time-to-visit-shimla-and-manali',
    title: 'Best Time to Visit Shimla & Manali: A Season-by-Season Guide',
    category: 'Trip Planning',
    date: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'Snowfall in Solang Valley, crisp summer mornings on The Ridge, or quiet autumn drives through Kullu — pick the season that matches your pace.',
    // TODO(photos): Replace temporary Wikimedia Commons demo photo with real client photo
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Solang_Valley,_India.jpg?width=1000',
    imageAlt: 'Snow-capped peaks and alpine meadows in Solang Valley',
    altGradient: false,
    sections: [
      {
        heading: 'March to June: Pleasant summer escape',
        body: 'When North Indian plains heat up, Shimla and Manali stay comfortable between 12°C and 25°C. Roads are clear, Solang Valley is open for paragliding and zorbing, and evening walks on Shimla’s Mall Road need only a light jacket.',
      },
      {
        heading: 'October to November: Clear skies and quiet hills',
        body: 'Post-monsoon autumn is a local favourite. The skies turn deep blue, the Kullu Valley apple season winds down, and you can explore Hadimba Devi Temple, Naggar Castle, and Kufri without peak-summer crowds.',
      },
      {
        heading: 'December to February: Winter snow in Kufri & Solang',
        body: 'If fresh snow is on your wish list, winter transforms Kufri and Solang Valley into a white playground for skiing and snow-tubing. Book early for Christmas and New Year dates, as festive-season rates apply and popular hotels sell out quickly.',
      },
    ],
  },
  {
    slug: 'shimla-to-manali-by-cab-road-trip-tips',
    title: 'Why a Private Cab from Delhi to Shimla & Manali Changes the Whole Trip',
    category: 'Road Trips',
    date: 'October 2026',
    readTime: '3 min read',
    excerpt:
      'Half the magic of Himachal happens between destinations — riverside tea stalls, Naggar Castle viewpoints, and unhurried photo stops.',
    // TODO(photos): Replace temporary Wikimedia Commons demo photo with real client photo
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Kullu_Valley,_Beas_River_near_Manali,_India.jpg?width=1000',
    imageAlt: 'Beas River winding through Kullu Valley near Manali',
    altGradient: true,
    sections: [
      {
        heading: 'Stop where the view calls you',
        body: 'The drive from Shimla to Manali follows the Beas River through pine forests and terraced hills. In a private cab, you can pause for Kullu river rafting, browse handwoven woollen shawls, or detour up to Naggar Castle without watching a tour-bus clock.',
      },
      {
        heading: 'Comfort for families and kids',
        body: 'Mountain roads are winding, and travelling with children or elders is far easier when you control the breaks. With fuel, toll taxes, parking, and driver night halt included in your package, there are no surprise charges on the highway.',
      },
      {
        heading: 'Local Himachal drivers who know every bend',
        body: 'Hill driving is a craft. Our drivers are from Himachal Pradesh and know the safest timings for sightseeing around Kufri, Solang Valley, and Vashisht so you spend less time in traffic and more time enjoying the mountains.',
      },
    ],
  },
  {
    slug: 'what-to-pack-for-a-6-day-himachal-trip',
    title: 'What to Pack for a 6-Day Shimla & Manali Trip (Without Overpacking)',
    category: 'Packing Guide',
    date: 'September 2026',
    readTime: '4 min read',
    excerpt:
      'Mountain weather shifts fast between sunny afternoons and chilly evenings. Here is a practical checklist from our Kalpa and Karsog team.',
    // TODO(photos): Replace temporary Wikimedia Commons demo photo with real client photo
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Christ_Church_Shimla.jpg?width=1000',
    imageAlt: 'Christ Church on The Ridge in Shimla',
    altGradient: false,
    sections: [
      {
        heading: 'Think in layers, not bulky coats',
        body: 'Afternoons in Shimla and Manali can feel warm in the sun, while temperatures drop sharply after sunset. Pack breathable base tees, a fleece or sweater, and a windproof jacket you can layer up for Kufri or Solang Valley.',
      },
      {
        heading: 'Comfortable walking shoes are essential',
        body: 'Shimla’s Ridge, Lakkar Bazar, and the climb up to Jakhu Temple are best explored on foot, and Manali’s Van Vihar and Hadimba forest trails have uneven stone paths. Good grip sneakers or light trekking shoes beat flat sandals every time.',
      },
      {
        heading: 'Small hill-station essentials to remember',
        body: 'Carry sunglasses and sunscreen (UV is stronger at altitude), basic motion-sickness tablets for the ghat roads, and a reusable water bottle. Also note that hill hotels usually do not have air conditioning, and room heaters are generally charged extra if needed in winter.',
      },
    ],
  },
];

export function getBlogBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}

export function getPackageBySlug(slug) {
  return PACKAGES.find((pkg) => pkg.slug === slug) || null;
}

export function formatINR(amount) {
  const num = Math.round(Number(amount) || 0);
  return '₹' + num.toLocaleString('en-IN');
}

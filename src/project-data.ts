export type Project = {
  id: string
  name: string
  category: string
  description: string
  decision: [string, string]
  portal: string
  summary: string
  logo: string
  screenshots: [Screenshot, Screenshot, ...Screenshot[]]
  website?: string
  appStore?: string
  playStore?: string
}

type Screenshot = {
  src: string
  alt: string
}

export const projects: Project[] = [
  {
    id: 'snapbudd',
    name: 'SnapBudd',
    decision: ['When a payment response goes missing', 'A merchant can lose the connection just as a payment completes. SnapBudd waits for a confirmed result and checks that the payment belongs to the right order and merchant before finalizing checkout. That keeps an uncertain payment from appearing as a confirmed delivery.'],
    category: 'Local delivery',
    summary: 'SnapBudd connects local shops, drivers and customers across Norway for local deliveries.',
    description: 'Shoppers can order from a nearby store or arrange pickup for something they’ve already bought. Drivers see their deliveries in a separate app.',
    portal: 'Merchants manage orders, delivery companies coordinate drivers, and administrators review payments and payouts.',
    logo: '/projects/snapbudd/icon.webp',
    appStore: 'https://apps.apple.com/no/app/snapbudd/id6753947334',
    playStore: 'https://play.google.com/store/apps/details?id=com.snapbudd.app',
    // Captured in SnapBudd 10.1.0 (78) on the iPhone 18 Pro simulator.
    screenshots: [
      { src: '/projects/snapbudd/home.webp', alt: 'SnapBudd home screen with pickup and delivery, local shopping, and popular shops' },
      { src: '/projects/snapbudd/delivery.webp', alt: 'New delivery form with pickup, drop-off, package details, and vehicle options' },
      { src: '/projects/snapbudd/shops.webp', alt: 'Local shops directory with search, category filters, and grocery store listings' },
    ],
  },
  {
    id: 'fomo',
    name: 'FOMO',
    decision: ['When the map and calendar disagree', 'Imagine selecting a concert on the map and then changing the date to tomorrow. FOMO uses the same filtered events for the list and map. If the concert falls outside the new dates, its open map preview closes too.'],
    category: 'Event discovery',
    summary: 'A calendar and map for finding concerts, festivals and club nights across the northern Netherlands.',
    description: 'People can plan a night out by date, browse nearby venues on a map or filter events by music genre.',
    portal: 'The team manages events, clubs and cities, reviews reported listings and tracks interest in events.',
    logo: '/projects/fomo/icon.webp',
    appStore: 'https://apps.apple.com/nl/app/fomodeapp/id6758044479',
    playStore: 'https://play.google.com/store/apps/details?id=nl.fomodeapp.app',
    // Captured in FOMO 4.0.0 (28) on the iPhone 18 Pro simulator.
    screenshots: [
      { src: '/projects/fomo/events.webp', alt: 'FOMO event calendar grouped by date with venue, price, and distance' },
      { src: '/projects/fomo/map.webp', alt: 'FOMO map with color-coded event markers across the northern Netherlands' },
      { src: '/projects/fomo/discover.webp', alt: 'FOMO Discover screen with event search, event types, and music genres' },
    ],
  },
  {
    id: 'lets-get-fit',
    name: 'Lets Get Fit',
    decision: ['One workout, one completion', 'A member taps Save twice when the gym Wi-Fi drops. While the first request is pending, the app shares it between taps. A retry uses the same request ID so the server can recognize the workout and avoid counting it twice.'],
    category: 'Fitness and nutrition',
    summary: 'Home workouts, weekly training plans and recipes in one fitness membership.',
    description: 'Members can cast a workout from Android to a TV, track their streaks and choose recipes by calories and protein.',
    portal: 'The coaching team manages workout videos, recipes and the food library, and checks how members use the app.',
    logo: '/projects/lets-get-fit/icon.webp',
    appStore: 'https://apps.apple.com/gb/app/lets-get-fit/id6444068128',
    playStore: 'https://play.google.com/store/apps/details?id=com.proserv.ctf_app',
    // Captured in Lets Get Fit 8.4.0 (78) on the iPhone 18 Pro simulator.
    screenshots: [
      { src: '/projects/lets-get-fit/workouts.webp', alt: 'Lets Get Fit workout library with categories, durations, and previews' },
      { src: '/projects/lets-get-fit/recipes.webp', alt: 'Recipe library with photos, calories, and protein per dish' },
      { src: '/projects/lets-get-fit/recipe.webp', alt: 'A halloumi wrap recipe with nutrition, ingredients, and instructions' },
    ],
  },
]

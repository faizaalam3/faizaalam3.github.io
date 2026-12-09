export type Project = {
  id: string
  name: string
  category: string
  description: string
  role: string
  contribution: string
  summary: string
  caseStudy?: { challenge: string; result: string }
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
    category: 'Local delivery',
    description: 'SnapBudd delivers click-and-collect orders and purchases from local shops in Norway.',
    role: 'Flutter development for the customer ordering and shopping experience.',
    contribution: 'I updated the customer dashboard, delivery form, and shop browsing. I also kept the dashboard’s scroll position stable while order and cart data refreshed.',
    summary: 'I built separate paths for booking a delivery and shopping directly from local stores in Norway.',
    caseStudy: {
      challenge: 'Customers needed to arrange delivery for an order they’d already placed or buy directly from a local shop.',
      result: 'I built separate paths for those two jobs. The customer home now links directly to the delivery form and shop directory, and the form shows which details are still missing before an order can be placed.',
    },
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
    category: 'Event discovery',
    description: 'FOMO helps people discover festivals, club nights, and concerts in the northern Netherlands.',
    role: 'Flutter development for event discovery and map browsing.',
    summary: 'I worked on the calendar and map for finding nightlife and live music in the northern Netherlands.',
    contribution: 'I worked on the event calendar and interactive map, added a view for exploring nightlife venues, and fixed how event dates display across time zones.',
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
    category: 'Fitness and nutrition',
    description: 'Lets Get Fit brings guided home workouts, weekly training plans, recipes, and nutrition tracking into one app.',
    role: 'Flutter development for workout playback and member engagement.',
    summary: 'I added workout streaks and a leaderboard, and enabled Android users to cast workouts to a TV.',
    contribution: 'I added workout streaks and a leaderboard to help members follow their weekly progress, and set up Android casting so they can follow workouts on a TV.',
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

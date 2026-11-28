export interface SpecialDeal {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  region: string;
  duration: string;
  originalGold: number;
  dealGold: number;
  savingsPercent: number;
  dates: string;
  seatsRemaining: number;
  image: string;
  summary: string;
  perks: string[];
  linkedTourSlug?: string;
}

export const specialDeals: SpecialDeal[] = [
  {
    id: "darkmoon-vip",
    slug: "darkmoon-faire-vip",
    title: "Darkmoon Faire VIP Gala",
    subtitle: "Hosted with Silas Darkmoon",
    region: "Darkmoon Island",
    duration: "3 Days · 2 Nights",
    originalGold: 2600,
    dealGold: 1850,
    savingsPercent: 29,
    dates: "First Week of Every Month",
    seatsRemaining: 5,
    image: "/images/characters/silas-darkmoon.jpg",
    summary:
      "Skip every queue on Darkmoon Island with backstage access to illusion shows, unlimited carousel passes, private boardwalk cabins, and an invitation to Silas Darkmoon's midnight tasting banquet.",
    perks: [
      "Direct mystic portal entry from Goldshire or Thunder Bluff",
      "Front-row balcony seats for the Elite Tauren Chieftain concert",
      "100 complimentary Darkmoon Prize Tickets upon check-in",
      "Private fortune reading and lantern-lit forest walk",
    ],
  },
  {
    id: "booty-bay-regatta",
    slug: "booty-bay-regatta",
    title: "Booty Bay Buccaneer Regatta",
    subtitle: "South Seas Yacht Charter",
    region: "Cape of Stranglethorn",
    duration: "4 Days · 3 Nights",
    originalGold: 1650,
    dealGold: 1290,
    savingsPercent: 22,
    dates: "Jan 18 – Jan 22, 2027",
    seatsRemaining: 8,
    image: "/images/location/booty-bay.jpg",
    summary:
      "Board a triple-masted goblin pleasure yacht for four sun-soaked days of island hopping, coral snorkeling, fireworks over the harbor statue, and Baron Revilgaz's harborfront seafood gala.",
    perks: [
      "Private berth aboard the gilded yacht 'Sea Fortune'",
      "Guided snorkeling around Jaguero Isle coral reefs",
      "Reserved upper-deck fireworks banquet in Booty Bay",
      "Complimentary round-trip ferry or gryphon transit",
    ],
    linkedTourSlug: "stranglethorn",
  },
  {
    id: "barrens-safari",
    slug: "barrens-overland-safari",
    title: "Barrens Overland Kodo Safari",
    subtitle: "Crossroads to Ratchet Expedition",
    region: "Central Kalimdor",
    duration: "4 Days · 3 Nights",
    originalGold: 1480,
    dealGold: 1120,
    savingsPercent: 24,
    dates: "Feb 02 – Feb 06, 2027",
    seatsRemaining: 6,
    image: "/images/location/barrens1.jpg",
    summary:
      "Traverse golden acacia savannahs in a luxury shaded kodo caravan, camp beside hidden desert oases under crystal stars, and finish with coastal relaxation at Ratchet's lively piers.",
    perks: [
      "Cushioned multi-deck kodo carriage with chilled refreshment bar",
      "Guided sunrise wildlife tracking across Lushwater Oasis",
      "Private campfire astronomer and open-spit savannah supper",
      "Final night waterfront suite in Ratchet",
    ],
  },
  {
    id: "grand-airship-circuit",
    slug: "grand-azeroth-airship-circuit",
    title: "Grand Azeroth Airship Circuit",
    subtitle: "Flagship Multi-Continent Voyage",
    region: "Kalimdor & Eastern Kingdoms",
    duration: "8 Days · 7 Nights",
    originalGold: 5800,
    dealGold: 4650,
    savingsPercent: 20,
    dates: "Feb 14 – Feb 22, 2027",
    seatsRemaining: 3,
    image: "/images/bg/griffon.jpg",
    summary:
      "Our flagship sky-liner voyage linking Stormwind, Thunder Bluff, Mount Hyjal, and Booty Bay in one seamless itinerary—complete with private mahogany staterooms and a panoramic observation lounge.",
    perks: [
      "Private balcony cabin aboard our flagship zeppelin 'Sky Sovereign'",
      "Gryphon and Wind Rider side excursions at every port of call",
      "Dedicated expedition concierge and luggage portal service",
      "All-inclusive fine dining curated by Dalaran master chefs",
    ],
    linkedTourSlug: "thunder-bluff",
  },
];

export interface FleetOption {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  speed: string;
  luggage: string;
  upgradeGold: number;
  description: string;
  amenities: string[];
}

export const fleetOptions: FleetOption[] = [
  {
    id: "zeppelin",
    label: "Zeppelin Liners",
    title: "Steamwheedle Sky-Liners",
    subtitle: "Panoramic Intercontinental Cruising",
    image: "/images/bg/thunder.jpg",
    speed: "Scenic Cruise · 4–6 hrs",
    luggage: "2 × 32-Slot Bags",
    upgradeGold: 0,
    description:
      "Our double-hulled passenger zeppelins pair goblin propulsion engineering with quiet oak-paneled observation decks. Relax over warm spiced cider while drifting above coastlines and mountain ridges.",
    amenities: [
      "Glass-walled sky lounge with 270-degree views",
      "Complimentary hot galley meals & craft ales",
      "Reinforced storm-stabilizers and safety parachutes",
    ],
  },
  {
    id: "gryphon",
    label: "Gryphon & Wyvern",
    title: "Aerie Express Mount Corps",
    subtitle: "Direct Ridge-to-Valley Transfers",
    image: "/images/bg/griffon.jpg",
    speed: "Express Flight · 1–2 hrs",
    luggage: "2 × 32-Slot Bags + Saddle Pack",
    upgradeGold: 220,
    description:
      "Skip crowded harbors with private tandem gryphons and wind riders trained by Wildhammer and Mulgore masters. Ideal for reaching floating islands in Nagrand or high peaks in Hyjal.",
    amenities: [
      "Weather-warded padded saddles and heated cloaks",
      "Direct landing at remote mountain shrines & mesas",
      "Veteran flight master guide accompanying every wing",
    ],
  },
  {
    id: "portal",
    label: "Arcane Portals",
    title: "Kirin Tor VIP Portal Lounges",
    subtitle: "Instant Cross-World Passage",
    image: "/images/tour/nagrand.webp",
    speed: "Instantaneous Transit",
    luggage: "Unlimited Porter Service",
    upgradeGold: 480,
    description:
      "Step directly from our private Dalaran, Stormwind, or Orgrimmar lounges into Shattrath, Moonglade, or Booty Bay. Zero turbulence, zero travel fatigue, and full luggage teleportation.",
    amenities: [
      "Zero-queue private portal chambers with refreshments",
      "Certified Kirin Tor conjurers on standby 24/7",
      "Door-to-suite enchanted trunk delivery",
    ],
  },
  {
    id: "inns",
    label: "Hearthstone Inns",
    title: "Curated Hearthstone Lodges",
    subtitle: "Boutique Suites Across Every Biome",
    image: "/images/location/booty-bay.jpg",
    speed: "Instant Hearth Binding",
    luggage: "In-Room Vault Storage",
    upgradeGold: 340,
    description:
      "From pressurized coral suites in Vashj'ir to timber chalets beneath Nordrassil, every TravelCraft lodge offers private hearths, soundproof stonework, and curated regional breakfast.",
    amenities: [
      "Guaranteed instant Hearthstone binding upon check-in",
      "24-hour neutral innkeeper security & guild vaults",
      "Private balcony or harbor view on all Superior upgrades",
    ],
  },
];

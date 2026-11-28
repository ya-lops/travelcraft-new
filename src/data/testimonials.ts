export interface Testimonial {
  image: string;
  name: string;
  role: string;
  route: string;
  rating: string;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    image: "/images/characters/thrall.jpg",
    name: "Thrall",
    role: "Former Warchief & Earthen Ring Emissary",
    route: "Nagrand 6-Day Expedition",
    rating: "5.0",
    text: "Returning to Nagrand without a war council on my heels was long overdue. TravelCraft handled the Shattrath portals seamlessly, and watching dawn over the Throne of the Elements felt deeply restorative.",
  },
  {
    image: "/images/characters/magni-bronzebeard.jpg",
    name: "Magni Bronzebeard",
    role: "Speaker of Azeroth, Ironforge",
    route: "Mount Hyjal Heritage Retreat",
    rating: "4.9",
    text: "The cedar cabin beneath Nordrassil was sturdy, warm, and stocked with proper Khaz Modan stout. Not a single scheduling hiccup from departure to hearthstone check-in.",
  },
  {
    image: "/images/characters/varian-wrynn.jpg",
    name: "Varian Wrynn",
    role: "High King of Stormwind",
    route: "Grand Azeroth Airship Circuit",
    rating: "5.0",
    text: "Tight discipline on the airship deck, zero delays at transfer docks, and genuinely attentive crew. The panoramic crossing above Mulgore gave our diplomatic party a rare view of the realm.",
  },
  {
    image: "/images/characters/sylvanas-windrunner.jpg",
    name: "Sylvanas Windrunner",
    role: "Queen of the Forsaken",
    route: "Tirisfal & Scarlet Heritage Tour",
    rating: "4.8",
    text: "Unexpectedly refined. Private twilight access to the cathedral cloisters meant no noisy crowds, and the heated carriage ride through the autumn woods exceeded expectations.",
  },
  {
    image: "/images/characters/millhouse-manastorm.webp",
    name: "Millhouse Manastorm",
    role: "Master Arcanist, Violet Hold",
    route: "Isle of Kezan Luxury Escape",
    rating: "5.0",
    text: "Now they are cooking! The Kaja'mite thermal spas cleared decades of arcane fatigue, and nobody blinked when I ordered four desserts at the Mount Kajaro gala.",
  },
  {
    image: "/images/characters/haris-pilton.jpg",
    name: "Haris Pilton",
    role: "Shattrath Socialite & Luxury Collector",
    route: "Vashj'ir Underwater Charter",
    rating: "4.7",
    text: "Traveled with two Gigantique bags and didn't lift a finger—every trunk arrived dry inside my underwater suite. Stunning coral views, though I always appreciate my sparkling nectar extra chilled.",
  },
];

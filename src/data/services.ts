export interface ServiceItem {
  index: string;
  name: string;
  image: string;
  altText: string;
  metric: string;
  text: string;
}

export const services: ServiceItem[] = [
  {
    index: "01",
    name: "Hearthstone Inn Reservations",
    image: "/images/icon/rune.jpg",
    altText: "Hearthstone rune emblem",
    metric: "120+ Vetted Inns",
    text: "Every lodging on our roster is audited for warmth, quiet rooms, and instant hearthstone binding. Licensed veteran guards keep every corridor peaceful for travelers of every faction.",
  },
  {
    index: "02",
    name: "Airship & Gryphon Fleet",
    image: "/images/icon/flight.jpg",
    altText: "Aerial flight emblem",
    metric: "14 Active Sky Routes",
    text: "Travel aboard double-hulled zeppelins with panoramic glass lounges and stocked refreshment bars, or transfer directly to local landmarks via our trained gryphon and wind-rider escorts.",
  },
  {
    index: "03",
    name: "Cross-Faction Diplomatic Escort",
    image: "/images/icon/zeppelin.png",
    altText: "Neutral Steamwheedle airship",
    metric: "99.8% Incident-Free",
    text: "Our Steamwheedle diplomatic charters allow Alliance, Horde, and neutral adventurers to explore disputed borders, ancient ruins, and neutral ports with transparent safety protocols.",
  },
  {
    index: "04",
    name: "24/7 Gnome & Goblin Concierge",
    image: "/images/icon/gear.jpg",
    altText: "Engineering gear emblem",
    metric: "< 10 Min Dispatch",
    text: "Whether you need an emergency Dalaran portal rebooking, extra luggage bags, or weather rerouting around a sudden Cataclysm storm, our dispatch desk answers day and night.",
  },
];

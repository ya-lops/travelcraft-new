export type ContinentKey =
  | "kalimdor"
  | "eastern-kingdoms"
  | "outland"
  | "maelstrom";

export type TourStyle =
  | "scenic"
  | "underwater"
  | "adventure"
  | "heritage"
  | "luxury";

export interface TourZone {
  name: string;
  description: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  summary: string;
  lodging: string;
}

export interface TourGalleryPhoto {
  src: string;
  title: string;
  tag: string;
  caption: string;
}

export interface Tour {
  slug: string;
  name: string;
  continent: string;
  continentKey: ContinentKey;
  regionLabel: string;
  style: TourStyle;
  styleLabel: string;
  factionSafety: string;
  durationDays: number;
  priceGold: number;
  rating: number;
  reviewCount: number;
  difficulty: "Relaxed" | "Moderate" | "Expedition";
  bestSeason: string;
  nextDeparture: string;
  spotsLeft: number;
  image: string;
  secondaryImage: string;
  mapImage?: string;
  summary: string;
  description: string;
  history: string[];
  highlights: string[];
  gallery: TourGalleryPhoto[];
  zones: TourZone[];
  itinerary: ItineraryDay[];
  included: string[];
  packingTips: string[];
  featured: boolean;
}

export const CONTINENT_FILTERS: ReadonlyArray<{
  key: "all" | ContinentKey;
  label: string;
}> = [
  { key: "all", label: "All Regions" },
  { key: "eastern-kingdoms", label: "Eastern Kingdoms" },
  { key: "kalimdor", label: "Kalimdor" },
  { key: "outland", label: "Outland" },
  { key: "maelstrom", label: "The Maelstrom" },
];

export const STYLE_FILTERS: ReadonlyArray<{
  key: "all" | TourStyle;
  label: string;
}> = [
  { key: "all", label: "All Styles" },
  { key: "scenic", label: "Scenic" },
  { key: "underwater", label: "Underwater" },
  { key: "adventure", label: "Adventure" },
  { key: "heritage", label: "Heritage" },
  { key: "luxury", label: "Luxury" },
];

export const tours: Tour[] = [
  {
    slug: "vashjir",
    name: "Vashj'ir",
    continent: "Eastern Kingdoms",
    continentKey: "eastern-kingdoms",
    regionLabel: "Western Coast of Khaz Modan",
    style: "underwater",
    styleLabel: "Underwater",
    factionSafety: "Cross-Faction Escort",
    durationDays: 5,
    priceGold: 1990,
    rating: 4.9,
    reviewCount: 148,
    difficulty: "Moderate",
    bestSeason: "Spring to Autumn",
    nextDeparture: "Dec 12, 2026",
    spotsLeft: 4,
    image: "/images/tour/vashjir.webp",
    secondaryImage: "/images/tour/vashjir-history.webp",
    mapImage: "/images/map/vashjir.webp",
    summary:
      "Descend into sunken Highborne architecture with enchanted water-breathing, seahorse mounts, and guided deep-reef dives.",
    description:
      "Vashj'ir is an expansive underwater realm off the western coast of Khaz Modan. Once the jewel of Queen Azshara's Highborne civilization before the Great Sundering, today its luminous coral canyons and marble ruins offer Azeroth's only full-submersion luxury expedition.",
    history: [
      "Once a thriving Highborne metropolis housing revered night elven scholars, Vashj'ir was dragged beneath the Great Sea when the Well of Eternity imploded during the Sundering.",
      "Thousands of years later, Earthen Ring shamans stabilized deep-sea breathing currents along the Kelp'thar shelf, allowing civilian vessels and trained diving guides to chart safe corridors through the sunken plazas.",
      "TravelCraft partners with local diving cartographers and submarine crews—including Bo Bobble and Max Megablast aboard the Edgar Fish 'N' Sea—to offer uninterrupted views of bioluminescent trenches.",
    ],
    highlights: [
      "Trained Abyssal Seahorse mount provided for the entire voyage",
      "Enchanted Sea Legs & endless water-breathing blessing upon boarding",
      "Private submarine excursion past the sunken vessel Vaesska",
      "Sunset deck banquet on the surface barge before descent",
    ],
    gallery: [
      {
        src: "/images/gallery/vashjir-kelp-forest.jpg",
        title: "Kelp'thar Forest Canopy",
        tag: "Natural Wonder",
        caption:
          "Ride trained Abyssal Seahorses through sunlit amber kelp pillars teeming with reef rays and bioluminescent flora.",
      },
      {
        src: "/images/gallery/vashjir-sunken-ruins.jpg",
        title: "Sunken Highborne Colonnades",
        tag: "Ancient Ruins",
        caption:
          "Carved white-marble arches and rune-lit plazas preserved beneath the turquoise currents of the Shimmering Expanse.",
      },
      {
        src: "/images/tour/vashjir.webp",
        title: "Coral Canyons of the Great Sea",
        tag: "Panoramic Vista",
        caption:
          "Expansive submerged shelves where Earthen Ring air-currents keep our guided diving corridors clear and calm.",
      },
      {
        src: "/images/tour/vashjir-history.webp",
        title: "Highborne Monumental Heritage",
        tag: "Lore & History",
        caption:
          "Relics of Queen Azshara's coastal metropolis explored alongside seasoned underwater historians and submarine crews.",
      },
    ],
    zones: [
      {
        name: "Kelp'thar Forest",
        description:
          "Towering amber kelp canopies teeming with reef rays, sheltered caves, and the dramatic drop-off of the Lightless Reaches.",
      },
      {
        name: "Shimmering Expanse",
        description:
          "Sunken marble colonnades of ancient Vashj'ir and the living shell of Nespirah, complete with historian commentary on Highborne stonework.",
      },
      {
        name: "Abyssal Depths",
        description:
          "Guided deep-trench observation near the Abyssal Breach and ancient leviathan fossils from a reinforced observation hull.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Harbor Boarding & Enchanted Submersion",
        summary:
          "Depart Stormwind or Bladefist Bay aboard our stabilized diving galleon. Receive water-breathing blessings and test-ride your Abyssal Seahorse.",
        lodging: "Smuggler's Scar Air-Bubble Pavilion",
      },
      {
        day: 2,
        title: "Kelp'thar Canopy & Reef Safari",
        summary:
          "Drift through emerald kelp pillars, visit the wreck of the Vaesska, and dine on fire-seared reef lobster in a dry cavern dome.",
        lodging: "Smuggler's Scar Air-Bubble Pavilion",
      },
      {
        day: 3,
        title: "Ruins of Vashj'ir & Nespirah",
        summary:
          "Full-day architectural tour across the Shimmering Expanse with an Earthen Ring lorekeeper, followed by twilight lantern viewing.",
        lodging: "Silver Tide Hollow Suite",
      },
      {
        day: 4,
        title: "Abyssal Depths Submarine Charter",
        summary:
          "Board the Edgar Fish 'N' Sea research submarine to observe deep-sea bioluminescence and the perimeter of the Abyssal Maw.",
        lodging: "Silver Tide Hollow Suite",
      },
      {
        day: 5,
        title: "Ascent & Harbor Farewell",
        summary:
          "Leisurely morning pearl-market browse, controlled surface ascent, and return portal or gryphon transfer to your capital.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "Round-trip airship or portal transfer to departure port",
      "4 nights in pressurized underwater inns with hearthstone binding",
      "Abyssal Seahorse rental & Earthen Ring breathing charm",
      "Daily coastal meals and veteran naga-ward escort team",
    ],
    packingTips: [
      "Pack waterproof parchment scrolls if keeping a travel journal",
      "Lightweight cloaks dry fastest inside pressurized cave lodges",
      "No swimming skill required—Sea Legs enchantment handles currents",
    ],
    featured: true,
  },
  {
    slug: "kezan",
    name: "Isle of Kezan",
    continent: "The Maelstrom",
    continentKey: "maelstrom",
    regionLabel: "South Seas Tropical Archipelago",
    style: "luxury",
    styleLabel: "Luxury",
    factionSafety: "Neutral Charter",
    durationDays: 4,
    priceGold: 2110,
    rating: 4.8,
    reviewCount: 112,
    difficulty: "Relaxed",
    bestSeason: "Year-Round",
    nextDeparture: "Dec 18, 2026",
    spotsLeft: 6,
    image: "/images/tour/kezan.webp",
    secondaryImage: "/images/gallery/kezan-kajaro-spa.jpg",
    summary:
      "Palm-fringed volcanic beaches, chrome-plated goblin boulevards, Kaja'Cola lounges, and VIP access to Mount Kajaro overlooks.",
    description:
      "Nestled in the warm waters of the South Seas, Kezan is the flamboyant tropical homeland of the goblin trade cartels. Where volcanic thermal springs meet neon-lit boardwalks and mile-long coastal highways, Kezan delivers Azeroth's boldest resort getaway.",
    history: [
      "Built atop rich veins of kaja'mite ore beneath Mount Kajaro, Kezan transformed from a sleepy tropical island into the engineering and financial capital of the South Seas.",
      "Following Mount Kajaro's historic eruption, Bilgewater and Steamwheedle engineers reinforced the coastal resorts with volcanic heat shields, turning hot ash basins into luxury obsidian spas.",
      "TravelCraft's exclusive partnership with Trade Prince Gallywix grants our guests private skyway transfers and priority seating at the island's premier cabarets.",
    ],
    highlights: [
      "Chauffeured turbo-trike tour along the palm-lined coastal highway",
      "VIP terrace dinner overlooking Mount Kajaro's caldera",
      "Unlimited chilled Kaja'Cola Reserve at the Pleasure Palace spa",
      "Private goblin auction-house preview and duty-free souvenir vault",
    ],
    gallery: [
      {
        src: "/images/gallery/kezan-coastal-strip.jpg",
        title: "Bilgewater Coastal Boardwalk",
        tag: "Resort Promenade",
        caption:
          "Palm-lined piers, brass art-deco pavilions, and custom goblin roadsters cruising the golden South Seas bay at dusk.",
      },
      {
        src: "/images/gallery/kezan-kajaro-spa.jpg",
        title: "Mount Kajaro Thermal Terraces",
        tag: "Volcanic Spa",
        caption:
          "Obsidian-rimmed geothermal infinity pools steaming beneath Mount Kajaro's ridge with chilled Kaja'Cola service.",
      },
      {
        src: "/images/gallery/kezan-undermine-bazaar.jpg",
        title: "Undermine Upper Promenade",
        tag: "Underground Bazaar",
        caption:
          "Lantern-lit mezzanine galleries beneath the island showcasing goblin tinkering ateliers, jewelers, and rare curios.",
      },
      {
        src: "/images/tour/kezan.webp",
        title: "Tropical Caldera Coastline",
        tag: "Signature Vista",
        caption:
          "Sweeping island horizons where volcanic peaks drop straight into turquoise lagoons and private resort coves.",
      },
    ],
    zones: [
      {
        name: "Bilgewater Coastal Strip",
        description:
          "White-sand coves flanked by art-deco boardwalks, palm groves, and sunset jazz docks.",
      },
      {
        name: "Mount Kajaro Thermal Terraces",
        description:
          "Natural sulfur hot springs framed by basalt cliffs with panoramic views of the South Seas.",
      },
      {
        name: "Undermine Upper Promenade",
        description:
          "Guided mezzanine tour of the famous subterranean commerce tunnels, tinkering galleries, and jewel bazaars.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "South Seas Arrival & Boardwalk Reception",
        summary:
          "Touch down at the Bilgewater Sky-Dock by express zeppelin. Check in to your oceanfront suite and enjoy a firework welcome cocktail.",
        lodging: "Kaja'mite Grand Resort",
      },
      {
        day: 2,
        title: "Mount Kajaro Thermal Spas & Overlook",
        summary:
          "Morning geothermal soak followed by a private cable-car ascent to the volcanic observatory for a chef-prepared tasting menu.",
        lodging: "Kaja'mite Grand Resort",
      },
      {
        day: 3,
        title: "Undermine Bazaar & Casino Gala",
        summary:
          "Explore curated goblin engineering workshops by day and attend an exclusive black-tie evening gala with live Brass-Bot orchestra.",
        lodging: "Kaja'mite Grand Resort",
      },
      {
        day: 4,
        title: "Lagoon Leisure & Express Return",
        summary:
          "Relax on private palm beaches with complimentary watercraft rentals before your afternoon portal departure.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "First-class zeppelin transit from Ratchet or Booty Bay",
      "3 nights oceanfront resort suite with thermal spa entry",
      "Chauffeured turbo-trike island circuit",
      "Gala dinner pass and complimentary luggage porters",
    ],
    packingTips: [
      "Bring breathable linen attire and tinted engineering goggles for bright dunes",
      "Keep small gold denominations handy for boardwalk street vendors",
      "Evening gala recommends smart formalwear (cloak rentals available on site)",
    ],
    featured: true,
  },
  {
    slug: "nagrand",
    name: "Nagrand",
    continent: "Outland",
    continentKey: "outland",
    regionLabel: "Southwestern Outland Highlands",
    style: "scenic",
    styleLabel: "Scenic",
    factionSafety: "Cross-Faction Escort",
    durationDays: 6,
    priceGold: 4300,
    rating: 4.9,
    reviewCount: 204,
    difficulty: "Relaxed",
    bestSeason: "Eternal Spring",
    nextDeparture: "Jan 04, 2027",
    spotsLeft: 3,
    image: "/images/tour/nagrand.webp",
    secondaryImage: "/images/bg/nagrand.jpg",
    summary:
      "Drifting emerald sky-islands, crystalline waterfalls, and starlit savannahs in the last unscarred jewel of Outland.",
    description:
      "Suspended beneath luminous nebula skies, Nagrand is the tranquil emerald heart of Outland. Rolling grasslands dotted with floating waterfalls, grazing talbuks, and the ancient crystal mountain Oshu'gun create a horizon unlike anywhere on Azeroth.",
    history: [
      "Before Draenor's shattering, Nagrand served as the ancestral gathering plain of the orc clans and a sacred refuge for Draenei pilgrims drawn to the light of Oshu'gun.",
      "Remarkably spared the fel corruption that scarred neighboring Hellfire Peninsula, Nagrand's floating earth motes hang suspended over sapphire lakes in perpetual mild weather.",
      "Every TravelCraft Outland expedition travels via stabilized Shattrath City portals, skipping hazardous Hellfire checkpoints entirely.",
    ],
    highlights: [
      "Private sunset picnic atop a floating island waterfall",
      "Direct Shattrath City arcane portal transit (zero Dark Portal queues)",
      "Guided photography safari among wild clefthooves and talbuk herds",
      "VIP spectator balcony at the Laughing Skull Ring of Blood exhibition",
    ],
    gallery: [
      {
        src: "/images/gallery/nagrand-oshugun.jpg",
        title: "Oshu'gun Crystal Ridge",
        tag: "Sacred Landmark",
        caption:
          "The luminous diamond mountain rising over the southern savannah, glowing beneath Outland's swirling nebula sky.",
      },
      {
        src: "/images/gallery/nagrand-throne-elements.jpg",
        title: "Throne of the Elements",
        tag: "Elemental Sanctuary",
        caption:
          "Serene lakeside plateau where shimmering azure waters meet elemental monoliths and perpetual mild breezes.",
      },
      {
        src: "/images/tour/nagrand.webp",
        title: "Drifting Emerald Sky-Islands",
        tag: "Natural Wonder",
        caption:
          "Levitating earthen islets pouring crystal waterfalls into the plains below—visited by private flying mount.",
      },
      {
        src: "/images/bg/nagrand.jpg",
        title: "Highland Savannah Horizon",
        tag: "Panoramic Vista",
        caption:
          "Unscarred rolling grasslands where grazing talbuks and clefthooves roam beneath eternal Outland spring.",
      },
    ],
    zones: [
      {
        name: "Throne of the Elements",
        description:
          "Tranquil lakeside plateau where ancient elemental spirits converge beneath shimmering azure skies.",
      },
      {
        name: "Oshu'gun Crystal Ridge",
        description:
          "Towering diamond-bright vessel resting on the southern plains, illuminated dramatically at twilight.",
      },
      {
        name: "Halaa & Sky-Island Archipelagos",
        description:
          "Dramatic canyon mesas and levitating waterfalls reachable only via our private Wind Rider & Gryphon fleet.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Shattrath Portal Arrival & Savannah Transfer",
        summary:
          "Step through our VIP mage portal straight to Shattrath, then glide west by escorted mount to our Nagrand bluff lodge.",
        lodging: "Garadar Horizon Lodge",
      },
      {
        day: 2,
        title: "Throne of the Elements & Lake Cruise",
        summary:
          "Morning lakeside meditation and boat cruise across Elemental Plateau waters, followed by traditional open-fire feast.",
        lodging: "Garadar Horizon Lodge",
      },
      {
        day: 3,
        title: "Floating Islands Aerial Circuit",
        summary:
          "Soar between levitating waterfalls with our flight masters, pausing on a private floating plateau for lunch in the clouds.",
        lodging: "Telaar Cliffside Pavilion",
      },
      {
        day: 4,
        title: "Oshu'gun Pilgrimage & Stargazing",
        summary:
          "Explore the radiant crystal cliffs of Oshu'gun with an Aldor astronomer, culminating in Outland nebula telescope viewing.",
        lodging: "Telaar Cliffside Pavilion",
      },
      {
        day: 5,
        title: "Hemet Nesingwary Safari & Ring of Blood",
        summary:
          "Non-lethal wildlife sketching expedition across the savannah and VIP evening seats for friendly arena bouts.",
        lodging: "Telaar Cliffside Pavilion",
      },
      {
        day: 6,
        title: "Sunrise Over the Plains & Return Portal",
        summary:
          "Final breakfast overlooking the mist-filled canyons before direct return portal to your home capital.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "Direct Kirin Tor & Shattrath VIP portal passages",
      "5 nights in boutique highland lodges with panoramic balconies",
      "Private flying mount escort for all sky-island landings",
      "All regional meals, Outland travel permits, and astronomer guide",
    ],
    packingTips: [
      "Evenings at high elevation are crisp—pack a wool cloak or lined mantle",
      "Binoculars or spyglass highly recommended for floating island vistas",
      "Personal riding licenses not required; tandem mounts are included",
    ],
    featured: true,
  },
  {
    slug: "hyjal",
    name: "Mount Hyjal",
    continent: "Kalimdor",
    continentKey: "kalimdor",
    regionLabel: "Northern Kalimdor Alpine Summit",
    style: "heritage",
    styleLabel: "Heritage",
    factionSafety: "Neutral Charter",
    durationDays: 4,
    priceGold: 1500,
    rating: 4.6,
    reviewCount: 94,
    difficulty: "Moderate",
    bestSeason: "Summer to Autumn",
    nextDeparture: "Dec 22, 2026",
    spotsLeft: 7,
    image: "/images/tour/hyjal.webp",
    secondaryImage: "/images/bg/hero.jpg",
    summary:
      "Stand beneath the colossal boughs of Nordrassil, walk restored druidic sanctuaries, and breathe crisp alpine air above the clouds.",
    description:
      "Rising above the ancient forests of northern Kalimdor, Mount Hyjal crowns the world with the immortal World Tree, Nordrassil. Now peacefully restored by the Guardians of Hyjal, its emerald groves and snowy ridges offer unmatched serenity and millennia of living lore.",
    history: [
      "Planted over the second Well of Eternity after the War of the Ancients, Nordrassil anchored the night elves' harmony with the Emerald Dream for ten thousand years.",
      "Following the defeat of Ragnaros's incursion, Archdruid Malfurion Stormrage and the Cenarion Circle revitalized the scorched slopes into lush alpine meadows.",
      "TravelCraft maintains eco-certified permits with the Shrine of Aviana, ensuring respectful low-impact tours across every sacred grove.",
    ],
    highlights: [
      "Sunrise reflection walk along the waters beneath Nordrassil",
      "Guided botanical tour through the blooming Grove of Aessina",
      "Aviana's Shrine hippogryph flight over the cloud sea",
      "Evening herbal tea ceremony hosted by Cenarion lorekeepers",
    ],
    gallery: [
      {
        src: "/images/gallery/hyjal-nordrassil.jpg",
        title: "World Tree Nordrassil",
        tag: "Sacred Landmark",
        caption:
          "Colossal ancient boughs sheltering the tranquil waters of the second Well of Eternity high above the alpine clouds.",
      },
      {
        src: "/images/gallery/hyjal-aviana-shrine.jpg",
        title: "Shrine of Aviana Aerie",
        tag: "Flight Overlook",
        caption:
          "Carved treetop sanctuary perched along the snowy timberline, departure point for our peaceful hippogryph flights.",
      },
      {
        src: "/images/tour/hyjal.webp",
        title: "Restored Grove of Aessina",
        tag: "Natural Wonder",
        caption:
          "Sun-dappled meadows and ancient wisps thriving across the revitalized slopes tended by the Cenarion Circle.",
      },
      {
        src: "/images/bg/hero.jpg",
        title: "Northern Kalimdor Summit Vista",
        tag: "Panoramic Vista",
        caption:
          "Crisp golden-hour panoramas stretching from Hyjal's cedar ridges across the distant peaks of Winterspring.",
      },
    ],
    zones: [
      {
        name: "Nordrassil Summit",
        description:
          "The awe-inspiring World Tree towering over crystal springs with sweeping views across all of northern Kalimdor.",
      },
      {
        name: "Grove of Aessina",
        description:
          "A vibrant forest sanctuary brimming with ancient wisps, sunlit clearings, and wild alpine stag herds.",
      },
      {
        name: "Shrine of Aviana",
        description:
          "High-altitude aerie carved into living boughs, offering peaceful hippogryph flights above the timberline.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Moonglade Portal & Nordrassil Ascent",
        summary:
          "Arrive via serene Moonglade transit, settle into cedar summit cabins, and walk the glowing shoreline of the Well beneath Nordrassil.",
        lodging: "Nordrassil Cedar Sanctuary",
      },
      {
        day: 2,
        title: "Grove of Aessina & Ancient Lore Walk",
        summary:
          "Stroll restored forest trails with a Cenarion naturalist, learning how fire-scarred ridges bloomed anew.",
        lodging: "Nordrassil Cedar Sanctuary",
      },
      {
        day: 3,
        title: "Shrine of Aviana Flight & Sunset Ridge",
        summary:
          "Soar above alpine peaks on gentle hippogryphs and enjoy a warm starlight dinner overlooking Winterspring.",
        lodging: "Aviana Canopy Lodge",
      },
      {
        day: 4,
        title: "Dawn Meditation & Departure",
        summary:
          "Quiet morning tea overlooking the mist-draped canopy before your afternoon flight home.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "Moonglade & Hyjal shrine travel clearances",
      "3 nights in artisan timber lodges",
      "Guided hippogryph scenic flight",
      "Organic druidic cuisine and herbal elixir tastings",
    ],
    packingTips: [
      "Sturdy hiking boots for mossy stone paths",
      "Warm layered cloak for summit mornings",
      "Open flames are strictly prohibited in sacred groves; arcane lanterns provided",
    ],
    featured: true,
  },
  {
    slug: "tanaris",
    name: "Tanaris & Gadgetzan",
    continent: "Kalimdor",
    continentKey: "kalimdor",
    regionLabel: "Southern Kalimdor Desert Coast",
    style: "adventure",
    styleLabel: "Adventure",
    factionSafety: "Neutral Charter",
    durationDays: 3,
    priceGold: 1250,
    rating: 4.5,
    reviewCount: 83,
    difficulty: "Moderate",
    bestSeason: "Autumn to Spring",
    nextDeparture: "Dec 28, 2026",
    spotsLeft: 9,
    image: "/images/location/tanaris.webp",
    secondaryImage: "/images/location/tooga.jpg",
    summary:
      "Golden dunes, Bronze Dragonflight vistas at the Caverns of Time, coastal Gadgetzan markets, and desert dune-cruiser safaris.",
    description:
      "Sweeping golden sands meet the turquoise South Sea at Tanaris. From the bustling neutral trade hub of Gadgetzan to the awe-inspiring temporal spires of the Caverns of Time, Tanaris blends frontier adventure with classic goblin hospitality.",
    history: [
      "Once a lush jungle before the Sundering, Tanaris became an arid expanse home to ancient troll ruins in Zul'Farrak and the timeless vaults of the Bronze Dragonflight.",
      "When the Cataclysm brought the ocean directly to Gadgetzan's eastern gates, the Steamwheedle Cartel immediately constructed a thriving marina and seaside promenade.",
      "Our local Gadgetzan dispatch office coordinates safe dune convoys with zero sand-pirate interruptions.",
    ],
    highlights: [
      "Guided outer-vestibule tour of the Caverns of Time with Bronze historians",
      "Sunset dune-buggy convoy across the Sandsorrow Watch ridges",
      "Seaside spice market tasting at New Gadgetzan Marina",
      "Stargazing dinner camp beneath unpolluted desert skies",
    ],
    gallery: [
      {
        src: "/images/gallery/tanaris-caverns-time.jpg",
        title: "Caverns of Time Portal",
        tag: "Bronze Landmark",
        caption:
          "Monumental sandstone canyon archway revealing suspended antique hourglasses and the swirling bronze timeways.",
      },
      {
        src: "/images/gallery/tanaris-gadgetzan-marina.jpg",
        title: "New Gadgetzan Oasis Marina",
        tag: "Coastal Port",
        caption:
          "Where golden Tanaris dunes meet turquoise South Sea piers, silk bazaar tents, steamships, and moored airships.",
      },
      {
        src: "/images/location/tanaris.webp",
        title: "Sandsorrow Watch Dunes",
        tag: "Desert Horizon",
        caption:
          "Endless sun-sculpted sand ridges navigated by our escorted dune-buggy convoys before sunset lantern dinners.",
      },
      {
        src: "/images/location/tooga.jpg",
        title: "Desert Turtle Trail",
        tag: "Local Wildlife",
        caption:
          "Meet the beloved giant sand turtles of southern Tanaris along gentle coastal trails toward Lost Rigger Cove.",
      },
    ],
    zones: [
      {
        name: "Gadgetzan Marina & Bazaar",
        description:
          "Neutral goblin port famous for coastal seafood grills, engineering curiosities, and lively evening arenas.",
      },
      {
        name: "Caverns of Time",
        description:
          "Monolithic hourglass canyons guarded by the Bronze Dragonflight—an unmissable architectural marvel.",
      },
      {
        name: "Lost Rigger Cove",
        description:
          "Sun-bleached coastal cliffs and hidden sea caves overlooking crystal desert lagoons.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Gadgetzan Arrival & Harbor Spice Walk",
        summary:
          "Land at Gadgetzan Airfield, check in to our shaded oasis riad, and sample chilled cactus-apple cider along the marina.",
        lodging: "Steamwheedle Oasis Riad",
      },
      {
        day: 2,
        title: "Caverns of Time & Desert Dune Safari",
        summary:
          "Morning tour of the shimmering timeways promenade, followed by an exhilarating sunset dune cruise and lantern supper.",
        lodging: "Steamwheedle Oasis Riad",
      },
      {
        day: 3,
        title: "Coastal Lagoon & Return Flight",
        summary:
          "Morning swim off Lost Rigger Cove and farewell brunch before your midday wind-rider or zeppelin departure.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "Round-trip airship or flight path tickets to Gadgetzan",
      "2 nights in air-cooled oasis courtyard suites",
      "Guided Caverns of Time excursion & dune safari",
      "Unlimited chilled refreshments and desert sun-warding salve",
    ],
    packingTips: [
      "Wide-brimmed hat and sand-goggles (complimentary set included)",
      "Light breathable fabrics for midday, light shawl for cool desert nights",
      "Do not disturb sleeping sand turtles—our guides will point out safe photo spots",
    ],
    featured: false,
  },
  {
    slug: "stranglethorn",
    name: "Stranglethorn Vale",
    continent: "Eastern Kingdoms",
    continentKey: "eastern-kingdoms",
    regionLabel: "Southern Eastern Kingdoms Tropics",
    style: "adventure",
    styleLabel: "Adventure",
    factionSafety: "Neutral Charter",
    durationDays: 5,
    priceGold: 960,
    rating: 4.4,
    reviewCount: 167,
    difficulty: "Expedition",
    bestSeason: "Winter to Spring",
    nextDeparture: "Jan 10, 2027",
    spotsLeft: 5,
    image: "/images/tour/stranglethorn.webp",
    secondaryImage: "/images/location/booty-bay.jpg",
    summary:
      "Emerald rainforests, ancient Gurubashi stone ziggurats, the roaring Sundering whirlpool, and harbourside nights in Booty Bay.",
    description:
      "Stranglethorn Vale is the untamed tropical crown of the Eastern Kingdoms. Towering canopy trees shelter moss-covered Gurubashi ruins, while the legendary goblin port of Booty Bay glows with hanging lanterns above warm southern tides.",
    history: [
      "For centuries, the Gurubashi Empire raised monumental sandstone temples across the jungle basin, leaving behind intricate carvings that still echo with ancient magic.",
      "Split dramatically by the Sundering whirlpool, the Vale now spans Northern Stranglethorn's emerald rivers and the windswept beaches of the Cape of Stranglethorn.",
      "With Bruiser-backed neutral peace treaties in Booty Bay and licensed jungle trackers, TravelCraft lets travelers explore safely without losing the thrill of discovery.",
    ],
    highlights: [
      "Aerial flyover above the roaring Sundering ocean whirlpool",
      "Harborfront balcony rooms at the Salty Sailor Tavern in Booty Bay",
      "Guided archaeology trek to Bal'lal and Zul'Kunda ruins",
      "Private sunset schooner cruise around Jaguero Isle",
    ],
    gallery: [
      {
        src: "/images/gallery/stranglethorn-gurubashi.jpg",
        title: "Ancient Gurubashi Ziggurats",
        tag: "Ancient Ruins",
        caption:
          "Moss-draped sandstone step-temples and carved troll monoliths towering beside turquoise jungle waterfalls.",
      },
      {
        src: "/images/gallery/stranglethorn-whirlpool.jpg",
        title: "The Sundering Ocean Vortex",
        tag: "Natural Wonder",
        caption:
          "Colossal emerald maelstrom splitting Stranglethorn's cliffs—admired from safe overlooks and aerial flyovers.",
      },
      {
        src: "/images/location/booty-bay.jpg",
        title: "Booty Bay Lantern Harbor",
        tag: "Coastal Port",
        caption:
          "Tiered wooden docks, hanging tavern lanterns, and bustling neutral markets watching over the warm Cape cove.",
      },
      {
        src: "/images/tour/stranglethorn.webp",
        title: "Emerald Rainforest Canopy",
        tag: "Tropical Vista",
        caption:
          "Vine-woven jungle passes and river valleys patrolled by licensed rangers for thrilling yet safe exploration.",
      },
    ],
    zones: [
      {
        name: "Booty Bay",
        description:
          "Multi-tiered seaside port framed by the colossal goblin statue, famed for spiced rum, fresh catch, and vibrant night markets.",
      },
      {
        name: "Northern Jungle Canopy",
        description:
          "Misty waterfalls, vine-draped bridges, and panoramic river overlooks teeming with exotic birdlife.",
      },
      {
        name: "The Sundering Overlook",
        description:
          "Dramatic coastal vantage point watching emerald ocean currents spiral into a roaring abyss.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Booty Bay Harbor Check-In",
        summary:
          "Arrive by Ratchet ferry or gryphon line, settle into harborview quarters, and dine on freshly grilled stranglethorn snapper.",
        lodging: "Salty Sailor Harbor Suites",
      },
      {
        day: 2,
        title: "Gurubashi Ruins & Jungle Trackers",
        summary:
          "Guided archaeological walk through mossy stone plazas with our veteran ranger escort and rainforest canopy lunch.",
        lodging: "Salty Sailor Harbor Suites",
      },
      {
        day: 3,
        title: "The Sundering Aerial Excursion",
        summary:
          "Take flight over the dramatic whirlpool rift before relaxing on the sandy coves of Crystalvein Beach.",
        lodging: "Cape Palms Eco-Lodge",
      },
      {
        day: 4,
        title: "Schooner Cruise & Fishing Tournament",
        summary:
          "Sail calm tropical bays with local captains, try friendly reef angling, and celebrate with a beachside bonfire.",
        lodging: "Cape Palms Eco-Lodge",
      },
      {
        day: 5,
        title: "Harbor Market & Departure",
        summary:
          "Pick up tropical spices and carved souvenirs along the upper docks before your afternoon return transfer.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "4 nights in harborfront and beachfront lodges",
      "Licensed armed jungle tracker escort on all inland trails",
      "Sundering whirlpool scenic flight and sunset schooner sail",
      "All breakfasts, trail lunches, and Booty Bay welcome feast",
    ],
    packingTips: [
      "Pack rain-repellent cloak for sudden afternoon jungle showers",
      "Bring comfortable trail boots and tropical insect-ward incense",
      "Keep shiny trinkets tucked away near mischievous harbor monkeys",
    ],
    featured: false,
  },
  {
    slug: "thunder-bluff",
    name: "Thunder Bluff & Mulgore",
    continent: "Kalimdor",
    continentKey: "kalimdor",
    regionLabel: "Central Kalimdor High Mesas",
    style: "scenic",
    styleLabel: "Scenic",
    factionSafety: "Cross-Faction Escort",
    durationDays: 3,
    priceGold: 1180,
    rating: 4.8,
    reviewCount: 129,
    difficulty: "Relaxed",
    bestSeason: "Spring to Autumn",
    nextDeparture: "Jan 09, 2027",
    spotsLeft: 8,
    image: "/images/bg/thunder2.jpg",
    secondaryImage: "/images/bg/thunder.jpg",
    summary:
      "Soar across sun-drenched mesas, cross wooden sky-bridges at sunset, and unwind beside the peaceful lakes of Mulgore.",
    description:
      "Crowning four towering limestone mesas above the emerald grasslands of Mulgore, Thunder Bluff offers some of the finest panoramic horizons in all of Kalimdor. Swaying rope bridges, warm campfires, and gentle plains breezes define this restorative retreat.",
    history: [
      "Founded by High Chieftain Cairne Bloodhoof as a permanent sanctuary for the nomadic tauren tribes, Thunder Bluff was crafted in harmony with the wind and sky.",
      "Its elevated mesas—Spirit Rise, Elder Rise, and Hunter Rise—each showcase distinctive artisan crafts, ancestral storytelling, and sweeping plains vistas.",
      "TravelCraft holds diplomatic visitor passes allowing neutral and cross-faction travelers to experience Mulgore's famed hospitality in complete peace.",
    ],
    highlights: [
      "Golden-hour wind-rider glide circling all four mesas",
      "Artisan leatherworking and herb-blending workshop at Bloodhoof Village",
      "Fireside storytelling evening on Elder Rise beneath clear plains stars",
      "Scenic lakeside breakfast overlooking Stonebull Lake",
    ],
    gallery: [
      {
        src: "/images/gallery/thunder-sky-bridges.jpg",
        title: "High Mesa Sky-Bridges",
        tag: "Iconic Architecture",
        caption:
          "Suspended timber-and-rope walkways adorned with carved totems linking Thunder Bluff's mesas above morning clouds.",
      },
      {
        src: "/images/gallery/thunder-bloodhoof-lake.jpg",
        title: "Bloodhoof Village & Stonebull Lake",
        tag: "Pastoral Valley",
        caption:
          "Painted tauren canvas lodges glowing warmly beside reflective prairie waters and wildflower-strewn Mulgore meadows.",
      },
      {
        src: "/images/bg/thunder2.jpg",
        title: "Spirit Rise & Totem Bluffs",
        tag: "Panoramic Vista",
        caption:
          "Towering red-rock mesas crowned with windmills and open-air lodges catching crisp central Kalimdor breezes.",
      },
      {
        src: "/images/bg/thunder.jpg",
        title: "Mulgore Sunset Horizon",
        tag: "Golden Hour",
        caption:
          "Wide emerald steppes turning amber at dusk—the signature view from our golden-hour wind-rider flight circuit.",
      },
    ],
    zones: [
      {
        name: "Spirit Rise & Ancestral Pools",
        description:
          "Quiet cliffside ponds framed by carved totems and aromatic cedar smoke, ideal for morning reflection.",
      },
      {
        name: "Bloodhoof Village",
        description:
          "Lakeside pastoral village set in Mulgore's rolling green valley, renowned for warm spice bread and crafts.",
      },
      {
        name: "The High Sky-Bridges",
        description:
          "Suspended timber walkways linking the mesas high above drifting morning clouds.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Mesa Lift Arrival & Sunset Bridges",
        summary:
          "Ascend the great wooden lifts into Thunder Bluff, settle into woven-canvas sky lodges, and stroll the glowing bridges at dusk.",
        lodging: "High Mesa Pavilion",
      },
      {
        day: 2,
        title: "Mulgore Valley & Wind-Rider Flight",
        summary:
          "Descend to Stonebull Lake for a guided prairie walk and craft workshop, returning skyward for an exhilarating sunset flight.",
        lodging: "High Mesa Pavilion",
      },
      {
        day: 3,
        title: "Sunrise Tea & Valley Departure",
        summary:
          "Watch dawn paint the plains gold from Spirit Rise before your mid-morning zeppelin transfer.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "Diplomatic Mulgore visitor clearance and escort",
      "2 nights in luxury insulated mesa lodges",
      "Guided Wind-Rider scenic circuit over the plains",
      "All regional tauren culinary tastings and craft workshop",
    ],
    packingTips: [
      "Windproof jacket recommended for high mesa evenings",
      "Comfortable walking shoes for valley meadows and bridge strolls",
      "Respect quiet hours around the Spirit Rise pools",
    ],
    featured: false,
  },
  {
    slug: "scarlet-enclave",
    name: "Tirisfal & Scarlet Heritage",
    continent: "Eastern Kingdoms",
    continentKey: "eastern-kingdoms",
    regionLabel: "Northern Lordaeron Autumn Highlands",
    style: "heritage",
    styleLabel: "Heritage",
    factionSafety: "Cross-Faction Escort",
    durationDays: 3,
    priceGold: 1340,
    rating: 4.6,
    reviewCount: 78,
    difficulty: "Relaxed",
    bestSeason: "Autumn",
    nextDeparture: "Jan 16, 2027",
    spotsLeft: 6,
    image: "/images/location/scarlet1.jpg",
    secondaryImage: "/images/location/scarlet2.jpg",
    summary:
      "Gothic cathedral spires, amber autumn woods, historic Lordaeron architecture, and candlelit abbey dinners.",
    description:
      "Draped in eternal amber twilight, the historic northern highlands of Tirisfal showcase Lordaeron's finest medieval stonework. Explore restored monastery cloisters, stained-glass libraries, and misty forest lanes with veteran historians.",
    history: [
      "Once a beacon of scholarship and architecture for the Kingdom of Lordaeron, the Scarlet Monastery complex preserves vaulted courtyards, bell towers, and illuminated manuscripts.",
      "Following peace initiatives led by the Argent Crusade, select cathedral wings and surrounding autumn estates opened for guided architectural heritage tours.",
      "Our private lantern-lit evening access lets guests admire the stained-glass nave without crowds.",
    ],
    highlights: [
      "After-hours candlelit tour of the Grand Cathedral & Library archives",
      "Guided autumn carriage drive across Whispering Forest overlooks",
      "Historic Lordaeron vintage cellar tasting in a restored stone manor",
      "Argent Crusade architectural historian accompanying every group",
    ],
    gallery: [
      {
        src: "/images/gallery/scarlet-cathedral-cloister.jpg",
        title: "Cathedral Cloister Courtyard",
        tag: "Gothic Landmark",
        caption:
          "Red-tiled spires, vaulted stone arcades, and the central marble fountain glowing softly in autumn twilight.",
      },
      {
        src: "/images/gallery/scarlet-library-hall.jpg",
        title: "The Illuminated Library Hall",
        tag: "Historic Archive",
        caption:
          "Towering dark-oak bookshelves and ruby stained-glass windows housing rare chronicles of the Seven Kingdoms.",
      },
      {
        src: "/images/location/scarlet1.jpg",
        title: "Crimson Spires of Tirisfal",
        tag: "Architectural Vista",
        caption:
          "Restored Lordaeron masonry rising above misty northern hills, accessed via private after-hours heritage passes.",
      },
      {
        src: "/images/location/scarlet2.jpg",
        title: "Autumn Abbey Precincts",
        tag: "Twilight Walk",
        caption:
          "Lantern-lit courtyards and cobbled promenades explored alongside Argent Crusade architectural historians.",
      },
    ],
    zones: [
      {
        name: "Monastery Cloisters & Courtyard",
        description:
          "Symmetric red-tiled roofs, carved marble fountains, and vaulted arcades glowing under autumn lanterns.",
      },
      {
        name: "The Illuminated Library",
        description:
          "Centuries-old oak shelves housing rare histories of the Seven Kingdoms and restored tapestries.",
      },
      {
        name: "Whispering Forest Glades",
        description:
          "Quiet silver-barked woods carpeted in amber foliage overlooking the tranquil northern coast.",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Northern Arrival & Candlelit Manor Supper",
        summary:
          "Arrive via escorted airship at our countryside stone estate, followed by a roaring hearth welcome supper.",
        lodging: "Lordaeron Crest Manor",
      },
      {
        day: 2,
        title: "Monastery Cloisters & Archive Tour",
        summary:
          "Full-day architectural exploration of the courtyards, bell tower, and rare manuscript galleries with private twilight entry.",
        lodging: "Lordaeron Crest Manor",
      },
      {
        day: 3,
        title: "Whispering Forest Drive & Departure",
        summary:
          "Scenic morning carriage ride through amber woodlands and farewell brunch before return portal transit.",
        lodging: "Return Transfer Included",
      },
    ],
    included: [
      "Argent Crusade site passes and escorted transport",
      "2 nights in restored northern manor suites",
      "Private after-hours cathedral & library entry",
      "All hearthside meals and heritage cellar tasting",
    ],
    packingTips: [
      "Bring a warm wool coat and scarf for crisp northern evenings",
      "Quiet soft-soled shoes appreciated inside library halls",
      "No flash-arcane lighting permitted near antique tapestries",
    ],
    featured: false,
  },
];

export function formatGold(amount: number): string {
  return `${amount.toLocaleString("en-US")} g`;
}

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

export function getToursByContinent(continent: string): Tour[] {
  if (!continent || continent === "all") return tours;
  return tours.filter((tour) => tour.continentKey === continent);
}

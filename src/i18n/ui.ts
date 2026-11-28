export type Locale = "en" | "ru";

export function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const trimmed = path.replace(/\/+$/, "");
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function getLocalePath(currentPath: string, targetLang: Locale): string {
  const clean = normalizePath(currentPath);
  const stripped =
    clean === "/ru"
      ? "/"
      : clean.startsWith("/ru/")
        ? clean.slice(3) || "/"
        : clean;

  if (targetLang === "en") {
    return stripped;
  }
  return stripped === "/" ? "/ru" : `/ru${stripped}`;
}

export function localizeHref(href: string, lang: Locale): string {
  if (!href.startsWith("/")) return href;
  return getLocalePath(href, lang);
}

export function formatGold(amount: number, lang: Locale = "en"): string {
  if (lang === "ru") {
    return `${amount.toLocaleString("ru-RU")} з.`;
  }
  return `${amount.toLocaleString("en-US")} g`;
}

export function formatDays(days: number, lang: Locale = "en"): string {
  if (lang === "en") {
    return `${days} ${days === 1 ? "Day" : "Days"}`;
  }
  const mod10 = days % 10;
  const mod100 = days % 100;
  if (mod10 === 1 && mod100 !== 11) return `${days} день`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${days} дня`;
  }
  return `${days} дней`;
}

export const ui = {
  en: {
    meta: {
      homeTitle: "TravelCraft — Book a tour across Azeroth and Outland",
      homeDescription:
        "Explore Azeroth from a bird's-eye view aboard Steamwheedle zeppelins, curated Hearthstone inns, and cross-faction expeditions.",
      toursTitle: "All Tours & Expeditions — TravelCraft",
      toursDescription:
        "Browse all 8 Azeroth and Outland expeditions with region filters, travel styles, gold fares, and instant reservation.",
      specialsTitle: "Special Directions & Seasonal Packages — TravelCraft",
      specialsDescription:
        "Exclusive Darkmoon Faire VIP passes, Booty Bay yacht regattas, Barrens safaris, and flagship intercontinental airship voyages.",
      aboutTitle: "About TravelCraft — Azeroth's Neutral Travel Agency",
      aboutDescription:
        "Meet Trade Prince Jastor Gallywix, our neutral port offices, and the guild behind Azeroth's premier airship and inn expeditions.",
      tourTitleSuffix: "TravelCraft Expedition",
    },
    nav: {
      home: "Home",
      tours: "Tours",
      specials: "Specials",
      about: "About",
      bookCta: "Book a Tour",
      primaryAria: "Primary navigation",
      mobileAria: "Mobile navigation",
      mobileMenuAria: "Mobile menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      langSwitcherAria: "Language switcher",
    },
    home: {
      heroSubtitle: "Discover Your",
      heroTitle: "Favorite Place",
      heroAlt: "Panoramic Azeroth mountain vista at sunset",
      heroText:
        "Book a guided expedition across Azeroth and Outland aboard Steamwheedle zeppelins, curated Hearthstone inns, and neutral cross-faction charters.",
      heroCta: "Explore All Tours",
      servicesTitle: "We Offer Best Services",
      servicesSubtitle: "May I be of service?",
      dramaticTitle: "Our Dramatic Azeroth Destinations",
      dramaticSubtitle: "Looking for something special?",
      dramaticAlt: "Booty Bay harbor in Stranglethorn Vale",
      dramaticP1:
        "Greetings, citizens of Azeroth! Step beyond faction borders without leaving comfort behind and explore the most dramatic coastlines, ancient ruins, and mountain sanctuaries in the realm.",
      dramaticP2:
        "Sail lantern-lit southern harbors in Booty Bay, ride trained Abyssal Seahorses through sunken Highborne plazas in Vashj'ir, or enjoy sunset banquets above Mount Kajaro.",
      dramaticCta: "View Specials",
      trendingTitle: "Our Trending Tours",
      trendingSubtitle: "I got the best deals anywhere",
      trendingCta: "View All 8 Destinations",
      bannerTitle: "Make Your Next Holiday Legendary",
      bannerSubtitle: "Let's chart your voyage",
      bannerCta: "Book a Tour",
      flightsTitle: "Best Sightseeing Flights",
      flightsSubtitle: "I got what you need!",
      flightsAlt: "Thunder Bluff high mesas above Mulgore",
      flightsP1:
        "We offer curated aerial routes that reveal Azeroth from a bird's-eye view — from the suspended wooden sky-bridges of Thunder Bluff to the floating emerald waterfalls of Nagrand.",
      flightsP2:
        "Every flight departs from neutral corridors with seasoned flight masters, panoramic zeppelin lounges, and optional Kirin Tor VIP portals.",
      flightsCta: "Browse Routes",
      fleetTitle: "Our Fleet & Hearthstone Lodges",
      fleetSubtitle: "Travel in comfort across every realm",
      testimonialsTitle: "See What Our Clients Say About Us",
      testimonialsSubtitle: "Greetings, traveler",
      faqTitle: "Frequently Asked Questions",
      faqSubtitle: "You've sure got a lot of questions",
    },
    toursPage: {
      heroSubtitle: "Do not loiter",
      heroTitle: "Travel With Us",
      heroText:
        "Filter all eight destinations across Eastern Kingdoms, Kalimdor, Outland, and The Maelstrom.",
      heroAlt: "Floating emerald sky-islands of Nagrand",
      catalogTitle: "Our Tours",
      catalogSubtitle: "If you can make it here, you can make it anywhere.",
      bannerTitle: "Darkmoon Faire VIP & Seasonal Deals",
      bannerSubtitle: "Looking for something exclusive?",
      bannerCta: "View Specials",
    },
    tourCard: {
      startsFrom: "Starts from",
      details: "Details",
      book: "Book Tour",
      landscapeSuffix: "landscape",
    },
    catalog: {
      regionTabsAria: "Filter tours by continent",
      showingPrefix: "Showing",
      showingSuffix: "expeditions",
      searchLabel: "Search Destination",
      searchPlaceholder: "Nagrand, Vashj'ir, Booty Bay...",
      styleLabel: "Travel Style",
      sortLabel: "Sort By",
      sortFeatured: "Featured Order",
      sortPriceAsc: "Gold: Low to High",
      sortPriceDesc: "Gold: High to Low",
      sortRatingDesc: "Highest Rated",
      reset: "Reset",
      emptyTitle: "No expeditions match your filters",
      emptyBody:
        "Try clearing your search or switching regions to see all available Azeroth and Outland departures.",
      showAll: "Show All Tours",
    },
    tourDetail: {
      bookPrefix: "Book",
      historyTitle: "History & Expedition Brief",
      historicalAltSuffix: "historical vista",
      startsFrom: "Starts from",
      seatsOpen: "seats open",
      paceSuffix: "Pace",
      ratingLabel: "Rating",
      reserveSeats: "Reserve Seats",
      shareRoute: "Share Route",
      linkCopied: "Link Copied",
      mapTitle: "Location & Sea Chart",
      mapSubtitle: "Charted safe corridors",
      mapAltPrefix: "Map of",
      mapLeadPrefix: "All TravelCraft expeditions into",
      mapLeadSuffix:
        "follow verified neutral routes cleared by local guides and flight masters.",
      highlightLabel: "Expedition Highlight",
      galleryTitle: "Location Photo Gallery",
      gallerySubtitle: "Landmarks, panoramas, and signature sights along the route",
      galleryOpenAria: "Open full view:",
      galleryCloseAria: "Close photo lightbox",
      galleryPrevAria: "Previous photograph",
      galleryNextAria: "Next photograph",
      galleryViewLabel: "Inspect",
      zonesTitle: "Zones & Landmarks",
      zonesSubtitle: "You ever need anything, you know where to find me.",
      itineraryTitlePrefix: "Day-by-Day",
      itineraryTitleSuffix: "Itinerary",
      itinerarySubtitle: "Every stop planned from boarding to hearthstone return",
      dayPrefix: "Day",
      includedTitle: "What Is Included & Packing Tips",
      includedSubtitle: "Travel light, arrive prepared",
      includedHeading: "Included in Your Fare",
      packingHeading: "Packing & Safety Advisory",
      relatedTitle: "More Expeditions Across Azeroth",
      relatedSubtitle: "Where will your next journey lead?",
    },
    specialsPage: {
      heroSubtitle: "Making a special purchase?",
      heroTitle: "Our Special Directions",
      heroText:
        "Limited-seat seasonal galas, pirate regattas, and flagship sky-liner voyages with exclusive savings.",
      heroAlt: "Stranglethorn coastal cliffs at dusk",
      sectionTitle: "Seasonal Expeditions & Limited Offers",
      sectionSubtitle: "Time is money, friend — grab these seats before departure",
      savePrefix: "Save",
      seatsLeft: "seats left",
      bookSpecial: "Book Special",
      charterTitle: "Guild & Raid Charters",
      charterSubtitle: "Bringing the whole party?",
    },
    aboutPage: {
      heroSubtitle: "How about we make a deal?",
      heroTitle: "About Us",
      heroText:
        "Founded under Steamwheedle Neutral Law to make every horizon of Azeroth and Outland welcoming and unforgettable.",
      heroAlt: "Sunset over the mesas of Kalimdor",
      founderTitle: "Where the Journey Begins",
      founderSubtitle: "I never cover up the things I'm proud of",
      founderAlt: "Portrait of Jastor Gallywix",
      founderP1:
        "Greetings, dear inhabitants of Azeroth! I am Jastor Gallywix, renowned businessman and chief patron of the largest neutral travel agency in the world.",
      founderP2:
        "Whether you dream of admiring the sunlit spires of Stormwind, sailing the glowing coves of Booty Bay, or strolling the ancient trails of Elwynn Forest and Mount Hyjal, our crews arrange every inn reservation, airship berth, and escorted transfer.",
      founderP3:
        "We cannot control the occasional grumpy dragon—that is what our Storm Protection clause is for—but we guarantee fair gold rates, spotless suites, and stories worth retelling at your tavern.",
      founderSign: "— Jastor Gallywix",
      sightseeingTitle: "We Provide the Best Sightseeing Tours",
      sightseeingSubtitle: "What is your wish?",
      sightseeingAlt: "Traveler riding a giant desert turtle across Tanaris",
      sightseeingP1:
        "Immerse yourself in magic, grand architecture, and peaceful landscapes without worrying about faction checkpoints or broken flight paths.",
      sightseeingP2:
        "Over 14,200 travelers crossed Azeroth and Outland with our flight masters in 2025 with a 99.4% on-time departure record across 14 active airship corridors.",
      sightseeingCta: "Explore Specials",
      officesTitle: "Our Neutral Port Offices",
      officesSubtitle: "Visit our counters across Azeroth",
      contactTitle: "Contact Our Dispatch Desk",
      contactSubtitle: "Need a custom itinerary?",
    },
    fleet: {
      tabsAria: "Fleet and lodging classes",
      includedFare: "Included in Base Fare",
      upgradeLabel: "Upgrade:",
    },
    booking: {
      eyebrow: "Steamwheedle Charter Desk",
      titleReserve: "Reserve Your Expedition",
      titleConfirmed: "Boarding Pass Issued",
      closeAria: "Close booking dialog",
      chooseAnother: "Choose another tour",
      destinationLabel: "Destination",
      dateLabel: "Departure Date",
      travelersLabel: "Travelers (1–10)",
      transitLabel: "Transit Class",
      transitZeppelin: "Zeppelin Liner (Included)",
      transitGryphon: "Gryphon / Wyvern Express (+220 g)",
      transitPortal: "Kirin Tor VIP Portal (+480 g)",
      innLabel: "Hearthstone Lodge",
      innStandard: "Standard Inn Room (Included)",
      innSuperior: "Superior Vista Room (+340 g)",
      innRoyal: "Royal Penthouse Suite (+680 g)",
      nameLabel: "Traveler Name",
      namePlaceholder: "e.g. Jaina or Thrall",
      factionLabel: "Faction Charter",
      factionNeutral: "Neutral / Cross-Faction",
      factionAlliance: "Alliance",
      factionHorde: "Horde",
      emailLabel: "Contact Email",
      emailPlaceholder: "traveler@dalaran.mail",
      insuranceText:
        "Add Cataclysm & Dragon Storm Protection (+140 g / guest) — 100% gold refund for elemental route closures.",
      summaryTitle: "Fare Summary",
      policyBtn: "Gold Policy",
      policyTitle: "Zero Upfront Gold Deposit",
      policyBody:
        "Seats lock immediately upon confirmation. Gold is settled at check-in in Booty Bay, Gadgetzan, Stormwind, or Orgrimmar. Parties of 5+ receive 10% off automatically.",
      lineRoute: "Route",
      lineBaseFare: "Base Fare / Guest",
      lineTransit: "Transit Upgrade",
      lineInn: "Inn Upgrade",
      lineInsurance: "Storm Protection",
      lineInsuranceValue: "+140 g",
      lineParty: "Party Size",
      lineGroupDiscount: "Group Charter",
      totalGold: "Total Gold",
      submitBtn: "Confirm Reservation",
      refLabel: "Boarding Reference",
      copyCode: "Copy Code",
      copied: "Copied",
      confirmedPrefix: "Manifest confirmed for",
      confirmedDeparting: "departing",
      confirmedDispatched: "Your boarding pass has been dispatched to",
      settlementPrefix: "Settlement at",
      settlementSuffix: "Desk",
      doneBtn: "Done",
      travelerUnit: "traveler(s)",
      defaultExpedition: "Azeroth Expedition",
      errName: "Please enter your traveler name.",
      errEmail: "Please enter a valid contact email.",
      errDate: "Please select a departure date.",
    },
    inquiry: {
      title: "Private Guild Charters & Custom Routes",
      subtitle: "Traveling with a raid group?",
      lead: "Request a dedicated airship, Darkmoon Faire banquet, or bespoke cross-continent expedition for 8 to 25 adventurers.",
      nameLabel: "Your Name or Guild Title",
      namePlaceholder: "e.g. Bolvar Fordragon",
      emailLabel: "Email Address",
      emailPlaceholder: "guild@dalaran.mail",
      groupLabel: "Party Size",
      groups: [
        { value: "2-4 (Private Party)", label: "2–4 Travelers (Private Party)" },
        { value: "5-9 (Dungeon Group)", label: "5–9 Travelers (Dungeon Group)" },
        { value: "10-15 (Raid Group)", label: "10–15 Travelers (Raid Group)" },
        { value: "16-25 (Full Guild Charter)", label: "16–25 Travelers (Guild Charter)" },
      ],
      regionLabel: "Preferred Region",
      regions: [
        { value: "Custom Multi-Zone Circuit", label: "Custom Multi-Zone Circuit" },
        { value: "Eastern Kingdoms", label: "Eastern Kingdoms" },
        { value: "Kalimdor", label: "Kalimdor" },
        { value: "Outland", label: "Outland" },
        { value: "The Maelstrom", label: "The Maelstrom" },
      ],
      notesLabel: "Expedition Notes & Preferred Dates",
      notesPlaceholder:
        "Share preferred departure dates, capital pickup points, or special requests...",
      note: "Guild charters of 8+ travelers receive 15% airship savings.",
      submitBtn: "Send Charter Request",
      successTitle: "Charter Request Received",
      successP1: "Thank you,",
      successP2: "Our Dalaran dispatchers will send a custom gold quote for your",
      successP3: "voyage to",
      anotherBtn: "Send Another Inquiry",
      errName: "Please enter your name or guild title.",
      errEmail: "Please enter a valid email address.",
      errMessage: "Tell us a bit more about your preferred dates or route.",
    },
    footer: {
      desc: "Azeroth's neutral charter agency for passenger zeppelins, curated Hearthstone inns, and escorted cross-faction voyages.",
      hubs: "Dispatch Hubs: Booty Bay · Gadgetzan · Dalaran",
      destinations: "Destinations",
      navigation: "Navigation",
      allTours: "All Tours",
      aboutUs: "About Us",
      dispatches: "Airship Dispatches",
      dispatchesDesc:
        "Receive seasonal route schedules and Darkmoon Faire VIP announcements.",
      emailSr: "Email address",
      emailPlaceholder: "traveler@dalaran.mail",
      subscribe: "Subscribe",
      subscribed:
        "Registered — courier ravens will notify you of the next departure.",
      errEmail: "Enter a valid email address.",
      copyright: "2026 © TravelCraft Co. · Steamwheedle Neutral Charter",
      tagline: "Fan-crafted World of Warcraft travel agency showcase.",
    },
  },
  ru: {
    meta: {
      homeTitle: "TravelCraft — Туры и экспедиции по Азероту и Запределью",
      homeDescription:
        "Откройте Азерот с высоты птичьего полёта: дирижабли Картеля Хитрой Шестерёнки, проверенные таверны с камнем возвращения и межфракционные экспедиции.",
      toursTitle: "Все туры и экспедиции — TravelCraft",
      toursDescription:
        "Каталог всех 8 экспедиций по Азероту и Запределью с фильтрами по континентам, стилю отдыха, ценами в золоте и мгновенным бронированием.",
      specialsTitle: "Особые направления и сезонные акции — TravelCraft",
      specialsDescription:
        "Эксклюзивные VIP-пропуска на Ярмарку Новолуния, пиратская регата в Пиратской Бухте, сафари по Степям и большой круиз на дирижаблях.",
      aboutTitle: "О компании TravelCraft — Нейтральное турагентство Азерота",
      aboutDescription:
        "Узнайте больше о торговом принце Джасторе Галливиксе, наших нейтральных портах и команде, создающей лучшие путешествия по Азероту.",
      tourTitleSuffix: "Экспедиция TravelCraft",
    },
    nav: {
      home: "Главная",
      tours: "Туры",
      specials: "Спецпредложения",
      about: "О нас",
      bookCta: "Забронировать",
      primaryAria: "Основная навигация",
      mobileAria: "Мобильная навигация",
      mobileMenuAria: "Мобильное меню",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      langSwitcherAria: "Переключение языка",
    },
    home: {
      heroSubtitle: "Откройте своё",
      heroTitle: "Любимое место",
      heroAlt: "Панорамный горный закат над просторами Азерота",
      heroText:
        "Бронируйте авторские экспедиции по Азероту и Запределью на дирижаблях Картеля Хитрой Шестерёнки, с лучшими тавернами и межфракционным сопровождением.",
      heroCta: "Смотреть все туры",
      servicesTitle: "Наш сервис высшего класса",
      servicesSubtitle: "Чем могу служить?",
      dramaticTitle: "Захватывающие края Азерота",
      dramaticSubtitle: "Ищете нечто особенное?",
      dramaticAlt: "Гавань Пиратской Бухты в Тернистой долине",
      dramaticP1:
        "Приветствуем, жители Азерота! Пересекайте границы фракций без утраты комфорта и открывайте самые живописные побережья, древние руины и горные святилища мира.",
      dramaticP2:
        "Отправляйтесь в озарённую фонарями гавань Пиратской Бухты, оседлайте морских коньков среди затонувших площадей Вайш'ира или поужинайте на закате у вершины горы Каджаро.",
      dramaticCta: "Особые предложения",
      trendingTitle: "Популярные маршруты",
      trendingSubtitle: "У меня лучшие предложения во всём мире",
      trendingCta: "Все 8 направлений",
      bannerTitle: "Сделайте следующий отпуск легендарным",
      bannerSubtitle: "Проложим ваш маршрут",
      bannerCta: "Забронировать тур",
      flightsTitle: "Лучшие обзорные перелёты",
      flightsSubtitle: "У меня есть то, что вам нужно!",
      flightsAlt: "Высокие утёсы Громового Утёса над Мулгором",
      flightsP1:
        "Мы составляем воздушные маршруты, открывающие Азерот с высоты птичьего полёта — от подвесных деревянных мостов Громового Утёса до парящих изумрудных водопадов Награнда.",
      flightsP2:
        "Каждый рейс стартует из нейтральных коридоров с опытными распорядителями полётов, панорамными салонами дирижаблей и VIP-порталами Кирин-Тора.",
      flightsCta: "Выбрать маршрут",
      fleetTitle: "Наш флот и таверны с камнем возвращения",
      fleetSubtitle: "Путешествуйте с комфортом по любому краю",
      testimonialsTitle: "Отзывы наших путешественников",
      testimonialsSubtitle: "Приветствую, путник",
      faqTitle: "Частые вопросы",
      faqSubtitle: "Ого, сколько у вас вопросов",
    },
    toursPage: {
      heroSubtitle: "Не задерживайтесь в порту",
      heroTitle: "Путешествуйте с нами",
      heroText:
        "Выбирайте среди восьми направлений в Восточных королевствах, Калимдоре, Запределье и на островах Водоворота.",
      heroAlt: "Парящие изумрудные острова Награнда",
      catalogTitle: "Наши туры",
      catalogSubtitle: "Если справишься здесь — справишься где угодно.",
      bannerTitle: "VIP-Ярмарка Новолуния и сезонные акции",
      bannerSubtitle: "Хочется чего-то по-настоящему редкого?",
      bannerCta: "Смотреть акции",
    },
    tourCard: {
      startsFrom: "От",
      details: "Подробнее",
      book: "Забронировать",
      landscapeSuffix: "пейзаж",
    },
    catalog: {
      regionTabsAria: "Фильтр туров по континентам",
      showingPrefix: "Найдено:",
      showingSuffix: "экспедиций",
      searchLabel: "Поиск направления",
      searchPlaceholder: "Награнд, Вайш'ир, Пиратская Бухта...",
      styleLabel: "Стиль путешествия",
      sortLabel: "Сортировка",
      sortFeatured: "Рекомендуемые",
      sortPriceAsc: "Золото: по возрастанию",
      sortPriceDesc: "Золото: по убыванию",
      sortRatingDesc: "Высокий рейтинг",
      reset: "Сбросить",
      emptyTitle: "По вашему запросу экспедиции не найдены",
      emptyBody:
        "Попробуйте очистить строку поиска или выбрать другой континент, чтобы увидеть все доступные вылеты по Азероту и Запределью.",
      showAll: "Показать все туры",
    },
    tourDetail: {
      bookPrefix: "Забронировать:",
      historyTitle: "История и описание маршрута",
      historicalAltSuffix: "исторический вид",
      startsFrom: "От",
      seatsOpen: "мест свободно",
      paceSuffix: "ритм",
      ratingLabel: "Рейтинг",
      reserveSeats: "Забронировать места",
      shareRoute: "Поделиться",
      linkCopied: "Ссылка скопирована",
      mapTitle: "Карта и морские маршруты",
      mapSubtitle: "Проверенные безопасные коридоры",
      mapAltPrefix: "Карта региона",
      mapLeadPrefix: "Все экспедиции TravelCraft в регион",
      mapLeadSuffix:
        "проходят по проверенным нейтральным маршрутам под присмотром местных проводников и распорядителей полётов.",
      highlightLabel: "Жемчужина маршрута",
      galleryTitle: "Фотогалерея локации",
      gallerySubtitle: "Достопримечательности, панорамы и особенности маршрута",
      galleryOpenAria: "Открыть фотографию:",
      galleryCloseAria: "Закрыть просмотр фотографии",
      galleryPrevAria: "Предыдущая фотография",
      galleryNextAria: "Следующая фотография",
      galleryViewLabel: "Увеличить",
      zonesTitle: "Ключевые локации и достопримечательности",
      zonesSubtitle: "Если что понадобится — вы знаете, где меня найти.",
      itineraryTitlePrefix: "Программа по дням:",
      itineraryTitleSuffix: "",
      itinerarySubtitle: "Каждый этап продуман от посадки до возвращения домой",
      dayPrefix: "День",
      includedTitle: "Что включено и советы по сборам",
      includedSubtitle: "Путешествуйте налегке и во всеоружии",
      includedHeading: "Включено в стоимость",
      packingHeading: "Советы и правила безопасности",
      relatedTitle: "Другие экспедиции по Азероту",
      relatedSubtitle: "Куда приведёт ваше следующее путешествие?",
    },
    specialsPage: {
      heroSubtitle: "Решились на особую покупку?",
      heroTitle: "Особые направления",
      heroText:
        "Сезонные гала-вечера с ограниченным числом мест, пиратские регаты и флагманские круизы на воздушных лайнерах со скидкой.",
      heroAlt: "Побережье Тернистой долины на закате",
      sectionTitle: "Сезонные экспедиции и спецпредложения",
      sectionSubtitle: "Время — деньги, друг! Успейте занять места до отплытия",
      savePrefix: "Выгода",
      seatsLeft: "мест осталось",
      bookSpecial: "Забронировать акцию",
      charterTitle: "Чартеры для гильдий и рейдов",
      charterSubtitle: "Отправляетесь всей группой?",
    },
    aboutPage: {
      heroSubtitle: "Как насчёт выгодной сделки?",
      heroTitle: "О нас",
      heroText:
        "Основаны по Нейтральной хартии Хитрой Шестерёнки, чтобы каждый уголок Азерота и Запределья стал гостеприимным и незабываемым.",
      heroAlt: "Закат над утёсами Калимдора",
      founderTitle: "С чего начинается путешествие",
      founderSubtitle: "Я никогда не скрываю то, чем горжусь",
      founderAlt: "Портрет Джастора Галливикса",
      founderP1:
        "Приветствую вас, достопочтенные жители Азерота! Я — Джастор Галливикс, прославленный делец и главный покровитель крупнейшего нейтрального туристического агентства мира.",
      founderP2:
        "Мечтаете ли вы полюбоваться золотыми шпилями Штормграда, пройти под парусом вдоль бухт Пиратской Бухты или прогуляться по древним тропам Элвиннского леса и горы Хиджал — наша команда организует таверны, каюты на дирижаблях и безопасный эскорт.",
      founderP3:
        "Мы не можем запретить случайному ворчливому дракону испортить погоду — для этого у нас есть страховка от стихийных бедствий — но гарантируем честные цены в золоте, безупречные номера и истории, которые вы будете рассказывать в таверне годами.",
      founderSign: "— Джастор Галливикс",
      sightseeingTitle: "Лучшие обзорные туры мира",
      sightseeingSubtitle: "Чего изволите?",
      sightseeingAlt: "Путешественник верхом на гигантской черепахе в Танарисе",
      sightseeingP1:
        "Погрузитесь в магию, величественную архитектуру и умиротворяющие пейзажи без оглядки на пограничные посты и сломанные перелёты.",
      sightseeingP2:
        "Более 14 200 путешественников пересекли Азерот и Запределье с нашими распорядителями полётов в 2025 году — с точностью отправлений 99,4% на 14 воздушных линиях.",
      sightseeingCta: "Смотреть акции",
      officesTitle: "Наши нейтральные портовые офисы",
      officesSubtitle: "Заходите к нашим стойкам по всему Азероту",
      contactTitle: "Связаться с диспетчерской службой",
      contactSubtitle: "Нужен индивидуальный маршрут?",
    },
    fleet: {
      tabsAria: "Классы флота и таверн",
      includedFare: "Включено в базовый тариф",
      upgradeLabel: "Доплата:",
    },
    booking: {
      eyebrow: "Чартерное бюро Хитрой Шестерёнки",
      titleReserve: "Бронирование экспедиции",
      titleConfirmed: "Посадочный талон выдан",
      closeAria: "Закрыть окно бронирования",
      chooseAnother: "Выбрать другой тур",
      destinationLabel: "Направление",
      dateLabel: "Дата отправления",
      travelersLabel: "Путешественники (1–10)",
      transitLabel: "Класс перелёта",
      transitZeppelin: "Дирижабль-лайнер (Включено)",
      transitGryphon: "Экспресс на грифоне / виверне (+220 з.)",
      transitPortal: "VIP-портал Кирин-Тора (+480 з.)",
      innLabel: "Таверна с камнем возвращения",
      innStandard: "Стандартный номер (Включено)",
      innSuperior: "Номер с панорамным видом (+340 з.)",
      innRoyal: "Королевский люкс (+680 з.)",
      nameLabel: "Имя путешественника",
      namePlaceholder: "напр. Джайна или Тралл",
      factionLabel: "Фракционная хартия",
      factionNeutral: "Нейтральная / Межфракционная",
      factionAlliance: "Альянс",
      factionHorde: "Орда",
      emailLabel: "Контактная почта",
      emailPlaceholder: "traveler@dalaran.mail",
      insuranceText:
        "Добавить защиту от Катаклизма и драконьих бурь (+140 з. / чел.) — 100% возврат золота при закрытии маршрута стихиями.",
      summaryTitle: "Расчёт стоимости",
      policyBtn: "Правила оплаты",
      policyTitle: "Без предоплаты золотом",
      policyBody:
        "Места фиксируются сразу после подтверждения. Оплата золотом проводится при посадке в Пиратской Бухте, Прибамбасске, Штормграде или Оргриммаре. Группам от 5 человек — скидка 10% автоматически.",
      lineRoute: "Маршрут",
      lineBaseFare: "Базовый тариф / чел.",
      lineTransit: "Повышение перелёта",
      lineInn: "Повышение таверны",
      lineInsurance: "Защита от бурь",
      lineInsuranceValue: "+140 з.",
      lineParty: "Размер группы",
      lineGroupDiscount: "Групповая скидка",
      totalGold: "Итого в золоте",
      submitBtn: "Подтвердить бронь",
      refLabel: "Код посадочного талона",
      copyCode: "Копировать код",
      copied: "Скопировано",
      confirmedPrefix: "Посадка подтверждена на маршрут",
      confirmedDeparting: "вылет",
      confirmedDispatched: "Посадочный талон отправлен на адрес",
      settlementPrefix: "Расчёт на стойке:",
      settlementSuffix: "",
      doneBtn: "Готово",
      travelerUnit: "чел.",
      defaultExpedition: "Экспедиция по Азероту",
      errName: "Пожалуйста, введите имя путешественника.",
      errEmail: "Пожалуйста, введите корректный адрес почты.",
      errDate: "Пожалуйста, выберите дату отправления.",
    },
    inquiry: {
      title: "Чартеры для гильдий и авторские маршруты",
      subtitle: "Отправляетесь рейдовым составом?",
      lead: "Закажите личный дирижабль, банкет на Ярмарке Новолуния или индивидуальный маршрут через континенты для 8–25 искателей приключений.",
      nameLabel: "Ваше имя или название гильдии",
      namePlaceholder: "напр. Болвар Фордрагон",
      emailLabel: "Электронная почта",
      emailPlaceholder: "guild@dalaran.mail",
      groupLabel: "Размер группы",
      groups: [
        { value: "2–4 (Частная группа)", label: "2–4 путника (Частная группа)" },
        { value: "5–9 (Группа подземелья)", label: "5–9 путников (Группа подземелья)" },
        { value: "10–15 (Рейдовая группа)", label: "10–15 путников (Рейдовая группа)" },
        { value: "16–25 (Полный чартер гильдии)", label: "16–25 путников (Чартер гильдии)" },
      ],
      regionLabel: "Предпочитаемый регион",
      regions: [
        { value: "Авторский межконтинентальный тур", label: "Авторский межконтинентальный тур" },
        { value: "Восточные королевства", label: "Восточные королевства" },
        { value: "Калимдор", label: "Калимдор" },
        { value: "Запределье", label: "Запределье" },
        { value: "Водоворот", label: "Водоворот" },
      ],
      notesLabel: "Пожелания к маршруту и удобные даты",
      notesPlaceholder:
        "Укажите желаемые даты отправления, столицы посадки и особые пожелания...",
      note: "Для чартеров гильдий от 8 человек действует скидка 15% на дирижабль.",
      submitBtn: "Отправить заявку",
      successTitle: "Заявка на чартер принята",
      successP1: "Благодарим,",
      successP2: "Наши диспетчеры в Даларане направят расчёт в золоте для маршрута категории",
      successP3: "на почту",
      anotherBtn: "Отправить ещё заявку",
      errName: "Пожалуйста, укажите имя или название гильдии.",
      errEmail: "Пожалуйста, введите корректный адрес почты.",
      errMessage: "Расскажите чуть подробнее о датах или желаемом маршруте.",
    },
    footer: {
      desc: "Нейтральное чартерное агентство Азерота: пассажирские дирижабли, проверенные таверны с камнем возвращения и межфракционные путешествия.",
      hubs: "Диспетчерские порты: Пиратская Бухта · Прибамбасск · Даларан",
      destinations: "Направления",
      navigation: "Навигация",
      allTours: "Все туры",
      aboutUs: "О нас",
      dispatches: "Вестник дирижаблей",
      dispatchesDesc:
        "Получайте сезонное расписание рейсов и анонсы VIP-билетов на Ярмарку Новолуния.",
      emailSr: "Электронная почта",
      emailPlaceholder: "traveler@dalaran.mail",
      subscribe: "Подписаться",
      subscribed:
        "Вы подписаны — почтовые вороны сообщат о ближайшем вылете.",
      errEmail: "Введите корректный адрес почты.",
      copyright: "2026 © TravelCraft Co. · Нейтральная хартия Хитрой Шестерёнки",
      tagline: "Фанатская витрина туристического агентства во вселенной World of Warcraft.",
    },
  },
} as const;

export function getUi(lang: Locale = "en") {
  return ui[lang];
}

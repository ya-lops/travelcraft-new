import type { Alpine } from "alpinejs";
import intersect from "@alpinejs/intersect";

interface TourOption {
  slug: string;
  name: string;
  priceGold: number;
  durationDays: number;
  continent: string;
}

interface CatalogConfig {
  initialContinent?: string;
  partialBaseUrl?: string;
}

interface BookingMessages {
  defaultExpedition?: string;
  errName?: string;
  errEmail?: string;
  errDate?: string;
  defaultFaction?: string;
  factionLabels?: Record<string, string>;
}

interface BookingConfig {
  tours: TourOption[];
  lang?: "en" | "ru";
  messages?: BookingMessages;
}

interface InquiryConfig {
  defaultGroupSize?: string;
  defaultRegion?: string;
  errName?: string;
  errEmail?: string;
  errMessage?: string;
}

interface NewsletterConfig {
  errEmail?: string;
}

interface GalleryPhoto {
  src: string;
  title: string;
  tag: string;
  caption: string;
}

interface LocationGalleryConfig {
  photos: GalleryPhoto[];
  dialogId?: string;
}

export default (Alpine: Alpine): void => {
  Alpine.plugin(intersect);

  Alpine.data("catalogExplorer", (config: CatalogConfig = {}) => ({
    continent: config.initialContinent ?? "all",
    partialBaseUrl: config.partialBaseUrl ?? "/partials/tours",
    style: "all",
    sort: "featured",
    search: "",
    loading: false,
    visibleCount: 0,

    init() {
      const params = new URLSearchParams(window.location.search);
      const qContinent = params.get("continent");
      const qStyle = params.get("style");
      const qSearch = params.get("q");

      if (qStyle) this.style = qStyle;
      if (qSearch) this.search = qSearch;

      if (qContinent && qContinent !== "all" && qContinent !== this.continent) {
        this.continent = qContinent;
        this.fetchContinentPartial(qContinent);
      } else {
        this.applyClientFilters();
      }
    },

    fetchContinentPartial(regionKey: string) {
      const target = document.querySelector<HTMLElement>("#tour-catalog-results");
      if (!target || !window.htmx) return;
      this.loading = true;
      void window.htmx.ajax("GET", `${this.partialBaseUrl}/${regionKey}`, {
        target: "#tour-catalog-results",
        swap: "innerHTML",
      });
    },

    onAfterSwap() {
      this.loading = false;
      this.applyClientFilters();
    },

    applyClientFilters() {
      const container = document.querySelector<HTMLElement>("#tour-catalog-results");
      if (!container) return;

      const items = Array.from(
        container.querySelectorAll<HTMLElement>("[data-tour-item]"),
      );
      const needle = this.search.trim().toLowerCase();
      let shown = 0;

      for (const item of items) {
        const itemStyle = item.dataset.style ?? "";
        const itemName = (item.dataset.name ?? "").toLowerCase();
        const itemRegion = (item.dataset.region ?? "").toLowerCase();

        const matchesStyle = this.style === "all" || itemStyle === this.style;
        const matchesSearch =
          needle.length === 0 ||
          itemName.includes(needle) ||
          itemRegion.includes(needle);

        const isVisible = matchesStyle && matchesSearch;
        item.hidden = !isVisible;
        if (isVisible) shown += 1;
      }

      const sorted = [...items].sort((a, b) => {
        const priceA = Number(a.dataset.price ?? "0");
        const priceB = Number(b.dataset.price ?? "0");
        const ratingA = Number(a.dataset.rating ?? "0");
        const ratingB = Number(b.dataset.rating ?? "0");
        const orderA = Number(a.dataset.order ?? "0");
        const orderB = Number(b.dataset.order ?? "0");

        if (this.sort === "price-asc") return priceA - priceB;
        if (this.sort === "price-desc") return priceB - priceA;
        if (this.sort === "rating-desc") return ratingB - ratingA;
        return orderA - orderB;
      });

      for (const item of sorted) {
        container.appendChild(item);
      }

      this.visibleCount = shown;
    },

    resetFilters() {
      const shouldReloadContinent = this.continent !== "all";
      this.continent = "all";
      this.style = "all";
      this.sort = "featured";
      this.search = "";

      if (shouldReloadContinent) {
        this.fetchContinentPartial("all");
      } else {
        this.applyClientFilters();
      }
    },
  }));

  Alpine.data("fleetShowcase", (initialId = "zeppelin") => ({
    activeId: initialId,
    select(id: string) {
      this.activeId = id;
    },
  }));

  Alpine.data("bookingModal", (config: BookingConfig) => ({
    tours: config.tours,
    lang: config.lang ?? "en",
    messages: config.messages ?? {},
    selectedSlug: config.tours[0]?.slug ?? "vashjir",
    customPackageName: "",
    customPackagePrice: 0,
    guests: 2,
    departureDate: "2026-12-18",
    transport: "zeppelin",
    innTier: "standard",
    insurance: true,
    faction: config.messages?.defaultFaction ?? "Neutral",
    characterName: "",
    email: "",
    errorMessage: "",
    confirmed: false,
    bookingRef: "",
    copied: false,

    get activeTour(): TourOption | undefined {
      return this.tours.find((t) => t.slug === this.selectedSlug);
    },

    get activeName(): string {
      if (this.customPackageName) return this.customPackageName;
      return (
        this.activeTour?.name ??
        this.messages.defaultExpedition ??
        "Azeroth Expedition"
      );
    },

    get factionDisplay(): string {
      return this.messages.factionLabels?.[this.faction] ?? this.faction;
    },

    get basePricePerGuest(): number {
      if (this.customPackagePrice > 0) return this.customPackagePrice;
      return this.activeTour?.priceGold ?? 1500;
    },

    get transportUpgrade(): number {
      if (this.transport === "gryphon") return 220;
      if (this.transport === "portal") return 480;
      return 0;
    },

    get innUpgrade(): number {
      if (this.innTier === "superior") return 340;
      if (this.innTier === "royal") return 680;
      return 0;
    },

    get insuranceCost(): number {
      return this.insurance ? 140 : 0;
    },

    get subtotalPerGuest(): number {
      return (
        this.basePricePerGuest +
        this.transportUpgrade +
        this.innUpgrade +
        this.insuranceCost
      );
    },

    get totalGold(): number {
      const party = Math.max(1, Math.min(10, Number(this.guests) || 1));
      const raw = this.subtotalPerGuest * party;
      return party >= 5 ? Math.round(raw * 0.9) : raw;
    },

    get hasPartyDiscount(): boolean {
      return Number(this.guests) >= 5;
    },

    formatGold(value: number): string {
      if (this.lang === "ru") {
        return `${value.toLocaleString("ru-RU")} з.`;
      }
      return `${value.toLocaleString("en-US")} g`;
    },

    openWith(detail?: { slug?: string; packageName?: string; priceGold?: number }) {
      this.confirmed = false;
      this.errorMessage = "";
      this.copied = false;

      if (detail?.packageName && detail?.priceGold) {
        this.customPackageName = detail.packageName;
        this.customPackagePrice = detail.priceGold;
      } else {
        this.customPackageName = "";
        this.customPackagePrice = 0;
        if (detail?.slug && this.tours.some((t) => t.slug === detail.slug)) {
          this.selectedSlug = detail.slug;
        }
      }

      const dialog = document.querySelector<HTMLDialogElement>("#booking-dialog");
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    },

    onTourSelectChange() {
      this.customPackageName = "";
      this.customPackagePrice = 0;
    },

    close() {
      const dialog = document.querySelector<HTMLDialogElement>("#booking-dialog");
      if (dialog?.open) {
        dialog.close();
      }
    },

    submitBooking() {
      const name = this.characterName.trim();
      const email = this.email.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (name.length < 2) {
        this.errorMessage =
          this.messages.errName ?? "Please enter your traveler name.";
        return;
      }
      if (!emailValid) {
        this.errorMessage =
          this.messages.errEmail ?? "Please enter a valid contact email.";
        return;
      }
      if (!this.departureDate) {
        this.errorMessage =
          this.messages.errDate ?? "Please select a departure date.";
        return;
      }

      this.errorMessage = "";
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      this.bookingRef = `TC-${randomNum}-AZ`;
      this.confirmed = true;
    },

    async copyReference() {
      if (!this.bookingRef || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(this.bookingRef);
        this.copied = true;
        window.setTimeout(() => {
          this.copied = false;
        }, 2500);
      } catch {
        this.copied = false;
      }
    },
  }));

  Alpine.data("contactInquiry", (config: InquiryConfig = {}) => ({
    name: "",
    email: "",
    groupSize: config.defaultGroupSize ?? "10-15 (Raid Group)",
    region: config.defaultRegion ?? "Custom Multi-Zone Circuit",
    message: "",
    error: "",
    submitted: false,

    submit() {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim());
      if (this.name.trim().length < 2) {
        this.error =
          config.errName ?? "Please enter your name or guild title.";
        return;
      }
      if (!emailValid) {
        this.error = config.errEmail ?? "Please enter a valid email address.";
        return;
      }
      if (this.message.trim().length < 10) {
        this.error =
          config.errMessage ??
          "Tell us a bit more about your preferred dates or route.";
        return;
      }
      this.error = "";
      this.submitted = true;
    },

    reset() {
      this.name = "";
      this.email = "";
      this.message = "";
      this.error = "";
      this.submitted = false;
    },
  }));

  Alpine.data("newsletterForm", (config: NewsletterConfig = {}) => ({
    email: "",
    error: "",
    subscribed: false,

    submit() {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim());
      if (!emailValid) {
        this.error = config.errEmail ?? "Enter a valid email address.";
        return;
      }
      this.error = "";
      this.subscribed = true;
      this.email = "";
    },
  }));

  Alpine.data("locationGallery", (config: LocationGalleryConfig) => ({
    photos: config.photos ?? [],
    dialogId: config.dialogId ?? "location-gallery-dialog",
    activeIndex: 0,

    get activePhoto(): GalleryPhoto {
      return (
        this.photos[this.activeIndex] ?? {
          src: "",
          title: "",
          tag: "",
          caption: "",
        }
      );
    },

    get counterLabel(): string {
      return `${this.activeIndex + 1} / ${this.photos.length}`;
    },

    open(index: number) {
      if (this.photos.length === 0) return;
      const bounded = ((index % this.photos.length) + this.photos.length) % this.photos.length;
      this.activeIndex = bounded;
      const dialog = document.getElementById(this.dialogId);
      if (dialog instanceof HTMLDialogElement && !dialog.open) {
        dialog.showModal();
      }
    },

    close() {
      const dialog = document.getElementById(this.dialogId);
      if (dialog instanceof HTMLDialogElement && dialog.open) {
        dialog.close();
      }
    },

    select(index: number) {
      if (this.photos.length === 0) return;
      this.activeIndex =
        ((index % this.photos.length) + this.photos.length) % this.photos.length;
    },

    prev() {
      this.select(this.activeIndex - 1);
    },

    next() {
      this.select(this.activeIndex + 1);
    },
  }));
};
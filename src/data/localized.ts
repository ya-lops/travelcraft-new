import type { Locale } from "@/i18n/ui";
import {
  CONTINENT_FILTERS,
  STYLE_FILTERS,
  tours,
  type ContinentKey,
  type Tour,
  type TourStyle,
} from "./tours";
import { specialDeals, type SpecialDeal } from "./specials";
import { services, type ServiceItem } from "./services";
import { testimonials, type Testimonial } from "./testimonials";
import { faqItems, type FaqItem } from "./faq";
import { fleetOptions, type FleetOption } from "./fleet";
import {
  CONTINENT_FILTERS_RU,
  STYLE_FILTERS_RU,
  faqItemsRu,
  fleetOptionsRu,
  officesEn,
  officesRu,
  servicesRu,
  specialDealsRu,
  testimonialsRu,
  toursRu,
  type OfficeLocation,
} from "./ru";

export function getTours(lang: Locale = "en"): Tour[] {
  return lang === "ru" ? toursRu : tours;
}

export function getToursByContinentLocalized(
  continent: string,
  lang: Locale = "en",
): Tour[] {
  const list = getTours(lang);
  if (!continent || continent === "all") return list;
  return list.filter((tour) => tour.continentKey === continent);
}

export function getContinentFilters(
  lang: Locale = "en",
): ReadonlyArray<{ key: "all" | ContinentKey; label: string }> {
  return lang === "ru" ? CONTINENT_FILTERS_RU : CONTINENT_FILTERS;
}

export function getStyleFilters(
  lang: Locale = "en",
): ReadonlyArray<{ key: "all" | TourStyle; label: string }> {
  return lang === "ru" ? STYLE_FILTERS_RU : STYLE_FILTERS;
}

export function getSpecialDeals(lang: Locale = "en"): SpecialDeal[] {
  return lang === "ru" ? specialDealsRu : specialDeals;
}

export function getServices(lang: Locale = "en"): ServiceItem[] {
  return lang === "ru" ? servicesRu : services;
}

export function getTestimonials(lang: Locale = "en"): Testimonial[] {
  return lang === "ru" ? testimonialsRu : testimonials;
}

export function getFaqItems(lang: Locale = "en"): FaqItem[] {
  return lang === "ru" ? faqItemsRu : faqItems;
}

export function getFleetOptions(lang: Locale = "en"): FleetOption[] {
  return lang === "ru" ? fleetOptionsRu : fleetOptions;
}

export function getOffices(lang: Locale = "en"): OfficeLocation[] {
  return lang === "ru" ? officesRu : officesEn;
}

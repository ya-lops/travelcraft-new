/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

import type { Alpine } from "alpinejs";

interface HtmxApi {
  process(elt: Element | Document): void;
  ajax(
    verb: string,
    path: string,
    context?: Element | string | Record<string, unknown>,
  ): Promise<void>;
}

declare global {
  interface Window {
    Alpine?: Alpine;
    htmx?: HtmxApi;
  }

  interface DocumentEventMap {
    "htmx:afterSwap": CustomEvent<{ elt?: HTMLElement; target?: HTMLElement }>;
    "htmx:load": CustomEvent<{ elt?: HTMLElement }>;
  }

  interface WindowEventMap {
    "travelcraft:book": CustomEvent<{ slug?: string; packageName?: string; priceGold?: number }>;
    "travelcraft:open-shortlist": CustomEvent<void>;
  }
}

export {};

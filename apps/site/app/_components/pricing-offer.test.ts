import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  CATALOG,
  EPISODE_PRICE_USD_CENTS,
  formatPrice,
  resolvePrice,
} from "@nightcell7/entitlements";
import { pricingOffer } from "./pricing-offer";
import sitemap from "../sitemap";

// The root vitest run does not transform JSX, so the markup is pinned from source.
const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const page = read("../pricing/page.tsx");
const checkout = read("../checkout/[episode]/page.tsx");
const layout = read("../layout.tsx");

describe("pricing offer", () => {
  it("quotes the amount the checkout prices an order with", () => {
    const offer = pricingOffer();
    const price = resolvePrice(CATALOG[0]!.episodeId);
    if (!price.ok) throw new Error("the launch episode should be purchasable");

    expect(offer.title).toBe("False Dawn");
    expect(offer.price).toBe(formatPrice(price.unitAmount, price.currency));
    expect(offer.price).toBe(formatPrice(EPISODE_PRICE_USD_CENTS));
    expect(offer.price).toBe("$9.99");
  });

  it("links to a checkout page that exists", () => {
    expect(pricingOffer().checkoutHref).toBe("/checkout/false-dawn");
    // The checkout route is generated from the same catalog.
    expect(checkout).toContain("CATALOG.map((entry) => ({ episode: entry.episodeId }))");
    expect(CATALOG.map((entry) => `/checkout/${entry.episodeId}`)).toContain(
      pricingOffer().checkoutHref,
    );
  });

  it("shows no price and no checkout link for an episode that cannot be bought", () => {
    for (const reason of ["not_purchasable", "unknown_episode"] as const) {
      const offer = pricingOffer(CATALOG[0]!, () => ({ ok: false, reason }));
      expect(offer).toEqual({ title: "False Dawn", price: null, checkoutHref: null });
    }
    const paused = { ...CATALOG[0]!, episodeId: "not-in-the-catalog" };
    expect(pricingOffer(paused).price).toBeNull();
    expect(pricingOffer(paused).checkoutHref).toBeNull();
  });
});

describe("/pricing page", () => {
  it("takes the price and the buy link from the offer, never from a literal", () => {
    expect(page).toContain("const offer = pricingOffer();");
    expect(page).toContain('<span className="price">{offer.price}</span>');
    expect(page).toMatch(/href=\{offer\.checkoutHref\}>\s*Buy with CoinPay/);
    expect(page).not.toMatch(/\$\s?\d/);
    expect(page).not.toContain("9.99");
    expect(page).not.toContain("/checkout/");
  });

  it("shows the price and the button only when the episode can be bought", () => {
    const sale = page.indexOf("{offer.price && offer.checkoutHref ? (");
    const otherwise = page.indexOf(") : (", sale);
    expect(sale).toBeGreaterThan(-1);
    expect(otherwise).toBeGreaterThan(sale);
    for (const part of ["{offer.price}</span>", "href={offer.checkoutHref}"]) {
      expect(page.indexOf(part)).toBeGreaterThan(sale);
      expect(page.indexOf(part)).toBeLessThan(otherwise);
    }
    expect(page.slice(otherwise)).toContain("is not on sale right now");
  });

  it("says what is free and where to play it", () => {
    expect(page).toContain('<a href="/play?mode=demo">Play the free demo</a>');
    expect(page).toContain('<a href="/multiplayer">See the Multiplayer Alpha</a>');
    expect(page).toContain("free to any");
  });

  it("is in the sitemap and the footer links", () => {
    expect(sitemap().map((entry) => entry.url)).toContain("https://nightcell7.com/pricing");
    expect(layout).toContain('{ label: "Pricing", href: "/pricing" }');
  });
});

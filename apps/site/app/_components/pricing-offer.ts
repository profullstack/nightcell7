import {
  CATALOG,
  formatPrice,
  resolvePrice,
  type CatalogEntry,
  type PriceResolution,
} from "@nightcell7/entitlements";

/**
 * What /pricing says about the one thing for sale.
 *
 * The amount comes from `resolvePrice`, the function the checkout API prices an
 * order with, so the page cannot quote a number the order would not carry. An
 * episode that cannot be bought right now gets no price and no checkout link.
 */
export interface PricingOffer {
  title: string;
  /** The formatted amount, or null when the episode cannot be bought. */
  price: string | null;
  /** The episode's checkout page, or null when the episode cannot be bought. */
  checkoutHref: string | null;
}

export function pricingOffer(
  entry: CatalogEntry = CATALOG[0]!,
  resolve: (episodeId: string) => PriceResolution = resolvePrice,
): PricingOffer {
  const price = resolve(entry.episodeId);
  if (!price.ok) return { title: entry.title, price: null, checkoutHref: null };
  return {
    title: entry.title,
    price: formatPrice(price.unitAmount, price.currency),
    checkoutHref: `/checkout/${price.entry.episodeId}`,
  };
}

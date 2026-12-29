import type { Metadata } from "next";
import { TDM_RULES } from "@nightcell7/game-core";
import { PageShell } from "../_components/page-shell";
import { pricingOffer } from "../_components/pricing-offer";

export const metadata: Metadata = {
  title: "Pricing",
  description: "What is free in NIGHTCELL 7 and what the False Dawn episode costs.",
};

/**
 * What is free, what is for sale and where to buy it.
 *
 * The price and the checkout link come from `pricingOffer`, which reads the
 * server catalog the checkout prices from. Nothing here states an amount of
 * its own.
 */
export default function PricingPage() {
  const offer = pricingOffer();

  return (
    <PageShell
      label="Pricing"
      title="What it costs"
      lede="The demo and the Multiplayer Alpha are free. One episode is for sale, as a single purchase."
    >
      <h3>Free</h3>
      <ul>
        <li>
          The demo: a 10 to 15 minute opening from each side. No account and no payment details.{" "}
          <a href="/play?mode=demo">Play the free demo</a>.
        </li>
        <li>
          Multiplayer Alpha: {TDM_RULES.teamSize}v{TDM_RULES.teamSize} Team Deathmatch, free to any
          verified account. You do not need to own an episode.{" "}
          <a href="/multiplayer">See the Multiplayer Alpha</a>.
        </li>
      </ul>

      <h3>{offer.title}</h3>
      {offer.price && offer.checkoutHref ? (
        <>
          <div className="price-block">
            <span className="price">{offer.price}</span>
            <span className="price-note">One-time · No subscription</span>
          </div>

          <ul className="includes">
            <li>Rook&rsquo;s campaign and Leila&rsquo;s campaign</li>
            <li>The Complete Truth epilogue, unlocked once you finish both</li>
            <li>Browser, installable PWA, Windows, macOS and Linux</li>
            <li>Offline single-player access</li>
          </ul>

          <p>
            This is an early build. The free demo and the multiplayer yard are playable today; the
            campaigns are not yet. The <a href="/faq">FAQ</a> and the{" "}
            <a href="/refunds">refund policy</a> have the details.
          </p>

          <div className="cta-row">
            <a className="button button--primary" href="/play?mode=demo">
              Play Free Demo First
            </a>
            <a className="button button--commerce" href={offer.checkoutHref}>
              Buy with CoinPay
            </a>
          </div>

          <p>
            You pay on CoinPayPortal, in crypto or with PayPal. Your unlock happens only when the
            payment is confirmed by a verified webhook.
          </p>
        </>
      ) : (
        <p>{offer.title} is not on sale right now. The demo and the Multiplayer Alpha stay free.</p>
      )}
    </PageShell>
  );
}

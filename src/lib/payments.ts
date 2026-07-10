import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

function dbAvailable(): boolean {
  return !!process.env.DATABASE_URL;
}

// ─── Pricing tiers configuration ───

export const PRICING_TIERS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    priceLabel: "Free",
    description: "Get started with basic distribution",
    stripePriceId: null,
    features: [
      "Up to 5 tracks",
      "Basic analytics",
      "Artist profile page",
      "Community access",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 999,
    priceLabel: "$9.99",
    period: "/month",
    stripePriceId: "price_1TrUzxDy1nZVJHgVmVTSpORF",
    stripeLink: "https://buy.stripe.com/fZu9ATbNPf6Q6MbetC9oc00",
    description: "For serious independent artists",
    features: [
      "Unlimited tracks",
      "Advanced analytics",
      "Priority support",
      "Direct sales enabled",
      "Custom artist branding",
      "Promotional tools",
    ],
    cta: "Subscribe",
    popular: true,
  },
  {
    id: "unlimited",
    name: "Unlimited",
    price: 2499,
    priceLabel: "$24.99",
    period: "/month",
    stripePriceId: "price_1TrUzyDy1nZVJHgVgwuCyMzP",
    stripeLink: "https://buy.stripe.com/eVq14nf015wgb2rfxG9oc01",
    description: "For labels and power users",
    features: [
      "Everything in Pro",
      "Unlimited distribution",
      "Team accounts (up to 5)",
      "API access",
      "White-label options",
      "Dedicated account manager",
    ],
    cta: "Subscribe",
    popular: false,
  },
];

// ─── Get artist subscription ───

export const getArtistSubscription = createServerFn({ method: "GET" })
  .validator((data: { artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { tier: "free", status: "active" };
    }

    try {
      const db = sql();
      const subs = await db`
        SELECT tier, status, stripe_subscription_id, current_period_end
        FROM subscriptions WHERE artist_id = ${data.artistId}
        ORDER BY created_at DESC LIMIT 1
      `;

      if (subs.length === 0) {
        return { tier: "free", status: "active" };
      }

      return {
        tier: subs[0].tier,
        status: subs[0].status,
        stripeSubscriptionId: subs[0].stripe_subscription_id,
        currentPeriodEnd: subs[0].current_period_end,
      };
    } catch {
      return { tier: "free", status: "active" };
    }
  });

// ─── Create Stripe checkout session (called from client) ───

export const createCheckoutSession = createServerFn({ method: "POST" })
  .validator((data: { tierId: string; artistId: string; successUrl: string; cancelUrl: string }) => data)
  .handler(async ({ data }) => {
    // Stripe checkout will be implemented when STRIPE_SECRET_KEY is available
    if (!process.env.STRIPE_SECRET_KEY) {
      return {
        error: "Payments not configured yet.",
        mockUrl: `/dashboard/subscription?tier=${data.tierId}&mock=success`,
      };
    }

    try {
              // Import Stripe dynamically — server-only, bypass client bundler
              const mod = await Function('return import("stripe")')();
              const stripe = new mod.default(process.env.STRIPE_SECRET_KEY);

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `Black Mansion Records - ${data.tierId} Plan`,
                description: PRICING_TIERS.find((t) => t.id === data.tierId)?.description,
              },
              unit_amount: PRICING_TIERS.find((t) => t.id === data.tierId)?.price || 0,
              recurring: { interval: "month" },
            },
            quantity: 1,
          },
        ],
        metadata: {
          artist_id: data.artistId,
          tier: data.tierId,
        },
        success_url: data.successUrl,
        cancel_url: data.cancelUrl,
      });

      return { url: session.url };
    } catch (err) {
      return { error: "Failed to create checkout session." };
    }
  });

// ─── Create a payment link for a track/album ───

export const createPaymentLink = createServerFn({ method: "POST" })
  .validator((data: {
    itemType: "track" | "album";
    itemId: string;
    title: string;
    amountCents: number;
    artistId: string;
  }) => data)
  .handler(async ({ data }) => {
    if (!process.env.STRIPE_SECRET_KEY) {
      return {
        error: "Payments not configured.",
        mockUrl: `/purchase/mock?item=${data.itemId}&type=${data.itemType}`,
      };
    }

    try {
              const mod = await Function('return import("stripe")')();
              const stripe = new mod.default(process.env.STRIPE_SECRET_KEY);

      const product = await stripe.products.create({
        name: data.title,
        metadata: {
          item_type: data.itemType,
          item_id: data.itemId,
          artist_id: data.artistId,
        },
      });

      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: data.amountCents,
        currency: "usd",
      });

      const link = await stripe.paymentLinks.create({
        line_items: [{ price: price.id, quantity: 1 }],
      });

      return { url: link.url };
    } catch (err) {
      return { error: "Failed to create payment link." };
    }
  });
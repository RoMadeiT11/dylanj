import { createFileRoute, Link } from "@tanstack/react-router";
import { PRICING_TIERS } from "~/lib/payments";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/subscription")({
  component: SubscriptionPage,
});

function SubscriptionPage() {
  const [currentTier] = useState("free");
  const [loading, setLoading] = useState<string | null>(null);

  const handleUpgrade = async (tierId: string) => {
    setLoading(tierId);
    // Simulate checkout redirect
    setTimeout(() => {
      setLoading(null);
      window.location.href = `/pricing?upgrade=${tierId}`;
    }, 500);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">Subscription</h1>
      <p className="text-[#A0A0A0] text-sm mb-8">Manage your plan and billing</p>

      {/* Current plan */}
      <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-1">Current Plan</p>
            <p className="text-xl font-bold text-white capitalize">{currentTier}</p>
          </div>
          <span className="rounded-full bg-[#D4A853]/10 border border-[#D4A853]/20 px-3 py-1 text-xs text-[#D4A853] font-medium">
            Active
          </span>
        </div>
        {currentTier === "free" && (
          <p className="text-[#A0A0A0] text-sm mt-3">
            You're on the Free plan. Upgrade to unlock unlimited tracks, advanced analytics, and more.
          </p>
        )}
      </div>

      {/* Available plans */}
      <h2 className="text-lg font-bold text-white mb-4">Available Plans</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const isCurrent = tier.id === currentTier;
          return (
            <div
              key={tier.id}
              className={`relative rounded-2xl border p-6 transition-all ${
                isCurrent
                  ? "border-[#D4A853]/40 bg-[#D4A853]/5"
                  : tier.id === "pro"
                  ? "border-[#D4A853]/20 bg-[#1A1A1A]"
                  : "border-[#2A2A2A]/50 bg-[#1A1A1A]/80"
              }`}
            >
              {tier.popular && !isCurrent && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#D4A853] to-[#B8913E] px-3 py-0.5 text-[10px] font-bold text-black uppercase tracking-wider">
                  Popular
                </div>
              )}

              <h3 className="text-lg font-bold text-white mb-1">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-2xl font-bold text-white">{tier.priceLabel}</span>
                {tier.period && <span className="text-[#A0A0A0] text-xs">{tier.period}</span>}
              </div>

              <ul className="space-y-2 mb-6">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs text-[#A0A0A0]">
                    <svg className="h-4 w-4 text-[#D4A853] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {isCurrent ? (
                <span className="block text-center rounded-xl border border-[#D4A853]/30 py-2.5 text-sm font-medium text-[#D4A853]">
                  Current Plan
                </span>
              ) : (
                <button
                  onClick={() => handleUpgrade(tier.id)}
                  disabled={loading === tier.id}
                  className={`w-full rounded-xl py-2.5 text-sm font-semibold transition-all ${
                    tier.id === "pro"
                      ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black hover:scale-[1.02]"
                      : "border border-[#D4A853]/40 text-[#D4A853] hover:bg-[#D4A853]/10"
                  } disabled:opacity-50`}
                >
                  {loading === tier.id ? "Processing..." : "Upgrade"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Payment notice */}
      <div className="rounded-2xl bg-[#7C5CBF]/5 border border-[#7C5CBF]/20 p-4 mt-8">
        <div className="flex items-start gap-3">
          <svg className="h-5 w-5 text-[#7C5CBF] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-[#B8A0E0]">
            Payments are processed securely through Stripe. Your card details are never stored on our servers.
            {!process.env.STRIPE_SECRET_KEY && " Stripe is not yet configured — upgrade will redirect to the pricing page."}
          </p>
        </div>
      </div>
    </div>
  );
}
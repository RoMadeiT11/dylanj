import { createFileRoute, Link } from "@tanstack/react-router";
import { PRICING_TIERS } from "~/lib/payments";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-dvh bg-[#0A0A0A]">
      {/* Nav */}
      <header className="border-b border-[#2A2A2A]/30 bg-[#0A0A0A]/80 backdrop-blur-xl sticky top-0 z-40">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
              <span className="text-sm font-black text-black">B</span>
            </div>
            <span className="text-sm font-bold text-white">Black Mansion <span className="text-[#D4A853]">Records</span></span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/discover" className="text-sm text-[#A0A0A0] hover:text-[#D4A853] transition-colors">Discover</Link>
            <Link to="/auth/login" className="text-sm text-[#D4A853] hover:underline">Sign In</Link>
          </div>
        </nav>
      </header>

      {/* Pricing section */}
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white sm:text-5xl mb-4">
            Simple, transparent <span className="bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">pricing</span>
          </h1>
          <p className="text-lg text-[#A0A0A0] max-w-2xl mx-auto">
            Start for free, upgrade when you're ready. No hidden fees, no long-term contracts.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl border p-8 transition-all duration-300 ${
                tier.popular
                  ? "border-[#D4A853]/40 bg-[#1A1A1A] shadow-[0_0_40px_rgba(212,168,83,0.1)] scale-105"
                  : "border-[#2A2A2A]/50 bg-[#1A1A1A]/80 hover:border-[#D4A853]/20"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#D4A853] to-[#B8913E] px-4 py-1 text-xs font-bold text-black uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-white">{tier.priceLabel}</span>
                  {tier.period && <span className="text-[#A0A0A0] text-sm">{tier.period}</span>}
                </div>
                <p className="text-[#A0A0A0] text-sm mt-3">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#A0A0A0]">
                    <svg className="h-5 w-5 text-[#D4A853] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {tier.id === "free" ? (
                <Link
                  to="/auth/signup-artist"
                  className="block text-center rounded-xl py-3 font-semibold transition-all border border-[#D4A853]/40 text-[#D4A853] hover:bg-[#D4A853]/10"
                >
                  {tier.cta}
                </Link>
              ) : (
                <a
                  href={tier.stripeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center rounded-xl py-3 font-semibold transition-all ${
                    tier.popular
                      ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25"
                      : "border border-[#D4A853]/40 text-[#D4A853] hover:bg-[#D4A853]/10"
                  }`}
                >
                  {tier.cta}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {[
              { q: "Can I switch plans anytime?", a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle." },
              { q: "What payment methods do you accept?", a: "We accept all major credit cards via Stripe. More payment methods coming soon." },
              { q: "Is there a free trial for paid plans?", a: "Start with our Free plan forever, and upgrade to Pro when you need more features. No trial needed." },
              { q: "Can I cancel my subscription?", a: "Absolutely. Cancel anytime — no questions asked. Your tracks remain on the platform." },
            ].map((faq) => (
              <details key={faq.q} className="rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]/50 group">
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer text-white font-medium text-sm">
                  {faq.q}
                  <svg className="h-4 w-4 text-[#A0A0A0] group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="px-6 pb-4 text-sm text-[#A0A0A0]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
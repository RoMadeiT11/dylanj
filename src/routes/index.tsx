import { createFileRoute, Link } from "@tanstack/react-router";
import { runMigrations } from "~/db/migrations";

// Run migrations on server startup — safe to call even without DATABASE_URL
runMigrations().catch(console.error);

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh bg-[#0A0A0A]">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#2A2A2A]/30 bg-[#0A0A0A]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
              <span className="text-lg font-black text-black">B</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Black Mansion <span className="text-[#D4A853]">Records</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#features"
              className="text-sm text-[#A0A0A0] transition-colors hover:text-[#D4A853]"
            >
              Features
            </a>
            <Link
              to="/pricing"
              className="text-sm text-[#A0A0A0] transition-colors hover:text-[#D4A853]"
            >
              Pricing
            </Link>
            <Link
              to="/discover"
              className="text-sm text-[#A0A0A0] transition-colors hover:text-[#D4A853]"
            >
              Discover
            </Link>
            <Link
              to="/library"
              className="text-sm text-[#A0A0A0] transition-colors hover:text-[#D4A853]"
            >
              Library
            </Link>
            <Link
              to="/auth/login"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A853]/40 px-5 py-2 text-sm font-semibold text-[#D4A853] transition-all duration-300 hover:border-[#D4A853] hover:bg-[#D4A853]/10 hover:shadow-lg"
            >
              Sign In
            </Link>
            <Link
              to="/auth/signup-artist"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] px-5 py-2 text-sm font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative flex min-h-dvh items-center overflow-hidden pt-20">
        {/* Background gradient effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-[#D4A853]/5 blur-[120px]" />
          <div className="absolute -bottom-40 left-0 h-[500px] w-[500px] rounded-full bg-[#7C5CBF]/5 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D4A853]/20 bg-[#D4A853]/5 px-4 py-1.5 text-sm text-[#D4A853]">
              <span className="h-2 w-2 rounded-full bg-[#D4A853] animate-pulse" />
              Independent artist platform — coming soon
            </div>

            {/* Main heading */}
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
              Your music.{" "}
              <span className="bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">
                Your audience.
              </span>
              <br />
              <span className="bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">
                Your label.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mb-10 max-w-2xl text-lg text-[#A0A0A0] sm:text-xl">
              The all-in-one platform for independent musicians. Distribute to every
              streaming store, sell directly to your fans, and build a real community
              — no label required.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/auth/signup-artist"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] px-8 py-3 text-base font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#D4A853]/25"
              >
                Start as an Artist
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4A853]/40 px-8 py-3 text-base font-semibold text-[#D4A853] transition-all duration-300 hover:border-[#D4A853] hover:bg-[#D4A853]/10 hover:shadow-lg hover:shadow-[#D4A853]/10"
              >
                Browse as a Fan
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19l-7-7 7-7m8 14l-7-7 7-7" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-[#2A2A2A]/40 pt-12">
              {[
                { value: "100%", label: "Artist Ownership" },
                { value: "0", label: "Hidden Fees" },
                { value: "\u221E", label: "Creative Freedom" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-[#A0A0A0]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A853]/3 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-5xl">
              Everything you need to{" "}
              <span className="bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">
                own your sound
              </span>
            </h2>
            <p className="text-lg text-[#A0A0A0]">
              From distribution to direct sales, we give independent artists the tools
              to take control of their career.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: (
                  <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                  </svg>
                ),
                title: "Global Distribution",
                description:
                  "Get your music on Spotify, Apple Music, and every major streaming platform with a single upload.",
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Direct Sales",
                description:
                  "Sell tracks, albums, and merch directly to your fans. You set the price, you keep the profit.",
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Build a Community",
                description:
                  "Create your artist profile, connect with fans, and grow a loyal following — all in one place.",
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                title: "Real Analytics",
                description:
                  "Track your plays, sales, and follower growth with detailed insights and beautiful dashboards.",
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "Complete Control",
                description:
                  "No label interference. You own your masters, set your prices, and keep the rights to every track.",
              },
              {
                icon: (
                  <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                ),
                title: "Smart Promotion",
                description:
                  "Built-in promotional tools to help your music reach new ears — no expensive marketing agency needed.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6 transition-all duration-300 hover:border-[#D4A853]/20 hover:shadow-[0_0_30px_rgba(212,168,83,0.15)]"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A853]/10 transition-all duration-300 group-hover:bg-[#D4A853]/20">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A0A0A0]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-[#D4A853]/5 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-5xl">
            Ready to own your music?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-[#A0A0A0]">
            Join Black Mansion Records and take control of your music career. No
            contracts, no hidden fees — just you and your audience.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/auth/signup-artist"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] px-8 py-3 text-base font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#D4A853]/25"
            >
              Create Your Free Account
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2A2A2A]/30 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
                <span className="text-sm font-black text-black">B</span>
              </div>
              <span className="text-sm font-bold text-white">
                Black Mansion <span className="text-[#D4A853]">Records</span>
              </span>
            </div>
            <p className="text-sm text-[#A0A0A0]">
              &copy; {new Date().getFullYear()} Black Mansion Records. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
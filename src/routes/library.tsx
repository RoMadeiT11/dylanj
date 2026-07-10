import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useTrackPlayer } from "~/lib/TrackPlayerContext";

// Mock purchase data for when DB isn't connected
const mockPurchases = [
  { id: "mock-p1", item_type: "track", item_id: "mock-1", amount_cents: 0, created_at: new Date().toISOString(),
    track_title: "Midnight Dreams", audio_url: "", cover_art_url: null,
    artist_name: "Luna Eclipse", artist_id: "mock-artist-1" },
  { id: "mock-p2", item_type: "track", item_id: "mock-3", amount_cents: 0, created_at: new Date(Date.now() - 86400000).toISOString(),
    track_title: "Golden Hour", audio_url: "", cover_art_url: null,
    artist_name: "Solara", artist_id: "mock-artist-3" },
];

export const Route = createFileRoute("/library")({
  component: LibraryPage,
});

function LibraryPage() {
  const { play } = useTrackPlayer();
  const [activeTab, setActiveTab] = useState<"purchased" | "tips">("purchased");
  const isDbConnected = !!process.env.DATABASE_URL;

  const items = isDbConnected ? [] : mockPurchases;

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
            <Link to="/discover" className="text-sm text-[#A0A0A0] hover:text-[#D4A853]">Discover</Link>
            <Link to="/auth/login" className="text-sm text-[#D4A853] hover:underline">Sign In</Link>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-8 pb-24">
        <h1 className="text-3xl font-bold text-white mb-2">My Library</h1>
        <p className="text-[#A0A0A0] mb-6">Your purchased tracks and tipped artists</p>

        {/* Tabs */}
        <div className="flex mb-8 rounded-xl border border-[#2A2A2A] p-1 bg-[#1A1A1A] w-fit">
          <button
            onClick={() => setActiveTab("purchased")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "purchased"
                ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black"
                : "text-[#A0A0A0] hover:text-white"
            }`}
          >
            Purchased
          </button>
          <button
            onClick={() => setActiveTab("tips")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "tips"
                ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black"
                : "text-[#A0A0A0] hover:text-white"
            }`}
          >
            Tips Given
          </button>
        </div>

        {activeTab === "purchased" && (
          <>
            {items.length === 0 ? (
              <div className="text-center py-16">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4A853]/10">
                  <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No purchases yet</h3>
                <p className="text-[#A0A0A0] text-sm mb-6">Discover and support independent artists</p>
                <Link to="/discover" className="inline-flex rounded-full bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] px-6 py-2.5 text-sm font-semibold text-black hover:scale-105 transition-all">
                  Browse Music
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {items.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-4 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-4 hover:border-[#D4A853]/20 transition-all">
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#D4A853]/20 to-[#B8913E]/10 flex items-center justify-center flex-shrink-0">
                      <svg className="h-6 w-6 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{item.track_title}</p>
                      <Link to={`/artist/${item.artist_id}`} className="text-[#A0A0A0] text-xs hover:text-[#D4A853]">
                        {item.artist_name}
                      </Link>
                    </div>
                    <div className="text-right">
                      {item.amount_cents > 0 ? (
                        <p className="text-[#D4A853] text-sm font-medium">${(item.amount_cents / 100).toFixed(2)}</p>
                      ) : (
                        <p className="text-[#A0A0A0] text-xs">Free</p>
                      )}
                      <p className="text-[#A0A0A0] text-xs">
                        {new Date(item.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "tips" && (
          <div className="text-center py-16">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4A853]/10">
              <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No tips given yet</h3>
            <p className="text-[#A0A0A0] text-sm">Support artists you love by leaving a tip on their profile.</p>
          </div>
        )}
      </div>
    </div>
  );
}
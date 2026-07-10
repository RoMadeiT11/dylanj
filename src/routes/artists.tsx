import { createFileRoute, Link } from "@tanstack/react-router";
import { getAllArtists, getAllTracks } from "~/lib/public";
import { useState } from "react";

export const Route = createFileRoute("/artists")({
  component: ArtistsPage,
});

function ArtistsPage() {
  const [activeTab, setActiveTab] = useState<"artists" | "tracks">("artists");

  return (
    <div className="min-h-dvh bg-[#0A0A0A]">
      {/* Header */}
      <header className="border-b border-[#2A2A2A]/30 bg-[#0A0A0A]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
              <span className="text-sm font-black text-black">B</span>
            </div>
            <span className="text-sm font-bold text-white">Black Mansion <span className="text-[#D4A853]">Records</span></span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-[#A0A0A0] hover:text-[#D4A853] transition-colors">Home</Link>
            <Link to="/auth/login" className="text-sm text-[#D4A853] hover:underline">Sign In</Link>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold text-white mb-2">Discover</h1>
        <p className="text-[#A0A0A0] mb-8">Explore independent artists and their music</p>

        {/* Tabs */}
        <div className="flex mb-8 rounded-xl border border-[#2A2A2A] p-1 bg-[#1A1A1A] w-fit">
          <button
            onClick={() => setActiveTab("artists")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "artists"
                ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black"
                : "text-[#A0A0A0] hover:text-white"
            }`}
          >
            Artists
          </button>
          <button
            onClick={() => setActiveTab("tracks")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "tracks"
                ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black"
                : "text-[#A0A0A0] hover:text-white"
            }`}
          >
            Tracks
          </button>
        </div>

        {!process.env.DATABASE_URL ? (
          <div className="text-center py-20">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#D4A853]/10">
              <svg className="h-10 w-10 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Database not connected</h3>
            <p className="text-[#A0A0A0] text-sm max-w-md mx-auto">
              Artists and tracks will appear here once a database is connected.
            </p>
          </div>
        ) : activeTab === "artists" ? (
          <ArtistsGrid />
        ) : (
          <TracksGrid />
        )}
      </div>
    </div>
  );
}

function ArtistsGrid() {
  return (
    <div className="text-center py-12 text-[#A0A0A0]">
      <p>No artists found. Be the first to sign up!</p>
    </div>
  );
}

function TracksGrid() {
  return (
    <div className="text-center py-12 text-[#A0A0A0]">
      <p>No tracks found yet.</p>
    </div>
  );
}
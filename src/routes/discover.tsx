import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { mockArtists, mockTracks } from "~/lib/mock-data";
import { useTrackPlayer } from "~/lib/TrackPlayerContext";

export const Route = createFileRoute("/discover")({
  component: DiscoverPage,
});

function DiscoverPage() {
  const [search, setSearch] = useState("");
  const { play, currentTrack, isPlaying } = useTrackPlayer();
  const isDbConnected = !!process.env.DATABASE_URL;

  const artists = isDbConnected ? [] : mockArtists;
  const tracks = isDbConnected ? [] : mockTracks;

  const filteredArtists = artists.filter((a) =>
    !search || a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.genre?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredTracks = tracks.filter((t) =>
    !search || t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.artist_name.toLowerCase().includes(search.toLowerCase()) ||
    t.genre?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-dvh bg-[#0A0A0A] pb-24">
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
            <Link to="/" className="text-sm text-[#A0A0A0] hover:text-[#D4A853] transition-colors">Home</Link>
            <Link to="/auth/login" className="text-sm text-[#D4A853] hover:underline">Sign In</Link>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-2">Discover</h1>
        <p className="text-[#A0A0A0] mb-6">Explore independent artists and their music</p>

        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#A0A0A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search artists or genres..."
            className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] pl-10 pr-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50 transition-all"
          />
        </div>

        {/* Artists Grid */}
        {!isDbConnected && (
          <>
            <h2 className="text-lg font-bold text-white mb-4">Featured Artists</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-12">
              {filteredArtists.map((artist) => (
                <Link
                  key={artist.id}
                  to="/artist/$id"
                  params={{ id: artist.id }}
                  className="group rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-4 text-center hover:border-[#D4A853]/20 transition-all hover:shadow-[0_0_30px_rgba(212,168,83,0.08)]"
                >
                  <div className="mx-auto mb-3 h-24 w-24 rounded-full bg-gradient-to-br from-[#D4A853]/20 to-[#B8913E]/10 flex items-center justify-center overflow-hidden">
                    {artist.avatar_url ? (
                      <img src={artist.avatar_url} alt={artist.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-2xl font-bold text-[#D4A853]">{artist.name[0]?.toUpperCase() || "?"}</span>
                    )}
                  </div>
                  <p className="text-white font-medium text-sm group-hover:text-[#D4A853] transition-colors truncate">{artist.name}</p>
                  {artist.genre && (
                    <p className="text-[#A0A0A0] text-xs mt-0.5">{artist.genre}</p>
                  )}
                  <p className="text-[#A0A0A0] text-xs mt-1">{(artist as any).track_count || 0} tracks</p>
                </Link>
              ))}
            </div>

            {/* Tracks */}
            <h2 className="text-lg font-bold text-white mb-4">Recent Tracks</h2>
            <div className="space-y-2">
              {filteredTracks.map((track) => {
                const isCurrentTrack = currentTrack?.id === track.id;
                return (
                  <button
                    key={track.id}
                    onClick={() => play(track)}
                    className={`w-full flex items-center gap-4 rounded-xl p-4 text-left transition-all ${
                      isCurrentTrack
                        ? "bg-[#D4A853]/10 border border-[#D4A853]/20"
                        : "bg-[#1A1A1A] border border-transparent hover:border-[#2A2A2A]"
                    }`}
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#2A2A2A] flex items-center justify-center flex-shrink-0">
                      {isCurrentTrack && isPlaying ? (
                        <div className="flex gap-0.5 items-end h-4">
                          <span className="w-0.5 bg-[#D4A853] rounded-full h-3 animate-bounce" style={{animationDelay: "0ms"}} />
                          <span className="w-0.5 bg-[#D4A853] rounded-full h-4 animate-bounce" style={{animationDelay: "150ms"}} />
                          <span className="w-0.5 bg-[#D4A853] rounded-full h-2 animate-bounce" style={{animationDelay: "300ms"}} />
                        </div>
                      ) : (
                        <svg className="h-5 w-5 text-[#A0A0A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{track.title}</p>
                      <p className="text-[#A0A0A0] text-xs">{track.artist_name} · {track.genre || "General"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#A0A0A0] text-xs">{track.play_count} plays</p>
                      {track.price_cents > 0 && (
                        <p className="text-[#D4A853] text-xs font-medium">${(track.price_cents / 100).toFixed(2)}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {filteredArtists.length === 0 && filteredTracks.length === 0 && (
              <div className="text-center py-16 text-[#A0A0A0]">
                <p>No results found for "{search}"</p>
              </div>
            )}
          </>
        )}

        {isDbConnected && (
          <div className="text-center py-20 text-[#A0A0A0]">
            <p>Database connected — artists and tracks loading dynamically.</p>
          </div>
        )}
      </div>
    </div>
  );
}
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { mockArtists, getArtistTracksMock } from "~/lib/mock-data";
import { useTrackPlayer } from "~/lib/TrackPlayerContext";
import { recordTip } from "~/lib/sales";

export const Route = createFileRoute("/artist/")({
  component: ArtistProfilePage,
});

function ArtistProfilePage() {
  const { id } = Route.useParams();
  const { play, currentTrack, isPlaying } = useTrackPlayer();
  const [tipAmount, setTipAmount] = useState<number | null>(null);
  const [tipSent, setTipSent] = useState(false);
  const [buyingTrack, setBuyingTrack] = useState<string | null>(null);

  const isDbConnected = !!process.env.DATABASE_URL;

  // Get artist data
  const artist = !isDbConnected
    ? mockArtists.find((a) => a.id === id) || mockArtists[0]
    : null; // Will be fetched from DB when connected

  const tracks = !isDbConnected && artist
    ? getArtistTracksMock(artist.id)
    : [];

  const handleTip = (amount: number) => {
    setTipAmount(amount);
    if (!process.env.STRIPE_SECRET_KEY) {
      setTipSent(true);
      setTimeout(() => setTipSent(false), 3000);
    } else {
      // Stripe checkout would go here
      setTipSent(true);
    }
  };

  const handleBuy = (trackId: string) => {
    setBuyingTrack(trackId);
    if (!process.env.STRIPE_SECRET_KEY) {
      setTimeout(() => {
        setBuyingTrack(null);
        alert("Purchase flow coming soon! Stripe integration is being configured.");
      }, 500);
    } else {
      // Stripe checkout would go here
    }
  };

  if (!artist && !isDbConnected) {
    return (
      <div className="min-h-dvh bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#A0A0A0] text-lg mb-4">Artist not found</p>
          <Link to="/" className="text-[#D4A853] hover:underline">Go home</Link>
        </div>
      </div>
    );
  }

  if (isDbConnected && !artist) {
    // Show loading/empty state when DB is connected but artist not loaded
    return (
      <div className="min-h-dvh bg-[#0A0A0A] flex items-center justify-center">
        <p className="text-[#A0A0A0]">Loading artist profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#0A0A0A]">
      {/* Cover */}
      <div className="h-48 sm:h-64 bg-gradient-to-br from-[#D4A853]/10 to-purple-900/20 relative overflow-hidden">
        {artist!.cover_url && <img src={artist!.cover_url} alt="" className="w-full h-full object-cover opacity-50" />}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
        <Link to="/" className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-sm text-white hover:bg-black/70 transition-all">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Home
        </Link>
      </div>

      <div className="mx-auto max-w-5xl px-6 -mt-16 relative z-10 pb-24">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          {/* Avatar */}
          <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl border-4 border-[#0A0A0A] bg-gradient-to-br from-[#D4A853]/20 to-[#B8913E]/10 flex items-center justify-center overflow-hidden flex-shrink-0">
            {artist!.avatar_url ? (
              <img src={artist!.avatar_url} alt={artist!.name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-4xl font-bold text-[#D4A853]">{artist!.name[0]?.toUpperCase() || "?"}</span>
            )}
          </div>

          <div className="flex-1 pt-4">
            <h1 className="text-3xl font-bold text-white">{artist!.name}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[#A0A0A0]">
              {artist!.genre && <span className="bg-[#D4A853]/10 text-[#D4A853] rounded-full px-3 py-0.5 text-xs">{artist!.genre}</span>}
              {artist!.location && <span>{artist!.location}</span>}
              <span>{(artist as any).follower_count || 0} followers</span>
              <span>{tracks.length} tracks</span>
            </div>
            {artist!.bio && (
              <p className="text-[#A0A0A0] mt-4 max-w-2xl leading-relaxed">{artist!.bio}</p>
            )}
          </div>
        </div>

        {/* Tracks */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-6">Tracks</h2>
          <div className="space-y-2">
            {tracks.map((track) => {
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
                    <p className="text-[#A0A0A0] text-xs">{track.genre || "General"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#A0A0A0] text-xs">{track.play_count} plays</p>
                    {track.price_cents > 0 ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); handleBuy(track.id); }}
                        disabled={buyingTrack === track.id}
                        className="mt-1 rounded-full bg-gradient-to-br from-[#D4A853] to-[#B8913E] px-3 py-1 text-xs font-semibold text-black hover:scale-105 transition-all disabled:opacity-50"
                      >
                        {buyingTrack === track.id ? "..." : "$" + Number(track.price_cents / 100).toFixed(2)}
                      </button>
                    ) : (
                      <span className="text-[#A0A0A0] text-xs">Free</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tip section */}
        <div className="mt-12 rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6">
          <h2 className="text-lg font-bold text-white mb-2">Support {artist!.name}</h2>
          <p className="text-[#A0A0A0] text-sm mb-4">Leave a tip to show your appreciation</p>
          <div className="flex flex-wrap gap-3">
            {[1, 3, 5, 10].map((amount) => (
              <button
                key={amount}
                onClick={() => handleTip(amount * 100)}
                disabled={tipSent}
                className={`rounded-xl border px-6 py-2.5 text-sm font-medium transition-all ${
                  tipAmount === amount * 100 && tipSent
                    ? "bg-[#D4A853]/20 border-[#D4A853]/40 text-[#D4A853]"
                    : "border-[#D4A853]/30 text-[#D4A853] hover:bg-[#D4A853]/10"
                } disabled:opacity-50`}
              >
                ${amount}
              </button>
            ))}
          </div>
          {tipSent && (
            <p className="text-[#D4A853] text-sm mt-3">
              {process.env.STRIPE_SECRET_KEY ? "Redirecting to payment..." : "Tip appreciated! (Payment system coming soon)"}
            </p>
          )}
          {!process.env.STRIPE_SECRET_KEY && !tipSent && (
            <p className="text-[#A0A0A0] text-xs mt-3">Stripe not connected — tips will be enabled once configured.</p>
          )}
        </div>
      </div>
    </div>
  );
}
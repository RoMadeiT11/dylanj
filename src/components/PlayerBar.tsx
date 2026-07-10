import { useTrackPlayer } from "~/lib/TrackPlayerContext";

export default function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    togglePlay,
    seek,
    setVolume,
    next,
    prev,
  } = useTrackPlayer();

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    seek(pos * duration);
  };

  if (!currentTrack) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#2A2A2A]/30 bg-[#0A0A0A]/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-3 flex items-center">
          <p className="text-sm text-[#A0A0A0]">No track selected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#2A2A2A]/30 bg-[#0A0A0A]/95 backdrop-blur-xl">
      {/* Progress bar */}
      <div
        className="h-1 bg-[#2A2A2A] cursor-pointer group absolute top-0 left-0 right-0"
        onClick={handleSeek}
      >
        <div
          className="h-full bg-gradient-to-r from-[#D4A853] to-[#E8C87A] transition-all duration-200 relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-[#E8C87A] opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-3 flex items-center justify-between gap-4">
        {/* Left: Track info */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#D4A853]/20 to-[#B8913E]/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
            {currentTrack.cover_art_url ? (
              <img src={currentTrack.cover_art_url} alt="" className="h-full w-full object-cover" />
            ) : (
              <svg className="h-5 w-5 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{currentTrack.title}</p>
            <p className="text-xs text-[#A0A0A0] truncate">{currentTrack.artist_name}</p>
          </div>
        </div>

        {/* Center: Controls */}
        <div className="flex items-center gap-3">
          <button onClick={prev} className="text-[#A0A0A0] hover:text-white transition-colors">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>
          <button
            onClick={togglePlay}
            className="h-8 w-8 rounded-full bg-gradient-to-br from-[#D4A853] to-[#B8913E] flex items-center justify-center text-black hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            ) : (
              <svg className="h-4 w-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <button onClick={next} className="text-[#A0A0A0] hover:text-white transition-colors">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>

        {/* Right: Time & Volume */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          <span className="text-xs text-[#A0A0A0] w-16 text-right">{formatTime(currentTime)} / {formatTime(duration)}</span>
          <div className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5 text-[#A0A0A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 accent-[#D4A853] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
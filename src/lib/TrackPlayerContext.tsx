import { createContext, useContext, useRef, useState, useCallback, useEffect, type ReactNode } from "react";

export interface TrackData {
  id: string;
  title: string;
  artist_name: string;
  artist_id?: string;
  audio_url: string;
  cover_art_url?: string;
  duration_seconds?: number;
}

interface TrackPlayerContextType {
  currentTrack: TrackData | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  queue: TrackData[];
  play: (track: TrackData) => void;
  togglePlay: () => void;
  pause: () => void;
  resume: () => void;
  seek: (time: number) => void;
  setVolume: (v: number) => void;
  next: () => void;
  prev: () => void;
  addToQueue: (track: TrackData) => void;
  clearQueue: () => void;
  playHistory: TrackData[];
}

const TrackPlayerContext = createContext<TrackPlayerContextType | null>(null);

export function TrackPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<TrackData | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.7);
  const [queue, setQueue] = useState<TrackData[]>([]);
  const [playHistory, setPlayHistory] = useState<TrackData[]>([]);

  // Create audio element once
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = 0.7;
    }
    const audio = audioRef.current;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMeta = () => setDuration(audio.duration);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      setIsPlaying(false);
      // Auto-play next
      const nextTrack = queue[0];
      if (nextTrack) {
        playTrack(nextTrack);
        setQueue((q) => q.slice(1));
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const playTrack = useCallback((track: TrackData) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = track.audio_url;
    audio.play().catch(() => {});
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(track.duration_seconds || 0);
    setPlayHistory((h) => [track, ...h].slice(0, 50));
  }, []);

  const play = useCallback((track: TrackData) => {
    if (currentTrack?.id === track.id) {
      // Toggle play/pause for same track
      const audio = audioRef.current;
      if (audio) {
        if (audio.paused) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      }
      return;
    }
    playTrack(track);
  }, [currentTrack, playTrack]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    audioRef.current?.play().catch(() => {});
  }, []);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  const setVolume = useCallback((v: number) => {
    if (audioRef.current) {
      audioRef.current.volume = v;
    }
    setVolumeState(v);
  }, []);

  const next = useCallback(() => {
    if (queue.length > 0) {
      const nextTrack = queue[0];
      setQueue((q) => q.slice(1));
      playTrack(nextTrack);
    }
  }, [queue, playTrack]);

  const prev = useCallback(() => {
    // If more than 3 seconds in, restart current track
    if (currentTime > 3) {
      seek(0);
      return;
    }
    // Otherwise go to previous in history
    if (playHistory.length > 1) {
      const prevTrack = playHistory[1];
      setPlayHistory((h) => [prevTrack, ...h.slice(2)]);
      playTrack(prevTrack);
    }
  }, [currentTime, playHistory, seek, playTrack]);

  const addToQueue = useCallback((track: TrackData) => {
    setQueue((q) => [...q, track]);
  }, []);

  const clearQueue = useCallback(() => {
    setQueue([]);
  }, []);

  return (
    <TrackPlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        currentTime,
        duration,
        volume,
        queue,
        play,
        togglePlay,
        pause,
        resume,
        seek,
        setVolume,
        next,
        prev,
        addToQueue,
        clearQueue,
        playHistory,
      }}
    >
      {children}
    </TrackPlayerContext.Provider>
  );
}

export function useTrackPlayer() {
  const ctx = useContext(TrackPlayerContext);
  if (!ctx) throw new Error("useTrackPlayer must be used within TrackPlayerProvider");
  return ctx;
}
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

function dbAvailable(): boolean {
  return !!process.env.DATABASE_URL;
}

// ─── Get artist profile + stats ───

export const getArtistDashboard = createServerFn({ method: "GET" })
  .validator((data: { artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected." };
    }

    try {
      const db = sql();

      const artist = await db`
        SELECT id, name, email, bio, genre, location, avatar_url, cover_url, created_at
        FROM artists WHERE id = ${data.artistId}
      `;
      if (artist.length === 0) return { error: "Artist not found." };

      const tracks = await db`
        SELECT id, title, genre, play_count, created_at
        FROM tracks WHERE artist_id = ${data.artistId}
        ORDER BY created_at DESC
      `;

      const totalPlays = tracks.reduce((sum: number, t: any) => sum + (t.play_count || 0), 0);

      const followers = await db`
        SELECT COUNT(*) as count FROM follows WHERE artist_id = ${data.artistId}
      `;

      return {
        success: true,
        artist: artist[0],
        tracks,
        totalPlays,
        followerCount: followers[0]?.count || 0,
        totalTracks: tracks.length,
      };
    } catch {
      return { error: "Failed to load dashboard." };
    }
  });

// ─── Update artist profile ───

export const updateArtistProfile = createServerFn({ method: "POST" })
  .validator((input: {
    artistId: string;
    name?: string;
    bio?: string;
    genre?: string;
    location?: string;
    avatar_url?: string;
    cover_url?: string;
  }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected." };
    }

    const { artistId, ...updates } = data;
    const fields = Object.entries(updates).filter(([_, v]) => v !== undefined);

    if (fields.length === 0) {
      return { error: "No fields to update." };
    }

    try {
      const db = sql();
      const setClauses = fields.map(([key]) => `${key} = ${db(key)}`);

      // We need to do this differently for Neon — use individual updates
      for (const [key, value] of fields) {
        if (value !== undefined) {
          await db`
            UPDATE artists SET ${db(key)} = ${value} WHERE id = ${artistId}
          `;
        }
      }

      return { success: true };
    } catch {
      return { error: "Failed to update profile." };
    }
  });

// ─── Upload track ───

export const uploadTrack = createServerFn({ method: "POST" })
  .validator((input: {
    artistId: string;
    title: string;
    genre?: string;
    description?: string;
    audio_url: string;
    cover_art_url?: string;
    price_cents?: number;
    duration_seconds?: number;
  }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected." };
    }

    if (!data.title || !data.audio_url) {
      return { error: "Title and audio file are required." };
    }

    try {
      const db = sql();
      const result = await db`
        INSERT INTO tracks (artist_id, title, genre, description, audio_url, cover_art_url, price_cents, duration_seconds)
        VALUES (${data.artistId}, ${data.title}, ${data.genre || null}, ${data.description || null},
                ${data.audio_url}, ${data.cover_art_url || null}, ${data.price_cents || 0}, ${data.duration_seconds || 0})
        RETURNING id, title, created_at
      `;

      return { success: true, track: result[0] };
    } catch (err) {
      return { error: "Failed to upload track." };
    }
  });

// ─── Get artist tracks ───

export const getArtistTracks = createServerFn({ method: "GET" })
  .validator((data: { artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return [];
    }

    try {
      const db = sql();
      return await db`
        SELECT id, title, genre, description, audio_url, cover_art_url, price_cents,
               duration_seconds, play_count, created_at
        FROM tracks WHERE artist_id = ${data.artistId}
        ORDER BY created_at DESC
      `;
    } catch {
      return [];
    }
  });

// ─── Delete track ───

export const deleteTrack = createServerFn({ method: "POST" })
  .validator((data: { trackId: string; artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected." };
    }

    try {
      const db = sql();
      await db`
        DELETE FROM tracks WHERE id = ${data.trackId} AND artist_id = ${data.artistId}
      `;
      return { success: true };
    } catch {
      return { error: "Failed to delete track." };
    }
  });

// ─── Toggle track visibility (set price to -1 for hidden) ───

export const toggleTrackVisibility = createServerFn({ method: "POST" })
  .validator((data: { trackId: string; artistId: string; hidden: boolean }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected." };
    }

    try {
      const db = sql();
      if (data.hidden) {
        await db`
          UPDATE tracks SET play_count = -1 WHERE id = ${data.trackId} AND artist_id = ${data.artistId}
        `;
      } else {
        await db`
          UPDATE tracks SET play_count = 0 WHERE id = ${data.trackId} AND artist_id = ${data.artistId} AND play_count = -1
        `;
      }
      return { success: true };
    } catch {
      return { error: "Failed to toggle visibility." };
    }
  });
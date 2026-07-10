import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

function dbAvailable(): boolean {
  return !!process.env.DATABASE_URL;
}

// ─── Get public artist profile ───

export const getPublicArtist = createServerFn({ method: "GET" })
  .validator((data: { artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) return { error: "DB not connected" };

    try {
      const db = sql();
      const artist = await db`
        SELECT id, name, bio, genre, location, avatar_url, cover_url, created_at
        FROM artists WHERE id = ${data.artistId}
      `;
      if (artist.length === 0) return { error: "Artist not found" };

      const tracks = await db`
        SELECT id, title, genre, description, audio_url, cover_art_url,
               price_cents, duration_seconds, play_count, created_at
        FROM tracks WHERE artist_id = ${data.artistId} AND (play_count >= 0 OR play_count IS NULL)
        ORDER BY created_at DESC
      `;

      const followerCount = await db`
        SELECT COUNT(*) as count FROM follows WHERE artist_id = ${data.artistId}
      `;

      return {
        success: true,
        artist: artist[0],
        tracks,
        followerCount: followerCount[0]?.count || 0,
      };
    } catch {
      return { error: "Failed to load artist" };
    }
  });

// ─── Get all artists (for discovery) ───

export const getAllArtists = createServerFn({ method: "GET" })
  .handler(async () => {
    if (!dbAvailable()) return [];

    try {
      const db = sql();
      return await db`
        SELECT id, name, genre, bio, avatar_url,
          (SELECT COUNT(*) FROM tracks WHERE artist_id = artists.id) as track_count
        FROM artists
        ORDER BY name ASC
      `;
    } catch {
      return [];
    }
  });

// ─── Get all tracks (for discovery) ───

export const getAllTracks = createServerFn({ method: "GET" })
  .handler(async () => {
    if (!dbAvailable()) return [];

    try {
      const db = sql();
      return await db`
        SELECT t.id, t.title, t.genre, t.description, t.audio_url, t.cover_art_url,
               t.duration_seconds, t.play_count, t.created_at,
               a.id as artist_id, a.name as artist_name, a.avatar_url as artist_avatar
        FROM tracks t
        JOIN artists a ON t.artist_id = a.id
        WHERE t.play_count >= 0 OR t.play_count IS NULL
        ORDER BY t.created_at DESC
        LIMIT 50
      `;
    } catch {
      return [];
    }
  });

// ─── Follow/unfollow artist ───

export const followArtist = createServerFn({ method: "POST" })
  .validator((data: { followerType: "fan" | "artist"; followerId: string; artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) return { error: "DB not connected" };

    try {
      const db = sql();
      await db`
        INSERT INTO follows (follower_type, follower_id, artist_id)
        VALUES (${data.followerType}, ${data.followerId}, ${data.artistId})
        ON CONFLICT DO NOTHING
      `;
      return { success: true };
    } catch {
      return { error: "Failed to follow" };
    }
  });

export const unfollowArtist = createServerFn({ method: "POST" })
  .validator((data: { followerType: "fan" | "artist"; followerId: string; artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) return { error: "DB not connected" };

    try {
      const db = sql();
      await db`
        DELETE FROM follows
        WHERE follower_type = ${data.followerType} AND follower_id = ${data.followerId} AND artist_id = ${data.artistId}
      `;
      return { success: true };
    } catch {
      return { error: "Failed to unfollow" };
    }
  });

// ─── Increment play count ───

export const incrementPlayCount = createServerFn({ method: "POST" })
  .validator((data: { trackId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) return null;

    try {
      const db = sql();
      await db`
        UPDATE tracks SET play_count = play_count + 1 WHERE id = ${data.trackId}
      `;
      return { success: true };
    } catch {
      return null;
    }
  });
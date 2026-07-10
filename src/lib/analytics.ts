import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

function dbAvailable(): boolean {
  return !!process.env.DATABASE_URL;
}

// Get analytics data for an artist
export const getArtistAnalytics = createServerFn({ method: "GET" })
  .validator((data: { artistId: string; days?: number }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "DB not connected" };
    }

    const { artistId, days = 30 } = data;
    const since = new Date(Date.now() - days * 86400000).toISOString();

    try {
      const db = sql();

      // Total plays
      const plays = await db`
        SELECT COALESCE(SUM(play_count), 0) as total_plays
        FROM tracks WHERE artist_id = ${artistId}
      `;

      // Total sales
      const sales = await db`
        SELECT COUNT(*) as total_sales, COALESCE(SUM(amount_cents), 0) as total_revenue
        FROM sales WHERE item_id IN (SELECT id FROM tracks WHERE artist_id = ${artistId})
        AND created_at >= ${since}
      `;

      // Follower count
      const followers = await db`
        SELECT COUNT(*) as count FROM follows WHERE artist_id = ${artistId}
      `;

      // Top tracks
      const topTracks = await db`
        SELECT id, title, play_count, created_at
        FROM tracks WHERE artist_id = ${artistId}
        ORDER BY play_count DESC LIMIT 10
      `;

      // Plays over time (daily)
      const playsOverTime = await db`
        SELECT DATE(created_at) as date, COUNT(*) as plays
        FROM tracks WHERE artist_id = ${artistId}
        GROUP BY DATE(created_at)
        ORDER BY date DESC LIMIT ${days}
      `;

      return {
        success: true,
        totalPlays: plays[0]?.total_plays || 0,
        totalSales: sales[0]?.total_sales || 0,
        totalRevenue: sales[0]?.total_revenue || 0,
        followerCount: followers[0]?.count || 0,
        topTracks: topTracks,
        playsOverTime: playsOverTime.reverse(),
      };
    } catch {
      return { error: "Failed to load analytics" };
    }
  });
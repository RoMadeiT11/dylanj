import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

function dbAvailable(): boolean {
  return !!process.env.DATABASE_URL;
}

// ─── Record a sale ───

export const recordSale = createServerFn({ method: "POST" })
  .validator((data: {
    buyerType: "fan" | "artist";
    buyerId: string;
    itemType: "track" | "album";
    itemId: string;
    amountCents: number;
    commissionCents: number;
  }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { success: true, mock: true };
    }

    try {
      const db = sql();
      await db`
        INSERT INTO sales (buyer_type, buyer_id, item_type, item_id, amount_cents, commission_cents)
        VALUES (${data.buyerType}, ${data.buyerId}, ${data.itemType}, ${data.itemId}, ${data.amountCents}, ${data.commissionCents})
      `;
      return { success: true };
    } catch {
      return { error: "Failed to record sale" };
    }
  });

// ─── Get fan's purchased items ───

export const getPurchasedItems = createServerFn({ method: "GET" })
  .validator((data: { buyerType: string; buyerId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) return [];

    try {
      const db = sql();
      return await db`
        SELECT s.id, s.item_type, s.item_id, s.amount_cents, s.created_at,
               t.title as track_title, t.audio_url, t.cover_art_url,
               a.name as artist_name, a.id as artist_id
        FROM sales s
        LEFT JOIN tracks t ON s.item_type = 'track' AND s.item_id = t.id
        LEFT JOIN artists a ON t.artist_id = a.id
        WHERE s.buyer_type = ${data.buyerType} AND s.buyer_id = ${data.buyerId}
        ORDER BY s.created_at DESC
      `;
    } catch {
      return [];
    }
  });

// ─── Record a tip ───

export const recordTip = createServerFn({ method: "POST" })
  .validator((data: {
    tipperType: "fan" | "artist";
    tipperId: string;
    artistId: string;
    amountCents: number;
  }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { success: true, mock: true };
    }

    try {
      const db = sql();
      // Record tip as a sale with special type
      await db`
        INSERT INTO sales (buyer_type, buyer_id, item_type, item_id, amount_cents, commission_cents)
        VALUES (${data.tipperType}, ${data.tipperId}, 'tip', ${data.artistId}, ${data.amountCents}, 0)
      `;
      return { success: true };
    } catch {
      return { error: "Failed to record tip" };
    }
  });

// ─── Get artist's sales stats ───

export const getArtistSalesStats = createServerFn({ method: "GET" })
  .validator((data: { artistId: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { totalSales: 0, totalRevenue: 0, totalTips: 0, recentSales: [] };
    }

    try {
      const db = sql();
      const sales = await db`
        SELECT item_type, amount_cents, commission_cents, created_at
        FROM sales WHERE item_id IN (SELECT id FROM tracks WHERE artist_id = ${data.artistId})
        ORDER BY created_at DESC LIMIT 20
      `;

      const tips = await db`
        SELECT amount_cents, created_at
        FROM sales WHERE item_type = 'tip' AND item_id = ${data.artistId}
        ORDER BY created_at DESC LIMIT 20
      `;

      const totalSales = sales.length;
      const totalRevenue = sales.reduce((sum: number, s: any) => sum + (s.amount_cents || 0), 0);
      const totalTips = tips.reduce((sum: number, t: any) => sum + (t.amount_cents || 0), 0);

      return { totalSales, totalRevenue, totalTips, recentSales: sales.slice(0, 5) };
    } catch {
      return { totalSales: 0, totalRevenue: 0, totalTips: 0, recentSales: [] };
    }
  });
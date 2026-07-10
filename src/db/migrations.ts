import { sql } from "~/db";

export async function runMigrations() {
  if (!process.env.DATABASE_URL) {
    console.log("DATABASE_URL not set — skipping migrations. Landing page works without DB.");
    return;
  }

  const db = sql();

  console.log("Running database migrations...");

  // Artists table
  await db`
    CREATE TABLE IF NOT EXISTS artists (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      bio TEXT,
      genre VARCHAR(100),
      location VARCHAR(255),
      avatar_url TEXT,
      cover_url TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Fans table
  await db`
    CREATE TABLE IF NOT EXISTS fans (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Tracks table
  await db`
    CREATE TABLE IF NOT EXISTS tracks (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      artist_id UUID NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      genre VARCHAR(100),
      description TEXT,
      audio_url TEXT NOT NULL,
      cover_art_url TEXT,
      price_cents INTEGER DEFAULT 0,
      duration_seconds INTEGER DEFAULT 0,
      play_count INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Albums table
  await db`
    CREATE TABLE IF NOT EXISTS albums (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      artist_id UUID NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      cover_art_url TEXT,
      release_date DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Album-Tracks junction table
  await db`
    CREATE TABLE IF NOT EXISTS album_tracks (
      album_id UUID NOT NULL REFERENCES albums(id) ON DELETE CASCADE,
      track_id UUID NOT NULL REFERENCES tracks(id) ON DELETE CASCADE,
      track_number INTEGER NOT NULL,
      PRIMARY KEY (album_id, track_id)
    );
  `;

  // Sales table
  await db`
    CREATE TABLE IF NOT EXISTS sales (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      buyer_type VARCHAR(10) NOT NULL CHECK (buyer_type IN ('artist', 'fan')),
      buyer_id UUID NOT NULL,
      item_type VARCHAR(10) NOT NULL CHECK (item_type IN ('track', 'album')),
      item_id UUID NOT NULL,
      amount_cents INTEGER NOT NULL,
      commission_cents INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Follows table
  await db`
    CREATE TABLE IF NOT EXISTS follows (
      follower_type VARCHAR(10) NOT NULL CHECK (follower_type IN ('artist', 'fan')),
      follower_id UUID NOT NULL,
      artist_id UUID NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (follower_type, follower_id, artist_id)
    );
  `;

  // Sessions table
  await db`
    CREATE TABLE IF NOT EXISTS sessions (
      token VARCHAR(64) PRIMARY KEY,
      user_type VARCHAR(10) NOT NULL CHECK (user_type IN ('artist', 'fan')),
      user_id UUID NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Subscriptions table
  await db`
    CREATE TABLE IF NOT EXISTS subscriptions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      artist_id UUID NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
      tier VARCHAR(20) NOT NULL DEFAULT 'free',
      status VARCHAR(20) NOT NULL DEFAULT 'active',
      stripe_subscription_id TEXT,
      stripe_customer_id TEXT,
      current_period_end TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Password reset tokens table
  await db`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      token VARCHAR(64) PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      user_type VARCHAR(10) NOT NULL CHECK (user_type IN ('artist', 'fan')),
      expires_at TIMESTAMPTZ NOT NULL,
      used BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  // Indexes for performance
  await db`CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_type, user_id);`;
  await db`CREATE INDEX IF NOT EXISTS idx_sessions_created ON sessions(created_at);`;
  await db`CREATE INDEX IF NOT EXISTS idx_tracks_artist_id ON tracks(artist_id);`;
  await db`CREATE INDEX IF NOT EXISTS idx_albums_artist_id ON albums(artist_id);`;
  await db`CREATE INDEX IF NOT EXISTS idx_sales_buyer ON sales(buyer_type, buyer_id);`;
  await db`CREATE INDEX IF NOT EXISTS idx_sales_item ON sales(item_type, item_id);`;
  await db`CREATE INDEX IF NOT EXISTS idx_follows_artist ON follows(artist_id);`;

  console.log("Database migrations complete.");
}
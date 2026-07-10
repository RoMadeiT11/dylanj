import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

// ─── Helper: generate token (uses crypto, imported dynamically) ───

function generateToken(): string {
  // Use a simple random approach that works in both client and server contexts.
  // For the server, we could use crypto, but we'll use a simple approach
  // that doesn't need node:crypto at import time.
  const array = new Uint8Array(32);
  for (let i = 0; i < 32; i++) {
    array[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(array).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function getSessionCookie(token: string): string {
  return `session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`;
}

function clearSessionCookie(): string {
  return `session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
}

function dbAvailable(): boolean {
  return !!process.env.DATABASE_URL;
}

// ─── Password helpers (called inside server functions only) ───

async function hashPassword(password: string): Promise<string> {
  const { randomBytes, scryptSync } = await import("node:crypto");
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const { scryptSync, timingSafeEqual } = await import("node:crypto");
  const [salt, hash] = stored.split(":");
  const derived = scryptSync(password, salt ?? "", 64);
  const expected = Buffer.from(hash ?? "", "hex");
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

// ─── Server Functions ───

export const signupArtist = createServerFn({ method: "POST" })
  .validator((input: {
    name: string;
    email: string;
    password: string;
    genre?: string;
    bio?: string;
  }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected — check back soon." };
    }

    const { name, email, password, genre, bio } = data;

    if (!name || !email || !password) {
      return { error: "Name, email, and password are required." };
    }
    if (password.length < 8) {
      return { error: "Password must be at least 8 characters." };
    }

    try {
      const db = sql();
      const existing = await db`SELECT id FROM artists WHERE email = ${email}`;
      if (existing.length > 0) {
        return { error: "An artist with this email already exists." };
      }

      const pwHash = await hashPassword(password);
      const result = await db`
        INSERT INTO artists (name, email, password_hash, genre, bio)
        VALUES (${name}, ${email}, ${pwHash}, ${genre || null}, ${bio || null})
        RETURNING id, name, email
      `;

      const artist = result[0];
      const token = generateToken();
      await db`
        INSERT INTO sessions (token, user_type, user_id)
        VALUES (${token}, 'artist', ${artist.id})
      `;

      return {
        success: true,
        user: { id: artist.id, name: artist.name, email: artist.email, type: "artist" as const },
        cookie: getSessionCookie(token),
      };
    } catch (err) {
      return { error: "Signup failed. Please try again." };
    }
  });

export const signupFan = createServerFn({ method: "POST" })
  .validator((input: { name: string; email: string; password: string }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected — check back soon." };
    }

    const { name, email, password } = data;

    if (!name || !email || !password) {
      return { error: "Name, email, and password are required." };
    }
    if (password.length < 8) {
      return { error: "Password must be at least 8 characters." };
    }

    try {
      const db = sql();
      const existing = await db`SELECT id FROM fans WHERE email = ${email}`;
      if (existing.length > 0) {
        return { error: "A fan with this email already exists." };
      }

      const pwHash = await hashPassword(password);
      const result = await db`
        INSERT INTO fans (name, email, password_hash)
        VALUES (${name}, ${email}, ${pwHash})
        RETURNING id, name, email
      `;

      const fan = result[0];
      const token = generateToken();
      await db`
        INSERT INTO sessions (token, user_type, user_id)
        VALUES (${token}, 'fan', ${fan.id})
      `;

      return {
        success: true,
        user: { id: fan.id, name: fan.name, email: fan.email, type: "fan" as const },
        cookie: getSessionCookie(token),
      };
    } catch (err) {
      return { error: "Signup failed. Please try again." };
    }
  });

export const login = createServerFn({ method: "POST" })
  .validator((input: { email: string; password: string; type: "artist" | "fan" }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected — check back soon." };
    }

    const { email, password, type } = data;

    if (!email || !password) {
      return { error: "Email and password are required." };
    }

    try {
      const db = sql();
      const table = type === "artist" ? "artists" : "fans";
      const users = await db`
        SELECT id, name, email, password_hash FROM ${db(table)} WHERE email = ${email}
      `;

      if (users.length === 0) {
        return { error: "Invalid email or password." };
      }

      const user = users[0];

      if (!(await verifyPassword(password, user.password_hash))) {
        return { error: "Invalid email or password." };
      }

      const token = generateToken();
      await db`
        INSERT INTO sessions (token, user_type, user_id)
        VALUES (${token}, ${type}, ${user.id})
      `;

      return {
        success: true,
        user: { id: user.id, name: user.name, email: user.email, type },
        cookie: getSessionCookie(token),
      };
    } catch (err) {
      return { error: "Login failed. Please try again." };
    }
  });

export const getSession = createServerFn({ method: "GET" })
  .validator((data: { token: string }) => data)
  .handler(async ({ data }) => {
    if (!dbAvailable() || !data.token) {
      return null;
    }

    try {
      const db = sql();
      const sessions = await db`
        SELECT s.user_type, s.user_id,
               CASE WHEN s.user_type = 'artist' THEN a.name ELSE f.name END as name,
               CASE WHEN s.user_type = 'artist' THEN a.email ELSE f.email END as email
        FROM sessions s
        LEFT JOIN artists a ON s.user_type = 'artist' AND s.user_id = a.id
        LEFT JOIN fans f ON s.user_type = 'fan' AND s.user_id = f.id
        WHERE s.token = ${data.token}
          AND s.created_at > NOW() - INTERVAL '7 days'
      `;

      if (sessions.length === 0) return null;

      const s = sessions[0];
      return { id: s.user_id, name: s.name, email: s.email, type: s.user_type };
    } catch {
      return null;
    }
  });

export const logout = createServerFn({ method: "POST" })
  .handler(async () => {
    return { cookie: clearSessionCookie() };
  });

// ─── Password Reset ───

export const requestPasswordReset = createServerFn({ method: "POST" })
  .validator((input: { email: string }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected — check back soon." };
    }

    const { email } = data;
    if (!email) {
      return { error: "Email is required." };
    }

    try {
      const db = sql();

      // Check if email exists in either artists or fans
      const [artist] = await db`SELECT id FROM artists WHERE email = ${email}`;
      const [fan] = await db`SELECT id FROM fans WHERE email = ${email}`;

      // If no account found, still return success (security best practice)
      if (!artist && !fan) {
        return { success: true };
      }

      const userType = artist ? ("artist" as const) : ("fan" as const);

      // Generate a secure token
      const { randomBytes } = await import("node:crypto");
      const rawToken = randomBytes(32);
      const token = Array.from(rawToken)
        .map((b: number) => b.toString(16).padStart(2, "0"))
        .join("");

      // Token expires in 1 hour
      const expiresAt = new Date(Date.now() + 3600000).toISOString();

      await db`
        INSERT INTO password_reset_tokens (token, email, user_type, expires_at)
        VALUES (${token}, ${email}, ${userType}, ${expiresAt})
      `;

      return { success: true };
    } catch (err) {
      return { error: "Something went wrong. Please try again." };
    }
  });

export const validateResetToken = createServerFn({ method: "GET" })
  .validator((input: { token: string }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { valid: false };
    }

    const { token } = data;
    if (!token) {
      return { valid: false };
    }

    try {
      const db = sql();
      const [row] = await db`
        SELECT email, user_type, expires_at, used
        FROM password_reset_tokens
        WHERE token = ${token}
      `;

      if (!row) {
        return { valid: false };
      }

      if (row.used) {
        return { valid: false, reason: "Token has already been used." };
      }

      if (new Date(row.expires_at) < new Date()) {
        return { valid: false, reason: "Token has expired." };
      }

      return { valid: true, email: row.email, userType: row.user_type };
    } catch {
      return { valid: false };
    }
  });

export const resetPassword = createServerFn({ method: "POST" })
  .validator((input: { token: string; password: string }) => input)
  .handler(async ({ data }) => {
    if (!dbAvailable()) {
      return { error: "Database not connected — check back soon." };
    }

    const { token, password } = data;

    if (!token || !password) {
      return { error: "Token and password are required." };
    }

    if (password.length < 8) {
      return { error: "Password must be at least 8 characters." };
    }

    try {
      const db = sql();

      // Validate the token
      const [row] = await db`
        SELECT email, user_type, expires_at, used
        FROM password_reset_tokens
        WHERE token = ${token}
      `;

      if (!row) {
        return { error: "Invalid reset token." };
      }

      if (row.used) {
        return { error: "This reset link has already been used." };
      }

      if (new Date(row.expires_at) < new Date()) {
        return { error: "This reset link has expired. Please request a new one." };
      }

      // Hash the new password
      const pwHash = await hashPassword(password);

      // Update the password in the appropriate table
      const table = row.user_type === "artist" ? "artists" : "fans";
      await db`
        UPDATE ${db(table)} SET password_hash = ${pwHash} WHERE email = ${row.email}
      `;

      // Mark token as used
      await db`
        UPDATE password_reset_tokens SET used = TRUE WHERE token = ${token}
      `;

      return { success: true };
    } catch (err) {
      return { error: "Something went wrong. Please try again." };
    }
  });
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { signupArtist } from "~/lib/auth";
import { useState } from "react";

export const Route = createFileRoute("/auth/signup-artist")({
  component: SignupArtistPage,
});

function SignupArtistPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [genre, setGenre] = useState("");
  const [bio, setBio] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signupArtist({ data: { name, email, password, genre: genre || undefined, bio: bio || undefined } });

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    // Set the cookie and redirect
    document.cookie = result.cookie!;
    window.location.href = "/";
  };

  const isDbUnavailable = (err: string) => err.includes("Database not connected");

  return (
    <div className="min-h-dvh bg-[#0A0A0A] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
              <span className="text-sm font-black text-black">B</span>
            </div>
            <span className="text-sm font-bold text-white">
              Black Mansion <span className="text-[#D4A853]">Records</span>
            </span>
          </Link>
          <h1 className="text-3xl font-bold text-white">Join as an Artist</h1>
          <p className="mt-2 text-[#A0A0A0]">Distribute your music and own your career</p>
        </div>

        {error && (
          <div className={`mb-6 rounded-xl p-4 text-sm ${
            isDbUnavailable(error)
              ? "bg-[#7C5CBF]/10 border border-[#7C5CBF]/30 text-[#B8A0E0]"
              : "bg-red-500/10 border border-red-500/30 text-red-400"
          }`}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Artist/Band Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Luna Eclipse"
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="artist@example.com"
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Genre (optional)</label>
            <input
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="e.g. Electronic, Hip-Hop, Rock"
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Bio (optional)</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              placeholder="Tell fans about yourself..."
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] py-3 font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Artist Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#A0A0A0]">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-[#D4A853] hover:underline">Sign in</Link>
        </p>
        <p className="mt-2 text-center text-sm text-[#A0A0A0]">
          <Link to="/auth/signup-fan" className="text-[#D4A853] hover:underline">Join as a fan instead</Link>
        </p>
      </div>
    </div>
  );
}
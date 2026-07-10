import { createFileRoute, Link } from "@tanstack/react-router";
import { login } from "~/lib/auth";
import { useState } from "react";

export const Route = createFileRoute("/auth/login")({
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState<"artist" | "fan">("artist");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login({ data: { email, password, type } });

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    document.cookie = result.cookie!;
    window.location.href = "/";
  };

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
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="mt-2 text-[#A0A0A0]">Sign in to your account</p>
        </div>

        {error && (
          <div className={`mb-6 rounded-xl p-4 text-sm ${
            error.includes("Database")
              ? "bg-[#7C5CBF]/10 border border-[#7C5CBF]/30 text-[#B8A0E0]"
              : "bg-red-500/10 border border-red-500/30 text-red-400"
          }`}>
            {error}
          </div>
        )}

        {/* Role toggle */}
        <div className="flex mb-6 rounded-xl border border-[#2A2A2A] p-1 bg-[#1A1A1A]">
          <button
            type="button"
            onClick={() => setType("artist")}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200 ${
              type === "artist"
                ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black"
                : "text-[#A0A0A0] hover:text-white"
            }`}
          >
            Artist
          </button>
          <button
            type="button"
            onClick={() => setType("fan")}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200 ${
              type === "fan"
                ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black"
                : "text-[#A0A0A0] hover:text-white"
            }`}
          >
            Fan
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your@email.com"
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium text-gray-300">Password</label>
              <Link to="/auth/forgot-password" className="text-xs text-[#D4A853] hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Your password"
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] py-3 font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#A0A0A0]">
          Don't have an account?{" "}
          <Link to="/auth/signup-artist" className="text-[#D4A853] hover:underline">Join as artist</Link>
          {" or "}
          <Link to="/auth/signup-fan" className="text-[#D4A853] hover:underline">join as fan</Link>
        </p>
      </div>
    </div>
  );
}
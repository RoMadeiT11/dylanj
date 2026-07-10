import { createFileRoute, Link } from "@tanstack/react-router";
import { requestPasswordReset } from "~/lib/auth";
import { useState } from "react";

export const Route = createFileRoute("/auth/forgot-password")({
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await requestPasswordReset({ data: { email } });

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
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
          <h1 className="text-3xl font-bold text-white">Forgot Password</h1>
          <p className="mt-2 text-[#A0A0A0]">Enter your email to receive reset instructions</p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl p-4 text-sm bg-red-500/10 border border-red-500/30 text-red-400">
            {error}
          </div>
        )}

        {success ? (
          <div className="space-y-6">
            <div className="rounded-xl bg-green-500/10 border border-green-500/30 p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
                <svg className="h-6 w-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-white font-medium">Check Your Email</p>
              <p className="mt-1 text-sm text-[#A0A0A0]">
                If an account exists with that email, we've sent password reset instructions.
              </p>
            </div>

            <div className="rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] p-4">
              <p className="text-xs text-[#7A7A7A] text-center">
                Didn't receive the email? Check your spam folder or{" "}
                <button
                  type="button"
                  onClick={() => { setSuccess(false); setEmail(""); }}
                  className="text-[#D4A853] hover:underline cursor-pointer"
                >
                  try again
                </button>
              </p>
            </div>

            <Link
              to="/auth/login"
              className="block w-full rounded-xl border border-[#2A2A2A] py-3 text-center text-sm font-medium text-[#A0A0A0] transition-all duration-200 hover:border-[#D4A853]/30 hover:text-white"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] py-3 font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Reset Instructions"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#A0A0A0]">
              Remember your password?{" "}
              <Link to="/auth/login" className="text-[#D4A853] hover:underline">
                Sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
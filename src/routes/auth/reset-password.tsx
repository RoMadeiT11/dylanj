import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { validateResetToken, resetPassword } from "~/lib/auth";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/auth/reset-password")({
  component: ResetPasswordPage,
  validateSearch: (search: Record<string, string | undefined>) => ({
    token: search.token || "",
  }),
});

function ResetPasswordPage() {
  const { token } = Route.useSearch();
  const navigate = useNavigate();

  const [validating, setValidating] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [tokenError, setTokenError] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setValidating(false);
      setTokenError("No reset token provided.");
      return;
    }

    validateResetToken({ data: { token } }).then((result) => {
      setValidating(false);
      if (result.valid) {
        setTokenValid(true);
      } else {
        setTokenError(result.reason || "This reset link is invalid.");
      }
    });
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    const result = await resetPassword({ data: { token, password } });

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
          <h1 className="text-3xl font-bold text-white">Reset Password</h1>
          <p className="mt-2 text-[#A0A0A0]">
            {validating ? "Validating your reset link..." : "Choose a new password"}
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl p-4 text-sm bg-red-500/10 border border-red-500/30 text-red-400">
            {error}
          </div>
        )}

        {validating && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4A853] border-t-transparent" />
            </div>
          </div>
        )}

        {!validating && !tokenValid && (
          <div className="space-y-6">
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20">
                <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <p className="text-white font-medium">Invalid or Expired Link</p>
              <p className="mt-1 text-sm text-[#A0A0A0]">{tokenError}</p>
            </div>

            <Link
              to="/auth/forgot-password"
              className="block w-full rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] py-3 text-center font-semibold text-black transition-all duration-300 hover:scale-[1.02]"
            >
              Request a New Reset Link
            </Link>
          </div>
        )}

        {!validating && tokenValid && !success && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">New Password</label>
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
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
                placeholder="Repeat your password"
                className="w-full rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none transition-all duration-200 focus:border-[#D4A853]/50 focus:ring-1 focus:ring-[#D4A853]/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] py-3 font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        {!validating && success && (
          <div className="space-y-6">
            <div className="rounded-xl bg-green-500/10 border border-green-500/30 p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
                <svg className="h-6 w-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-white font-medium">Password Reset Successful!</p>
              <p className="mt-1 text-sm text-[#A0A0A0]">
                Your password has been updated. You can now sign in with your new password.
              </p>
            </div>

            <Link
              to="/auth/login"
              className="block w-full rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] py-3 text-center font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25"
            >
              Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
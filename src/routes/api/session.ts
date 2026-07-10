import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/api/session")({
  loader: () => {
    // In TanStack Start, API routes are regular request handlers.
    // This API route reads the session cookie and returns the current user.
    // We handle it via route's `action` or a separate loader approach.
    return null;
  },
  component: () => null,
});
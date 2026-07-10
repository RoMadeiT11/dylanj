import { createFileRoute, redirect } from "@tanstack/react-router";
import { logout } from "~/lib/auth";

export const Route = createFileRoute("/auth/logout")({
  loader: async () => {
    const result = await logout();
    return { cookie: result.cookie };
  },
  component: LogoutPage,
});

function LogoutPage() {
  // The cookie is set in the loader response
  return null;
}
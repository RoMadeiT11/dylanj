import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";

function getSessionToken(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)session=([^;]*)/);
  return match ? match[1] : null;
}

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  const token = getSessionToken();
  const location = useLocation();
  const isOverview = location.pathname === "/dashboard";

  if (!token && typeof window !== "undefined") {
    window.location.href = "/auth/login";
    return null;
  }

  return (
    <div className="min-h-dvh bg-[#0A0A0A] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#2A2A2A]/30 bg-[#0A0A0A] flex flex-col fixed top-0 left-0 bottom-0 z-40">
        <div className="p-5 border-b border-[#2A2A2A]/30">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E]">
              <span className="text-sm font-black text-black">B</span>
            </div>
            <span className="text-sm font-bold text-white">Black Mansion</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <NavItem to="/dashboard" icon="home" label="Overview" />
          <NavItem to="/dashboard/profile" icon="user" label="Profile" />
          <NavItem to="/dashboard/upload" icon="upload" label="Upload Track" />
          <NavItem to="/dashboard/tracks" icon="music" label="My Tracks" />
          <NavItem to="/dashboard/analytics" icon="chart" label="Analytics" />
          <NavItem to="/dashboard/subscription" icon="credit" label="Subscription" />
        </nav>

        <div className="p-4 border-t border-[#2A2A2A]/30 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#A0A0A0] hover:text-white hover:bg-[#1A1A1A] transition-all"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Site
          </Link>
          <a
            href="/auth/logout"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#A0A0A0] hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 ml-64 p-8">
        {isOverview ? <DashboardOverview /> : <Outlet />}
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: string; label: string }) {
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
  const isActive = currentPath === to;

  const icons: Record<string, React.ReactNode> = {
    home: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    user: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    upload: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    ),
    music: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    credit: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    chart: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  };

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
        isActive
          ? "bg-gradient-to-r from-[#D4A853]/10 to-transparent text-[#D4A853]"
          : "text-[#A0A0A0] hover:text-white hover:bg-[#1A1A1A]"
      }`}
    >
      {icons[icon]}
      {label}
    </Link>
  );
}

function DashboardOverview() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Artist Dashboard</h1>
      <p className="text-[#A0A0A0] text-sm mb-8">Welcome to your command center</p>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6">
          <p className="text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-2">Total Tracks</p>
          <p className="text-3xl font-bold text-gradient-gold bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">
            {process.env.DATABASE_URL ? "--" : "0"}
          </p>
        </div>
        <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6">
          <p className="text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-2">Total Plays</p>
          <p className="text-3xl font-bold bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">
            {process.env.DATABASE_URL ? "--" : "0"}
          </p>
        </div>
        <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6">
          <p className="text-xs font-medium text-[#A0A0A0] uppercase tracking-wider mb-2">Followers</p>
          <p className="text-3xl font-bold bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">
            {process.env.DATABASE_URL ? "--" : "0"}
          </p>
        </div>
      </div>

      {/* Recent uploads */}
      <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50">
        <div className="p-6 border-b border-[#2A2A2A]/30">
          <h2 className="text-lg font-bold text-white">Recent Uploads</h2>
        </div>
        {!process.env.DATABASE_URL ? (
          <div className="p-12 text-center">
            <p className="text-[#A0A0A0] text-sm">
              Connect a database to see your uploaded tracks here.
            </p>
          </div>
        ) : (
          <div className="p-12 text-center">
            <p className="text-[#A0A0A0] text-sm">No tracks uploaded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
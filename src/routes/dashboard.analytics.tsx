import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";

// Mock analytics data
const mockAnalytics = {
  totalPlays: 1247,
  totalSales: 89,
  totalRevenue: 44500, // cents = $445
  followerCount: 2341,
  topTracks: [
    { id: "mock-1", title: "Midnight Dreams", play_count: 456, created_at: "2026-06-01" },
    { id: "mock-3", title: "Golden Hour", play_count: 389, created_at: "2026-06-15" },
    { id: "mock-4", title: "Urban Echoes", play_count: 210, created_at: "2026-06-20" },
    { id: "mock-2", title: "Neon Rain", play_count: 156, created_at: "2026-07-01" },
    { id: "mock-5", title: "Ocean Blue", play_count: 36, created_at: "2026-07-05" },
  ],
  playsOverTime: [
    { date: "2026-06-01", plays: 45 },
    { date: "2026-06-05", plays: 62 },
    { date: "2026-06-10", plays: 38 },
    { date: "2026-06-15", plays: 91 },
    { date: "2026-06-20", plays: 74 },
    { date: "2026-06-25", plays: 123 },
    { date: "2026-07-01", plays: 88 },
    { date: "2026-07-05", plays: 105 },
    { date: "2026-07-09", plays: 67 },
  ],
};

export const Route = createFileRoute("/dashboard/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "all">("30d");
  const isDbConnected = !!process.env.DATABASE_URL;

  const data = isDbConnected ? null : mockAnalytics;

  const maxPlayCount = data
    ? Math.max(...data.topTracks.map((t) => t.play_count), 1)
    : 1;

  const maxChartValue = data
    ? Math.max(...data.playsOverTime.map((d) => d.plays), 1)
    : 1;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-[#A0A0A0] text-sm">Track your performance and growth</p>
        </div>

        {/* Time range filter */}
        <div className="flex rounded-xl border border-[#2A2A2A] p-1 bg-[#1A1A1A]">
          {(["7d", "30d", "90d", "all"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                timeRange === range
                  ? "bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] text-black"
                  : "text-[#A0A0A0] hover:text-white"
              }`}
            >
              {range === "all" ? "All" : range}
            </button>
          ))}
        </div>
      </div>

      {!data ? (
        <div className="text-center py-16">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4A853]/10">
            <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Database not connected</h3>
          <p className="text-[#A0A0A0] text-sm">Connect a database to see your analytics.</p>
        </div>
      ) : (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              label="Total Plays"
              value={data.totalPlays.toLocaleString()}
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              label="Sales"
              value={data.totalSales.toString()}
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              label="Revenue"
              value={`$${(data.totalRevenue / 100).toFixed(2)}`}
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
            />
            <StatCard
              label="Followers"
              value={data.followerCount.toLocaleString()}
              icon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Plays chart */}
            <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6">
              <h2 className="text-lg font-bold text-white mb-4">Plays Over Time</h2>
              <div className="h-48 flex items-end gap-2">
                {data.playsOverTime.map((d) => (
                  <div key={d.date} className="flex-1 flex flex-col items-center gap-1 group">
                    <span className="text-[10px] text-[#A0A0A0] opacity-0 group-hover:opacity-100 transition-opacity">
                      {d.plays}
                    </span>
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-[#D4A853] to-[#E8C87A] transition-all duration-300 hover:opacity-80"
                      style={{ height: `${(d.plays / maxChartValue) * 100}%` }}
                    />
                    <span className="text-[10px] text-[#A0A0A0]">
                      {new Date(d.date).toLocaleDateString("en", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top tracks */}
            <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-6">
              <h2 className="text-lg font-bold text-white mb-4">Top Tracks</h2>
              <div className="space-y-3">
                {data.topTracks.map((track, i) => (
                  <div key={track.id} className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#A0A0A0] w-5 text-right">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <p className="text-sm text-white font-medium truncate">{track.title}</p>
                        <span className="text-xs text-[#A0A0A0] ml-2">{track.play_count}</span>
                      </div>
                      {/* Play bar */}
                      <div className="h-1.5 rounded-full bg-[#2A2A2A] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#D4A853] to-[#E8C87A]"
                          style={{ width: `${(track.play_count / maxPlayCount) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4A853]/10">
          {icon}
        </div>
        <span className="text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-2xl font-bold bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] bg-clip-text text-transparent">
        {value}
      </p>
    </div>
  );
}
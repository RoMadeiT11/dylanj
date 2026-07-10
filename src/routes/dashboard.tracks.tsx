import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/tracks")({
  component: MyTracksPage,
});

function MyTracksPage() {
  const dbUnavailable = !process.env.DATABASE_URL;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">My Tracks</h1>
      <p className="text-[#A0A0A0] text-sm mb-8">Manage your music catalog</p>

      <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50">
        {dbUnavailable ? (
          <div className="text-center py-16">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4A853]/10">
              <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No tracks yet</h3>
            <p className="text-[#A0A0A0] text-sm max-w-md mx-auto mb-6">
              Your uploaded tracks will appear here. Connect a database to start uploading and
              managing your music catalog.
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2A2A2A]/50">
                <th className="text-left py-4 px-6 text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">Track</th>
                <th className="text-left py-4 px-6 text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">Genre</th>
                <th className="text-center py-4 px-6 text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">Plays</th>
                <th className="text-center py-4 px-6 text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">Status</th>
                <th className="text-right py-4 px-6 text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="text-center py-16 text-[#A0A0A0] text-sm">
                  No tracks uploaded yet.
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
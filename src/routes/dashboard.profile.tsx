import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/profile")({
  component: DashboardProfilePage,
});

function DashboardProfilePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">Edit Profile</h1>
      <p className="text-[#A0A0A0] text-sm mb-8">Update your artist profile information</p>

      <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-8">
        {!process.env.DATABASE_URL ? (
          <div className="text-center py-12">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4A853]/10">
              <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Database not connected</h3>
            <p className="text-[#A0A0A0] text-sm max-w-md mx-auto">
              Connect a database to start managing your artist profile. Your profile data will be
              saved and editable once a database is configured.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Avatar URL</label>
              <input type="text" placeholder="https://example.com/avatar.jpg" className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Cover Image URL</label>
              <input type="text" placeholder="https://example.com/cover.jpg" className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Bio</label>
              <textarea rows={4} placeholder="Tell fans about yourself..." className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Genre</label>
              <input type="text" placeholder="e.g. Electronic, Hip-Hop" className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Location</label>
              <input type="text" placeholder="e.g. Los Angeles, CA" className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50" />
            </div>
            <button className="rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] px-6 py-3 font-semibold text-black transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25">
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
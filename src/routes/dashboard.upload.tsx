import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/upload")({
  component: UploadTrackPage,
});

function UploadTrackPage() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("0");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (!audioFile) {
      setMessage("Please select an audio file to upload.");
      return;
    }

    setUploading(true);

    // Simulate upload for now — DB not connected
    setTimeout(() => {
      setUploading(false);
      setMessage("Track upload is ready. Connect a database to complete the process.");
    }, 1000);
  };

  const dbUnavailable = !process.env.DATABASE_URL;

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">Upload Track</h1>
      <p className="text-[#A0A0A0] text-sm mb-8">Share your music with the world</p>

      <div className="rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A]/50 p-8">
        {dbUnavailable ? (
          <div className="text-center py-12">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4A853]/10">
              <svg className="h-8 w-8 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Database not connected</h3>
            <p className="text-[#A0A0A0] text-sm max-w-md mx-auto">
              Upload functionality will be available once a database is connected. Your files
              will be stored and associated with your artist account.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
            {/* Audio file */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Audio File *</label>
              <div className="border-2 border-dashed border-[#2A2A2A] rounded-xl p-8 text-center hover:border-[#D4A853]/30 transition-all">
                {audioFile ? (
                  <div>
                    <p className="text-white font-medium">{audioFile.name}</p>
                    <p className="text-[#A0A0A0] text-sm mt-1">{(audioFile.size / 1024 / 1024).toFixed(1)} MB</p>
                    <button type="button" onClick={() => setAudioFile(null)} className="text-red-400 text-sm mt-2 hover:underline">
                      Remove
                    </button>
                  </div>
                ) : (
                  <div>
                    <svg className="mx-auto h-10 w-10 text-[#A0A0A0] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-white font-medium mb-1">Drop your audio file here</p>
                    <p className="text-[#A0A0A0] text-sm mb-4">MP3, WAV, or FLAC — max 100MB</p>
                    <input
                      type="file"
                      accept=".mp3,.wav,.flac"
                      onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                      className="hidden"
                      id="audio-upload"
                    />
                    <label htmlFor="audio-upload" className="inline-flex cursor-pointer rounded-full bg-[#D4A853]/10 border border-[#D4A853]/30 px-6 py-2 text-sm font-medium text-[#D4A853] hover:bg-[#D4A853]/20 transition-all">
                      Choose File
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Track Title *</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
                placeholder="e.g. Midnight Dreams"
                className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50" />
            </div>

            {/* Genre */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Genre</label>
              <input type="text" value={genre} onChange={(e) => setGenre(e.target.value)}
                placeholder="e.g. Electronic, Ambient"
                className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50" />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3}
                placeholder="Tell listeners about this track..."
                className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50 resize-none" />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Price (cents)</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} min="0"
                placeholder="0 = free"
                className="w-full rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-white placeholder-[#A0A0A0] outline-none focus:border-[#D4A853]/50" />
              <p className="text-xs text-[#A0A0A0] mt-1">Set to 0 for free downloads</p>
            </div>

            {/* Cover art */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Cover Art</label>
              <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-[#A0A0A0] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-[#D4A853]/10 file:text-[#D4A853] hover:file:bg-[#D4A853]/20" />
            </div>

            {message && (
              <div className="rounded-xl bg-[#D4A853]/10 border border-[#D4A853]/20 p-4 text-sm text-[#D4A853]">
                {message}
              </div>
            )}

            <button type="submit" disabled={uploading}
              className="rounded-xl bg-gradient-to-br from-[#D4A853] via-[#E8C87A] to-[#B8913E] px-8 py-3 font-semibold text-black transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-[#D4A853]/25 disabled:opacity-50">
              {uploading ? "Uploading..." : "Upload Track"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
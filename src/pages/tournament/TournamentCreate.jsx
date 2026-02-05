import { useState } from "react";
import { tournamentApi } from "../../api/tournament.api";
import { Trophy, Plus, Loader2 } from "lucide-react"; // npm install lucide-react

export default function TournamentCreate() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!name.trim()) {
      setError("Tournament name is required!");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await tournamentApi.create({ name: name.trim() });
      window.location.href = "/";
    } catch (err) {
      setError("Failed to create tournament. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center px-4 py-12">
      {/* Hero Background Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-6 bg-white/20 backdrop-blur-md rounded-full shadow-2xl">
              <Trophy className="w-20 h-20 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
            Create New Tournament
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            Start your epic gaming journey – organize, compete, and conquer!
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12">
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-semibold text-white/80 mb-3">
                Tournament Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !loading && submit()}
                placeholder="Enter an awesome tournament name..."
                className="w-full px-6 py-5 text-lg bg-white/20 border border-white/30 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-white/50 focus:border-white transition-all duration-300"
              />
              {error && (
                <p className="mt-3 text-red-300 text-sm font-medium">{error}</p>
              )}
            </div>

            <button
              onClick={submit}
              disabled={loading}
              className="group relative w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xl py-5 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-7 h-7 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-7 h-7 group-hover:rotate-90 transition-transform" />
                  Create Tournament
                </>
              )}
            </button>
          </div>

          <p className="mt-8 text-center text-white/70 text-sm">
            Ready to host the ultimate showdown? Let's make it legendary! 🏆
          </p>
        </div>
      </div>
    </div>
  );
}

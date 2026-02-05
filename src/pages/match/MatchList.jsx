import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { matchApi } from "../../api/match.api";
import {
  Plus,
  Calendar,
  Clock,
  Trophy,
  PlayCircle,
  Eye,
  Loader2,
} from "lucide-react";

export default function MatchList() {
  const { tournamentId } = useParams();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    matchApi
      .list(tournamentId)
      .then((res) => {
        setMatches(res.data.data || []);
        setLoading(false);
        console.log(res.data);
      })
      .catch(() => setLoading(false));
  }, [tournamentId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
      {/* ===== HERO ===== */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="flex justify-center mb-8">
          <div className="p-8 bg-gradient-to-r from-indigo-600 to-purple-700 rounded-full shadow-2xl border border-white/30">
            <Trophy className="w-20 h-20 text-white" />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-700 mb-4">
          Tournament Matches
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          View all scheduled matches, start scoring, or go live for spectators.
        </p>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="text-center py-32">
            <Loader2 className="w-20 h-20 mx-auto animate-spin text-indigo-600" />
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-32">
            <Calendar className="w-32 h-32 mx-auto text-gray-300 mb-8" />
            <h3 className="text-3xl font-bold text-gray-600 mb-4">
              No matches scheduled yet
            </h3>
            <p className="text-gray-500 text-lg">
              Create your first match to kick off the tournament!
            </p>

            <Link
              to={`/tournament/${tournamentId}/match/create`}
              className="mt-8 inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-700 text-white font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
            >
              <Plus className="w-7 h-7" />
              Create New Match
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
            {matches.map((m) => (
              <div
                key={m._id}
                className="group relative bg-white rounded-3xl shadow-xl hover:shadow-3xl transition-all duration-500 overflow-hidden transform hover:-translate-y-6 border border-gray-100"
              >
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/90 to-purple-600/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Card Content */}
                <div className="relative p-10">
                  {/* ===== MATCH HEADER ===== */}
                  <div className="text-center mb-8">
                    {/* TEAM A */}
                    <div className="flex items-center justify-center gap-4 mb-4">
                      {m.teamA?.logo && (
                        <img
                          src={m.teamA.logo}
                          alt={m.teamA.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow"
                        />
                      )}
                      <div className="text-3xl font-extrabold text-gray-800 group-hover:text-white transition">
                        {m.teamA?.shortName || m.teamA?.name || "Team A"}
                      </div>
                    </div>

                    {/* VS */}
                    <div className="text-4xl font-black text-indigo-600 group-hover:text-white my-3">
                      VS
                    </div>

                    {/* TEAM B */}
                    <div className="flex items-center justify-center gap-4 mt-4">
                      <div className="text-3xl font-extrabold text-gray-800 group-hover:text-white transition">
                        {m.teamB?.shortName || m.teamB?.name || "Team B"}
                      </div>
                      {m.teamB?.logo && (
                        <img
                          src={m.teamB.logo}
                          alt={m.teamB.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow"
                        />
                      )}
                    </div>
                  </div>

                  {/* STATUS BADGE */}
                  <div className="absolute top-6 right-6 bg-gray-100 group-hover:bg-white/20 text-gray-700 group-hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition">
                    Scheduled
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-10 flex flex-col sm:flex-row gap-4">
                    <Link
                      to={`/match/${m._id}/start`}
                      className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition"
                    >
                      <PlayCircle className="w-6 h-6" />
                      Start Match
                    </Link>

                    <Link
                      to={`/match/${m._id}/live`}
                      className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition"
                    >
                      <Eye className="w-6 h-6" />
                      View Live
                    </Link>
                  </div>

                  {/* TIME */}
                  {m.scheduledAt && (
                    <div className="mt-6 flex items-center justify-center gap-2 text-gray-600 group-hover:text-white/80 transition">
                      <Clock className="w-5 h-5" />
                      <span className="text-sm">
                        {new Date(m.scheduledAt).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FLOATING CREATE BUTTON */}
        {matches.length > 0 && (
          <div className="fixed bottom-8 right-8">
            <Link
              to={`/tournament/${tournamentId}/match/create`}
              className="group flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition"
            >
              <Plus className="w-8 h-8 group-hover:rotate-90 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

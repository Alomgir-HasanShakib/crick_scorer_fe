import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import api from "../../api/axios";
import { Users, Calendar, Trophy, Gamepad2, ArrowRight, Plus, Settings, Share2 } from "lucide-react"; // lucide-react

export default function TournamentDashboard() {
  const { tournamentId } = useParams();
  const [tournament, setTournament] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/tournaments/${tournamentId}`)
      .then(res => {
        setTournament(res.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [tournamentId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600"></div>
      </div>
    );
  }

  if (!tournament) {
    return <div className="text-center py-20 text-gray-500">Tournament not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50">
      {/* Hero Header with Tournament Info */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <Trophy className="w-12 h-12" />
                <h1 className="text-4xl md:text-6xl font-extrabold">{tournament.name}</h1>
              </div>
              <p className="text-xl opacity-90 max-w-2xl">
                {tournament.description || "Manage your epic tournament – groups, teams, matches, and live scoring all in one place!"}
              </p>
              <div className="flex gap-6 mt-6 text-sm">
                {tournament.gameType && (
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="w-5 h-5" />
                    <span>{tournament.gameType}</span>
                  </div>
                )}
                {tournament.startDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>Starts {new Date(tournament.startDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="hidden md:flex gap-3">
              <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 px-6 py-3 rounded-xl transition flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </button>
              <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 px-6 py-3 rounded-xl transition flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Manage Groups */}
          <Link
            to={`/tournament/${tournamentId}/groups`}
            className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-3"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-10 text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-indigo-100 rounded-full flex items-center justify-center group-hover:bg-white/20 transition">
                <Users className="w-12 h-12 text-indigo-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-white transition">
                Manage Groups & Teams
              </h3>
              <p className="mt-3 text-gray-600 group-hover:text-white/80 transition">
                Organize groups, add teams and players
              </p>
              <div className="mt-6 flex justify-center">
                <ArrowRight className="w-8 h-8 text-indigo-600 group-hover:text-white group-hover:translate-x-4 transition-all" />
              </div>
            </div>
          </Link>

          {/* Matches */}
          <Link
            to={`/tournament/${tournamentId}/matches`}
            className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-3"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-10 text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-white/20 transition">
                <Calendar className="w-12 h-12 text-purple-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-white transition">
                Matches & Schedule
              </h3>
              <p className="mt-3 text-gray-600 group-hover:text-white/80 transition">
                View, create and manage all matches
              </p>
              <div className="mt-6 flex justify-center">
                <ArrowRight className="w-8 h-8 text-purple-600 group-hover:text-white group-hover:translate-x-4 transition-all" />
              </div>
            </div>
          </Link>

          {/* Quick Create Match (Bonus Card) */}
          <Link
            to={`/tournament/${tournamentId}/match/create`}
            className="group relative bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 lg:col-span-1"
          >
            <div className="p-10 text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                <Plus className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold">
                Create New Match
              </h3>
              <p className="mt-3 opacity-90">
                Start a new match instantly
              </p>
              <div className="mt-6 flex justify-center">
                <ArrowRight className="w-8 h-8 group-hover:translate-x-4 transition-all" />
              </div>
            </div>
          </Link>
        </div>

        {/* Additional Stats Row (Optional Future) */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold text-indigo-600">{tournament.totalGroups || 0}</p>
            <p className="text-gray-600">Groups</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold text-purple-600">{tournament.totalTeams || 0}</p>
            <p className="text-gray-600">Teams</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold text-green-600">{tournament.totalMatches || 0}</p>
            <p className="text-gray-600">Matches</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold text-pink-600">Live</p>
            <p className="text-gray-600">Status</p>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { matchApi } from "../../api/match.api";
import api from "../../api/axios";
import {  Trophy, Users, Loader2, AlertCircle } from "lucide-react";

export default function MatchCreate() {
  const { tournamentId } = useParams();
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [overs, setOvers] = useState(20);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const res = await api.get(`/teams/tournament/${tournamentId}`);
        setTeams(res.data.data || []);
      } catch (err) {
        setError("Failed to load teams. Please try again.");
      } finally {
        setFetchLoading(false);
      }
    };
    loadTeams();
  }, [tournamentId]);

  const create = async () => {
    setError("");
    if (!teamA || !teamB) return setError("Please select both teams");
    if (teamA === teamB) return setError("Team A and Team B cannot be the same");
    if (overs <= 0) return setError("Overs must be greater than 0");

    setLoading(true);
    try {
      await matchApi.create({ tournamentId, teamA, teamB, overs });
      navigate(`/tournament/${tournamentId}/matches`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create match");
    } finally {
      setLoading(false);
    }
  };

  const selectedTeamA = teams.find(t => t._id === teamA);
  const selectedTeamB = teams.find(t => t._id === teamB);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
      {/* Professional Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="flex justify-center mb-8">
          <div className="p-8 bg-gradient-to-r from-indigo-600 to-purple-700 rounded-full shadow-2xl border border-white/30">
            
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-700 mb-4">
          Schedule New Match
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Configure a thrilling matchup between two teams. Set the overs and let the competition begin!
        </p>
      </div>

      {/* Premium Match Setup Card */}
      <div className="max-w-5xl mx-auto">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/40 overflow-hidden">
          {fetchLoading ? (
            <div className="p-20 text-center">
              <Loader2 className="w-16 h-16 mx-auto animate-spin text-indigo-600" />
            </div>
          ) : (
            <div className="p-10 md:p-16">
              {/* VS Preview Section */}
              <div className="mb-16 text-center">
                <div className="flex items-center justify-center gap-12 flex-wrap">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center shadow-lg">
                      <Users className="w-16 h-16 text-indigo-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">
                      {selectedTeamA?.name || "Select Team A"}
                    </p>
                  </div>

                  <div className="text-6xl font-black text-indigo-600">VS</div>

                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center shadow-lg">
                      <Trophy className="w-16 h-16 text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">
                      {selectedTeamB?.name || "Select Team B"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid md:grid-cols-2 gap-10 mb-10">
                {/* Team A Selector */}
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <Users className="w-6 h-6 text-indigo-600" />
                    Team A
                  </label>
                  <select
                    value={teamA}
                    onChange={(e) => setTeamA(e.target.value)}
                    className="w-full px-6 py-5 text-lg bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-500 transition-all duration-300"
                  >
                    <option value="">Choose Team A</option>
                    {teams.map((t) => (
                      <option key={t._id} value={t._id} disabled={t._id === teamB}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Team B Selector */}
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <Trophy className="w-6 h-6 text-purple-600" />
                    Team B
                  </label>
                  <select
                    value={teamB}
                    onChange={(e) => setTeamB(e.target.value)}
                    className="w-full px-6 py-5 text-lg bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all duration-300"
                  >
                    <option value="">Choose Team B</option>
                    {teams.map((t) => (
                      <option key={t._id} value={t._id} disabled={t._id === teamA}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Overs Input */}
              <div className="max-w-md mx-auto mb-10">
                <label className="block text-lg font-semibold text-gray-700 mb-4 text-center">
                  Match Overs
                </label>
                <input
                  type="number"
                  min={1}
                  value={overs}
                  onChange={(e) => setOvers(Number(e.target.value))}
                  className="w-full px-6 py-5 text-2xl font-bold text-center bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-500 transition-all duration-300"
                />
                <p className="text-sm text-gray-500 text-center mt-3">
                  Standard T20: 20 overs • T10: 10 overs
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-8 p-5 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700">
                  <AlertCircle className="w-6 h-6" />
                  <span className="font-medium">{error}</span>
                </div>
              )}

              {/* Create Button */}
              <div className="text-center">
                <button
                  onClick={create}
                  disabled={loading || !teamA || !teamB}
                  className="group inline-flex items-center gap-4 bg-gradient-to-r from-indigo-600 to-purple-700 text-white font-bold text-xl px-16 py-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-8 h-8 animate-spin" />
                      Creating Match...
                    </>
                  ) : (
                    <>
                      <Trophy className="w-8 h-8" />
                      Schedule Match
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
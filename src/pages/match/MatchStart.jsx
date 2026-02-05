import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import api from "../../api/axios";
import {  Users, UserCheck, ArrowRight, ArrowLeft, Trophy, Loader2 } from "lucide-react";

export default function MatchStart() {
  const { matchId } = useParams();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [teams, setTeams] = useState([]);
  const [battingTeam, setBattingTeam] = useState("");
  const [bowlingTeam, setBowlingTeam] = useState("");
  const [battingPlayers, setBattingPlayers] = useState([]);
  const [bowlingPlayers, setBowlingPlayers] = useState([]);
  const [striker, setStriker] = useState("");
  const [nonStriker, setNonStriker] = useState("");
  const [bowler, setBowler] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingPlayers, setFetchingPlayers] = useState(false);

  /* Load Match & Teams */
  useEffect(() => {
    const loadInitial = async () => {
      try {
        const res = await api.get(`/matches/${matchId}`);
        const match = res.data.data;
        setTeams([match.teamA, match.teamB]);
      } catch (err) {
        alert("Failed to load match details");
      }
    };
    loadInitial();
  }, [matchId]);

  /* Step 1 → Step 2 */
  const goToStep2 = async () => {
    if (!battingTeam || !bowlingTeam) return alert("Please select both teams");
    if (battingTeam === bowlingTeam) return alert("Batting and bowling teams cannot be the same");

    setFetchingPlayers(true);
    try {
      const [batRes, bowlRes] = await Promise.all([
        api.get(`/players/team/${battingTeam}`),
        api.get(`/players/team/${bowlingTeam}`),
      ]);

      setBattingPlayers(batRes.data.data || []);
      setBowlingPlayers(bowlRes.data.data || []);
      setStriker("");
      setNonStriker("");
      setBowler("");
      setStep(2);
    } catch (err) {
      alert("Failed to load players");
    } finally {
      setFetchingPlayers(false);
    }
  };

  /* Start Match */
  const startMatch = async () => {
    if (!striker || !nonStriker || !bowler) return alert("Please select striker, non-striker, and bowler");
    if (striker === nonStriker) return alert("Striker and non-striker cannot be the same");

    setLoading(true);
    try {
      const res = await api.patch(`/matches/${matchId}/start`, {
        battingTeam,
        bowlingTeam,
        striker,
        nonStriker,
        bowler,
      });

      localStorage.setItem("inningsId", res.data.data.inningsId);
      navigate(`/scorer/match/${matchId}`);
    } catch (err) {
      alert("Failed to start match");
    } finally {
      setLoading(false);
    }
  };

  const battingTeamName = teams.find(t => t._id === battingTeam)?.name || "Batting Team";
  const bowlingTeamName = teams.find(t => t._id === bowlingTeam)?.name || "Bowling Team";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="flex justify-center mb-8">
          <div className="p-8 bg-gradient-to-r from-indigo-600 to-purple-700 rounded-full shadow-2xl border border-white/30">
            
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-700 mb-4">
          Match Setup Wizard
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Configure the opening lineup and get ready for live scoring. Let the game begin!
        </p>
      </div>

      {/* Step Indicator */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex justify-center items-center gap-8">
          <div className={`flex items-center gap-4 ${step >= 1 ? "text-indigo-600" : "text-gray-400"}`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${step >= 1 ? "bg-indigo-600" : "bg-gray-400"}`}>
              1
            </div>
            <span className="text-lg font-semibold">Select Teams</span>
          </div>
          <div className={`w-32 h-1 ${step >= 2 ? "bg-indigo-600" : "bg-gray-300"}`} />
          <div className={`flex items-center gap-4 ${step >= 2 ? "text-purple-600" : "text-gray-400"}`}>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${step >= 2 ? "bg-purple-600" : "bg-gray-400"}`}>
              2
            </div>
            <span className="text-lg font-semibold">Choose Players</span>
          </div>
        </div>
      </div>

      {/* Main Wizard Card */}
      <div className="max-w-5xl mx-auto">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/40 p-10 md:p-16">
          {/* Step 1: Team Selection */}
          {step === 1 && (
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Who will bat first?</h2>
                <p className="text-lg text-gray-600">Choose the batting and bowling teams to begin</p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center shadow-xl">
                    <Users className="w-16 h-16 text-indigo-600" />
                  </div>
                  <select
                    value={battingTeam}
                    onChange={(e) => setBattingTeam(e.target.value)}
                    className="w-full px-8 py-6 text-xl font-medium bg-gray-50 border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-600 transition-all"
                  >
                    <option value="">Select Batting Team</option>
                    {teams.map((t) => (
                      <option key={t._id} value={t._id} disabled={t._id === bowlingTeam}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center shadow-xl">
                    <Trophy className="w-16 h-16 text-purple-600" />
                  </div>
                  <select
                    value={bowlingTeam}
                    onChange={(e) => setBowlingTeam(e.target.value)}
                    className="w-full px-8 py-6 text-xl font-medium bg-gray-50 border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-600 transition-all"
                  >
                    <option value="">Select Bowling Team</option>
                    {teams.map((t) => (
                      <option key={t._id} value={t._id} disabled={t._id === battingTeam}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="text-center mt-12">
                <button
                  onClick={goToStep2}
                  disabled={!battingTeam || !bowlingTeam || fetchingPlayers}
                  className="group inline-flex items-center gap-4 bg-gradient-to-r from-indigo-600 to-purple-700 text-white font-bold text-xl px-16 py-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-60"
                >
                  {fetchingPlayers ? (
                    <>Loading Players <Loader2 className="w-8 h-8 ml-3 animate-spin" /></>
                  ) : (
                    <>
                      Continue to Players <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Player Selection */}
          {step === 2 && (
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Select Opening Players</h2>
                <div className="flex justify-center items-center gap-8 text-lg">
                  <span className="font-semibold text-indigo-600">{battingTeamName}</span>
                  <span className="text-2xl font-black text-gray-700">VS</span>
                  <span className="font-semibold text-purple-600">{bowlingTeamName}</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-10">
                {/* Striker */}
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-4 text-center">
                    <UserCheck className="inline w-6 h-6 mr-2 text-indigo-600" />
                    Opening Batsman (Striker)
                  </label>
                  <select
                    value={striker}
                    onChange={(e) => setStriker(e.target.value)}
                    className="w-full px-6 py-5 text-lg bg-gray-50 border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-600 transition-all"
                  >
                    <option value="">Choose Striker</option>
                    {battingPlayers.map((p) => (
                      <option key={p._id} value={p._id} disabled={p._id === nonStriker}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Non-Striker */}
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-4 text-center">
                    <UserCheck className="inline w-6 h-6 mr-2 text-indigo-600" />
                    Non-Striker
                  </label>
                  <select
                    value={nonStriker}
                    onChange={(e) => setNonStriker(e.target.value)}
                    className="w-full px-6 py-5 text-lg bg-gray-50 border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-600 transition-all"
                  >
                    <option value="">Choose Non-Striker</option>
                    {battingPlayers.map((p) => (
                      <option key={p._id} value={p._id} disabled={p._id === striker}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bowler */}
                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-4 text-center">
                    
                    Opening Bowler
                  </label>
                  <select
                    value={bowler}
                    onChange={(e) => setBowler(e.target.value)}
                    className="w-full px-6 py-5 text-lg bg-gray-50 border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-600 transition-all"
                  >
                    <option value="">Choose Bowler</option>
                    {bowlingPlayers.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-center gap-6 mt-12">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-3 px-10 py-5 border-2 border-gray-300 text-gray-700 font-bold rounded-2xl hover:bg-gray-50 transition"
                >
                  <ArrowLeft className="w-6 h-6" /> Back
                </button>

                <button
                  onClick={startMatch}
                  disabled={loading || !striker || !nonStriker || !bowler}
                  className="group flex items-center gap-4 bg-gradient-to-r from-green-600 to-emerald-700 text-white font-bold text-xl px-16 py-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-60"
                >
                  {loading ? (
                    <>Starting Match <Loader2 className="w-8 h-8 ml-3 animate-spin" /></>
                  ) : (
                    <>
                      Start Live Scoring <Trophy className="w-8 h-8 group-hover:scale-110 transition" />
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
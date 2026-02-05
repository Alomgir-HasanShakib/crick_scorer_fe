// src/overlays/MatchSummaryOverlay.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import api from "../../api/axios";
import { socket } from "../../socket/socket";

export default function MatchSummaryOverlay() {
  const { matchId } = useParams();

  const [summary, setSummary] = useState(null);
  const [visible, setVisible] = useState(false);

  /* ================= LOAD SUMMARY ================= */
  const loadSummary = async () => {
    try {
      const res = await api.get(`/matches/${matchId}/summary`);
      setSummary(res.data.data);
    } catch (err) {
      console.error("Failed to load match summary");
    }
  };

  /* ================= SOCKET ================= */
  useEffect(() => {
    socket.connect();
    socket.emit("join:match", matchId);

    socket.on("overlay:update", ({ overlay, visible }) => {
      if (overlay === "MATCH_SUMMARY") {
        setVisible(visible);
        if (visible) loadSummary();
      }
    });

    return () => {
      socket.off("overlay:update");
      socket.disconnect();
    };
  }, [matchId]);

  if (!visible || !summary) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-transparent pointer-events-none">
      <div
        className="
          w-[92%] max-w-3xl
          rounded-3xl px-8 py-6
          bg-gradient-to-br from-[#0a1a3a] via-[#1a2f6f] to-[#0a1a3a]
          text-white shadow-[0_25px_80px_rgba(0,0,0,0.85)]
          animate-fade-in
        "
      >
        {/* ================= HEADER ================= */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold tracking-wide">
            Match Summary
          </h2>
          <div className="mt-1 text-sm opacity-80">
            {summary.matchName}
          </div>
        </div>

        {/* ================= TEAMS ================= */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* TEAM A */}
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <img
                src={summary.teamA.logo}
                alt={summary.teamA.name}
                className="w-10 h-10 rounded-full bg-white object-cover"
              />
              <div className="font-bold text-lg">
                {summary.teamA.name}
              </div>
            </div>
            <div className="text-xl font-extrabold">
              {summary.teamA.score}/{summary.teamA.wickets}
            </div>
            <div className="text-sm opacity-80">
              Overs: {summary.teamA.overs}
            </div>
          </div>

          {/* TEAM B */}
          <div className="bg-white/10 rounded-xl p-4 text-right">
            <div className="flex items-center justify-end gap-3 mb-2">
              <div className="font-bold text-lg">
                {summary.teamB.name}
              </div>
              <img
                src={summary.teamB.logo}
                alt={summary.teamB.name}
                className="w-10 h-10 rounded-full bg-white object-cover"
              />
            </div>
            <div className="text-xl font-extrabold">
              {summary.teamB.score}/{summary.teamB.wickets}
            </div>
            <div className="text-sm opacity-80">
              Overs: {summary.teamB.overs}
            </div>
          </div>
        </div>

        {/* ================= RESULT ================= */}
        <div className="bg-black/40 rounded-xl p-4 text-center">
          <div className="text-lg font-bold text-yellow-400">
            {summary.result}
          </div>

          {summary.playerOfTheMatch && (
            <div className="mt-3 flex items-center justify-center gap-3">
              <img
                src={summary.playerOfTheMatch.image}
                className="w-10 h-10 rounded-full object-cover border border-white/40"
              />
              <div className="text-sm">
                Player of the Match:{" "}
                <span className="font-semibold">
                  {summary.playerOfTheMatch.name}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import api from "../../api/axios";
import { socket } from "../../socket/socket";

const FALLBACK_AVATAR = "/avatar.png";

export default function BroadcastScoreOverlay() {
  const { matchId } = useParams();
  const [score, setScore] = useState(null);
  const [showChaseInfo, setShowChaseInfo] = useState(false);
  const [flash, setFlash] = useState(null);

  const prevBallRef = useRef(null);

  /* ================= LOAD ================= */
  const loadScore = async () => {
    const res = await api.get(`/matches/${matchId}/current-score`);
    setScore(res.data.data);
  };

  /* ================= SOCKET ================= */
  useEffect(() => {
    loadScore();
    socket.connect();
    socket.emit("join:match", matchId);
    socket.on("score:update", setScore);

    return () => {
      socket.off("score:update");
      socket.disconnect();
    };
  }, [matchId]);

  /* ===== Chase info delay ===== */
  useEffect(() => {
    if (score?.inningsNo === 2) {
      setShowChaseInfo(false);
      const t = setTimeout(() => setShowChaseInfo(true), 3000);
      return () => clearTimeout(t);
    }
  }, [score?.inningsNo]);

  /* ===== Boundary / Wicket animation ===== */
  useEffect(() => {
    if (!score?.lastBall) return;

    if (score.lastBall !== prevBallRef.current) {
      if (["4", "6"].includes(score.lastBall)) {
        setFlash("boundary");
      }
      if (score.lastBall === "W") {
        setFlash("wicket");
      }

      prevBallRef.current = score.lastBall;
      setTimeout(() => setFlash(null), 1800);
    }
  }, [score?.lastBall]);

  if (!score) return null;

  const striker = score.batsmen?.find(b => b.onStrike);
  const nonStriker = score.batsmen?.find(b => !b.onStrike);
  const bowler = score.bowler;
  const isSecondInnings = score.inningsNo === 2;

  const infoText = isSecondInnings
    ? `NEED ${score.remainingRuns} FROM ${score.remainingBalls} BALLS`
    : `CRR ${score.currentRunRate}`;

    console.log(score);
    
  return (
    <div className="w-full flex justify-center pointer-events-none relative">

      {/* ===== FLASH ANIMATION ===== */}
      {flash && (
        <div
          className={`absolute inset-0 z-50 flex items-center justify-center 
          ${flash === "boundary" ? "bg-green-500/20" : "bg-red-600/30"}
          animate-pulse`}
        >
          <div
            className={`text-[90px] font-black tracking-widest
            ${flash === "boundary" ? "text-green-400" : "text-red-500"}`}
          >
            {flash === "boundary" ? "BOUNDARY" : "WICKET"}
          </div>
        </div>
      )}

      <div className="w-[1450px]">

        {/* ================= TOP BAR ================= */}
        <div className="h-[34px] flex items-center justify-center
          bg-gradient-to-r from-[#0a0f1f] via-[#111c3a] to-[#0a0f1f]
          text-white text-sm font-extrabold rounded-t-xl">

          {infoText}

          {isSecondInnings && showChaseInfo && (
            <div className="flex gap-6 ml-8 text-xs">
              <span>REQ RR {score.requiredRunRate}</span>
              <span className="bg-yellow-400 text-black px-3 rounded">
                TARGET {score.target}
              </span>
            </div>
          )}
        </div>

        {/* ================= MAIN BAR ================= */}
        <div className="flex items-center h-[88px]
          bg-gradient-to-r from-[#0b1025] via-[#13235b] to-[#0b1025]
          shadow-2xl text-white">

          {/* TEAM */}
          <div className="flex items-center gap-3 px-5 min-w-[220px]">
            {score.battingTeam.logo && (
              <img src={score.battingTeam.logo} className="w-12 h-12" />
            )}
            <span className="text-xl font-black">
              {score.battingTeam.shortName}
            </span>
          </div>

          {/* SCORE */}
          <div className="flex flex-col items-center min-w-[220px]">
            <div className="text-[44px] font-black">
              {score.battingTeam.score}
              <span className="text-yellow-400 text-[26px]">
                -{score.battingTeam.wickets}
              </span>
            </div>
            <div className="text-xs opacity-80">
              OVERS {score.battingTeam.overs}
            </div>
          </div>

          {/* BATSMEN */}
          {[striker, nonStriker].map((b, i) => (
            <div key={i} className="flex items-center gap-3 px-5 min-w-[240px] border-l border-white/10">
              <img src={b?.image || FALLBACK_AVATAR} className="w-10 h-10 rounded-full" />
              <div>
                <div className="text-sm font-bold">
                  {b?.name} {b?.onStrike && <span className="text-yellow-400">*</span>}
                </div>
                <div className="text-sm font-extrabold">
                  {b?.runs} <span className="opacity-60">({b?.balls})</span>
                </div>
              </div>
            </div>
          ))}

          {/* BOWLER */}
          <div className="flex items-center gap-3 px-5 min-w-[240px] border-l border-white/10">
            <img src={bowler?.image || FALLBACK_AVATAR} className="w-10 h-10 rounded-full" />
            <div>
              <div className="text-sm font-bold">{bowler?.name}</div>
              <div className="text-xs opacity-70">
                {bowler?.runsConceded}-{bowler?.wickets} · {bowler?.overs}.{bowler?.balls}
              </div>
            </div>
          </div>

          {/* THIS OVER */}
          <div className="flex items-center gap-2 px-5 min-w-[260px] border-l border-white/10">
            <span className="text-xs font-bold mr-2 opacity-80">THIS OVER</span>
            {score.thisOver?.map((b, i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black
                ${
                  b === "W"
                    ? "bg-red-600"
                    : b === "4" || b === "6"
                    ? "bg-green-500"
                    : "bg-white/20"
                }`}
              >
                {b}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

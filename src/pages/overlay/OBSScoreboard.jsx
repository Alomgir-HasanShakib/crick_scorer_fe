import FALLBACK_AVATAR from "/avatar.png";

/* ======================================================
   SKY SPORTS STYLE SCOREBOARD (SINGLE FILE)
   TARGET MODE + NORMAL MODE
====================================================== */
export default function OBSScoreboard({ score }) {
  if (!score) return null;

  const striker = score.batsmen?.find((b) => b.onStrike);
  const nonStriker = score.batsmen?.find((b) => !b.onStrike);
  const bowler = score.bowler;

  const isChasing = !!score.target;

  return (
    <div className="w-full absolute bottom-8 flex justify-center">
      <div
        className="
          w-[1600px] h-[96px]
          flex items-center
          bg-gradient-to-r from-[#2a004f] via-[#4b0a7a] to-[#2a004f]
          rounded-xl shadow-[0_18px_60px_rgba(0,0,0,0.9)]
          text-white overflow-hidden
        "
      >
        {/* ===== LEFT TEAM ===== */}
        <div className="flex items-center gap-4 px-6 w-[260px]">
          <img
            src={score.battingTeam.logo}
            className="w-14 h-14 object-contain"
          />
          <div>
            <div className="text-sm opacity-80">
              {score.battingTeam.shortName} vs{" "}
              {score.bowlingTeam.shortName}
            </div>
            <div className="text-3xl font-extrabold text-yellow-400">
              {score.battingTeam.score}-{score.battingTeam.wickets}
            </div>
            <div className="text-xs opacity-80">
              {score.battingTeam.overs} OV
            </div>
          </div>
        </div>

        {/* ===== BATSMEN ===== */}
        <div className="flex flex-1 items-center gap-8 px-6">
          {/* STRIKER */}
          <PlayerBlock
            active
            name={striker?.name}
            runs={striker?.runs}
            balls={striker?.balls}
            image={striker?.image}
          />

          {/* NON STRIKER */}
          <PlayerBlock
            name={nonStriker?.name}
            runs={nonStriker?.runs}
            balls={nonStriker?.balls}
            image={nonStriker?.image}
          />
        </div>

        {/* ===== TARGET / CRR ===== */}
        <div className="w-[200px] flex flex-col items-center justify-center bg-white text-black">
          {isChasing ? (
            <>
              <div className="text-xs font-semibold uppercase">Target</div>
              <div className="text-4xl font-extrabold">{score.target}</div>
            </>
          ) : (
            <>
              <div className="text-xs font-semibold uppercase">CRR</div>
              <div className="text-3xl font-extrabold">
                {score.currentRunRate}
              </div>
            </>
          )}
        </div>

        {/* ===== BOWLER ===== */}
        <div className="flex items-center gap-4 px-6 w-[360px]">
          <img
            src={bowler?.image || FALLBACK_AVATAR}
            className="w-14 h-14 rounded-full object-cover border-2 border-white"
          />
          <div>
            <div className="text-lg font-semibold">{bowler?.name}</div>
            <div className="text-sm opacity-90">
              {bowler &&
                `${bowler.overs}.${bowler.balls} • ${bowler.runsConceded}-${bowler.wickets}`}
            </div>
          </div>
        </div>

        {/* ===== RIGHT TEAM ===== */}
        <div className="flex items-center gap-4 px-6 w-[200px] justify-end">
          <img
            src={score.bowlingTeam.logo}
            className="w-14 h-14 object-contain"
          />
          <div className="text-xl font-extrabold">
            {score.bowlingTeam.shortName}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   PLAYER BLOCK
====================================================== */
function PlayerBlock({ name, runs, balls, image, active }) {
  return (
    <div
      className={`flex items-center gap-4 px-4 py-2 rounded-lg ${
        active ? "bg-white/20" : "bg-white/10"
      }`}
    >
      <img
        src={image || FALLBACK_AVATAR}
        className={`w-14 h-14 rounded-full object-cover ${
          active ? "border-2 border-yellow-400" : "border border-white/30"
        }`}
      />
      <div>
        <div className="text-sm font-semibold">
          {active && "▶ "} {name || "-"}
        </div>
        <div className="text-xl font-extrabold">
          {runs ?? 0}
          <span className="text-sm opacity-80"> ({balls ?? 0})</span>
        </div>
      </div>
    </div>
  );
}

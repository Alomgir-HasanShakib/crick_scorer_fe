export default function ScoreHeader({ score }) {
  console.log(score);

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
      <div>
        <div className="text-5xl sm:text-6xl font-black">
          {score.battingTeam.score}
          <span className="text-red-600">/{score.battingTeam.wickets}</span>
        </div>
        <div className="text-lg text-gray-600">
          Overs {score.battingTeam.overs} | Innings {score.inningsNo}
        </div>
      </div>

      <div className="text-sm">
        {score.batsmen.map((b, idx) => (
          <>
            {b.onStrike ? (
              <div>Striker: {b.name || "—"}</div>
            ) : (
              <div>Non-Striker: {b.name || "—"}</div>
            )}
          </>
        ))}
        <div>Bowler: {score.bowler?.name || "—"}</div>
      </div>
    </div>
  );
}

export default function ResultOverlay({ score }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/90 text-white">
      <div className="text-center">
        <div className="text-4xl font-extrabold mb-3">MATCH RESULT</div>
        <div className="text-2xl">
          {score.targetAchieved
            ? `${score.battingTeam.name} won`
            : `${score.bowlingTeam.name} won`}
        </div>
      </div>
    </div>
  );
}

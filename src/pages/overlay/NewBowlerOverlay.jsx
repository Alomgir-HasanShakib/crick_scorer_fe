export default function NewBowlerOverlay({ score }) {
  const bowler = score.bowler;

  return (
    <div className="absolute top-20 right-10 bg-black/90 text-white px-8 py-6 rounded-2xl">
      <div className="text-xs uppercase opacity-70 mb-1">New Bowler</div>
      <div className="text-2xl font-extrabold">{bowler?.name}</div>
    </div>
  );
}

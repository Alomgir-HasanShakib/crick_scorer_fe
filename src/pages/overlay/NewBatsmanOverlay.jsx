export default function NewBatsmanOverlay({ score }) {
  const batsman = score.batsmen?.find((b) => b.onStrike);

  return (
    <div className="absolute z-50 top-20 left-10 bg-black/90 text-white px-8 py-6 rounded-2xl">
      <div className="text-xs uppercase opacity-70 mb-1">New Batsman</div>
      <div className="text-2xl font-extrabold">{batsman?.name}</div>
    </div>
  );
}

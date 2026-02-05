export default function ExtrasPad({
  disabled,
  onWide,
  onNoBall,
  onBye,
  onLegBye,
  onWicket,
}) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-4">
      <button onClick={onWide} disabled={disabled} className="bg-yellow-500 text-white py-3 rounded-xl">
        Wide
      </button>

      <button onClick={onNoBall} disabled={disabled} className="bg-purple-600 text-white py-3 rounded-xl">
        No Ball
      </button>

      <button onClick={onBye} disabled={disabled} className="bg-blue-500 text-white py-3 rounded-xl">
        Bye
      </button>

      <button onClick={onLegBye} disabled={disabled} className="bg-blue-500 text-white py-3 rounded-xl">
        Leg Bye
      </button>

      <button onClick={onWicket} disabled={disabled} className="bg-red-600 text-white py-3 rounded-xl">
        Wicket
      </button>
    </div>
  );
}

import { Eye, EyeOff } from "lucide-react";
import { socket } from "../socket/socket";

export default function OverlayControlPanel({
  matchId,
  overlayVisible,
  overlayType,
  onToggle,
  onChangeType,
}) {
  const emitOverlay = (visible, type) => {
    socket.emit("overlay:control", {
      matchId,
      overlay: visible ? type : null,
    });
  };

  const handleToggle = () => {
    const next = !overlayVisible;
    onToggle(next);
    emitOverlay(next, overlayType);
  };

  const handleTypeChange = (type) => {
    onChangeType(type);
    emitOverlay(overlayVisible, type);
  };

  return (
    <div className="mt-6 p-4 rounded-2xl border bg-gray-50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-sm">Overlay Control</h3>

        <button
          onClick={handleToggle}
          className="flex items-center gap-2 px-3 py-1 rounded-lg bg-black text-white text-sm"
        >
          {overlayVisible ? <EyeOff size={16} /> : <Eye size={16} />}
          {overlayVisible ? "Hide" : "Show"}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {[
          ["NEW_BATSMAN", "New Batsman"],
          ["NEW_BOWLER", "New Bowler"],
          ["BATTING_CARD", "Batting Card"],
          ["BOWLING_CARD", "Bowling Card"],
          ["RESULT", "Result"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => handleTypeChange(key)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border ${
              overlayType === key ? "bg-indigo-600 text-white" : "bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

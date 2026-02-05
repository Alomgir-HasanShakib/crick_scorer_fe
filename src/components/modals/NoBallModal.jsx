import { useState } from "react";

export default function NoBallModal({ onClose, onConfirm }) {
  const [mode, setMode] = useState("bat"); // "bat" | "bye" | "leg-bye"
  const [runs, setRuns] = useState(0);
  const [isRunOut, setIsRunOut] = useState(false);
  const [outRole, setOutRole] = useState("striker");

  const submit = () => {
    const safeRuns = Number(runs) || 0;

    onConfirm({
      // ❗ MatchScorer decides delivery, this modal only sends data
      bat: mode === "bat" ? safeRuns : 0,
      running: mode !== "bat" ? safeRuns : 0,
      byeType: mode !== "bat" ? mode : null,
      runOut: isRunOut,
      outRole,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl w-[340px]">
        <h3 className="text-xl font-bold mb-4">No Ball</h3>

        {/* MODE */}
        <select
          className="w-full border p-2 rounded mb-3"
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setRuns(0); // 🔥 reset runs on mode change
          }}
        >
          <option value="bat">Bat Runs</option>
          <option value="bye">Bye Runs</option>
          <option value="leg-bye">Leg Bye Runs</option>
        </select>

        {/* RUN BUTTONS */}
        <div className="grid grid-cols-6 gap-2 mb-4">
          {[0, 1, 2, 3, 4, 5, 6].map((r) => (
            <button
              key={r}
              onClick={() => setRuns(r)}
              className={`py-2 rounded ${
                runs === r ? "bg-green-600 text-white" : "bg-gray-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* RUN OUT */}
        <label className="flex items-center gap-2 mb-3">
          <input
            type="checkbox"
            checked={isRunOut}
            onChange={(e) => setIsRunOut(e.target.checked)}
          />
          Run Out
        </label>

        {isRunOut && (
          <select
            className="w-full border p-2 rounded mb-4"
            value={outRole}
            onChange={(e) => setOutRole(e.target.value)}
          >
            <option value="striker">Striker</option>
            <option value="nonStriker">Non-Striker</option>
          </select>
        )}

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            className="flex-1 bg-gray-400 text-white py-2 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="flex-1 bg-purple-600 text-white py-2 rounded"
            onClick={submit}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

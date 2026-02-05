import { useState } from "react";
import Modal from "./Modal";

export default function ExtraRunModal({
  title,
  extraType, // "wide" | "bye" | "leg-bye"
  onClose,
  onConfirm,
}) {
  const [runningRuns, setRunningRuns] = useState(0);
  const [isRunOut, setIsRunOut] = useState(false);
  const [outRole, setOutRole] = useState("striker");

  const submit = () => {
    onConfirm({
      running: runningRuns,   // 🔥 ONLY running
      runOut: isRunOut,
      outRole,
    });
  };

  return (
    <Modal title={title} onClose={onClose}>
      <div className="grid grid-cols-6 gap-2 mb-4">
        {[0,1,2,3,4,5,6].map((r) => (
          <button
            key={r}
            onClick={() => setRunningRuns(r)}
            className={`py-2 rounded ${
              runningRuns === r ? "bg-indigo-600 text-white" : "bg-gray-200"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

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
          className="w-full border p-2 rounded mb-3"
          value={outRole}
          onChange={(e) => setOutRole(e.target.value)}
        >
          <option value="striker">Striker</option>
          <option value="nonStriker">Non-Striker</option>
        </select>
      )}

      <button
        onClick={submit}
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
      >
        Confirm
      </button>
    </Modal>
  );
}

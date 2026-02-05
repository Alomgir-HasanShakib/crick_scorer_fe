import { useState } from "react";
import Modal from "./Modal";

export default function WicketModal({ onConfirm, onClose }) {
  const [type, setType] = useState("bowled");
  const [outRole, setOutRole] = useState("striker");
  const [runs, setRuns] = useState(0);

  const isRunOut = type === "run-out";

  return (
    <Modal title="Wicket" onClose={onClose}>
      <select
        className="w-full border p-2 rounded mb-3"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        {["bowled", "caught", "lbw", "stumped", "hit-wicket", "run-out"].map(
          (w) => (
            <option key={w} value={w}>
              {w}
            </option>
          )
        )}
      </select>

      {isRunOut && (
        <>
          <select
            className="w-full border p-2 rounded mb-3"
            value={outRole}
            onChange={(e) => setOutRole(e.target.value)}
          >
            <option value="striker">Striker</option>
            <option value="nonStriker">Non-Striker</option>
          </select>

          <div className="grid grid-cols-5 gap-2 mb-4">
            {[0, 1, 2, 3, 4].map((r) => (
              <button
                key={r}
                onClick={() => setRuns(r)}
                className={`py-2 rounded ${
                  runs === r ? "bg-indigo-600 text-white" : "bg-gray-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </>
      )}

      <button
        onClick={() =>
          onConfirm({
            delivery: { extraType: null },
            runs: {
              bat: 0,
              running: isRunOut ? runs : 0,
              extra: 0,
            },
            wicket: isRunOut
              ? { type: "run-out", outRole }
              : { type },
          })
        }
        className="w-full bg-red-600 text-white py-3 rounded-xl font-bold"
      >
        Confirm Wicket
      </button>
    </Modal>
  );
}

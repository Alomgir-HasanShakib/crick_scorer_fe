import { useState } from "react";
import Modal from "./Modal";

export default function ByeModal({ type, onConfirm, onClose }) {
  const [runs, setRuns] = useState(1);

  return (
    <Modal title={type === "bye" ? "Bye" : "Leg Bye"} onClose={onClose}>
      <div className="grid grid-cols-5 gap-2 mb-4">
        {[1, 2, 3, 4, 5, 6].map((r) => (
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

      <button
        onClick={() =>
          onConfirm({
            delivery: { extraType: type },
            runs: { bat: 0, running: runs, extra: 0 },
          })
        }
        className="w-full bg-blue-600 text-white py-3 rounded-xl"
      >
        Confirm
      </button>
    </Modal>
  );
}

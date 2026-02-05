import { useState } from "react";
import Modal from "./Modal";

export default function WideModal({ onConfirm, onClose }) {
  const [runs, setRuns] = useState(0);

  return (
    <Modal title="Wide" onClose={onClose}>
      <div className="grid grid-cols-5 gap-2 mb-4">
        {[0, 1, 2, 3, 4, 5, 6].map((r) => (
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
            delivery: { extraType: "wide" },
            runs: { bat: 0, running: runs, extra: 1 },
          })
        }
        className="w-full bg-yellow-500 text-white py-3 rounded-xl"
      >
        Confirm Wide
      </button>
    </Modal>
  );
}

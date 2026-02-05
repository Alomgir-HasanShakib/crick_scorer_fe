import { useState } from "react";
import Modal from "./Modal";

export default function OpeningPairModal({ options, onConfirm, onClose }) {
  const [striker, setStriker] = useState("");
  const [nonStriker, setNonStriker] = useState("");

  const filtered = options.filter((p) => p._id !== striker);

  return (
    <Modal title="Select Opening Batsmen" onClose={onClose}>
      <select
        className="w-full border p-2 rounded mb-3"
        value={striker}
        onChange={(e) => setStriker(e.target.value)}
      >
        <option value="">Select Striker</option>
        {options.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>

      <select
        className="w-full border p-2 rounded mb-4"
        value={nonStriker}
        onChange={(e) => setNonStriker(e.target.value)}
      >
        <option value="">Select Non-Striker</option>
        {filtered.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>

      <button
        disabled={!striker || !nonStriker}
        onClick={() => onConfirm(striker, nonStriker)}
        className="w-full bg-indigo-600 text-white py-3 rounded-xl"
      >
        Confirm Opening Pair
      </button>
    </Modal>
  );
}

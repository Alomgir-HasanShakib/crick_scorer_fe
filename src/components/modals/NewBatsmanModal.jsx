import { useState } from "react";
import Modal from "./Modal";

export default function NewBatsmanModal({
  options,
  position,
  onConfirm,
  onClose,
}) {
  const [val, setVal] = useState("");

  return (
    <Modal
      title={`Select ${position === "striker" ? "Striker" : "Non-Striker"}`}
      onClose={onClose}
    >
      <select
        className="w-full border p-2 rounded mb-4"
        value={val}
        onChange={(e) => setVal(e.target.value)}
      >
        <option value="">Select Batsman</option>
        {options.map((o) => (
          <option key={o._id} value={o._id}>
            {o.name}
          </option>
        ))}
      </select>

      <button
        disabled={!val}
        onClick={() => onConfirm(val)}
        className="w-full bg-green-600 text-white py-3 rounded-xl"
      >
        Confirm
      </button>
    </Modal>
  );
}

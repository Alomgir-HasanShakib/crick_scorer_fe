import { useState } from "react";
import Modal from "./Modal";

export default function SelectModal({ title, options, onConfirm, onClose }) {
  const [val, setVal] = useState("");

  return (
    <Modal title={title} onClose={onClose}>
      <select
        className="w-full border p-2 rounded mb-4"
        value={val}
        onChange={(e) => setVal(e.target.value)}
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o._id} value={o._id}>
            {o.name}
          </option>
        ))}
      </select>

      <button
        onClick={() => val && onConfirm(val)}
        className="w-full bg-indigo-600 text-white py-3 rounded-xl"
      >
        Confirm
      </button>
    </Modal>
  );
}

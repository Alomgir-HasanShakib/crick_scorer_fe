import { Flag } from "lucide-react";

export default function EndMatchButton({ visible, loading, onEnd }) {
  if (!visible) return null;
  

  return (
    <button
      onClick={onEnd}
      disabled={loading}
      className="w-full bg-black text-white py-4 rounded-xl font-bold flex justify-center gap-2 mt-4"
    >
      <Flag />
      End Match
    </button>
  );
}

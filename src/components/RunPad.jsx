export default function RunPad({ onRun, disabled }) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-4">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((r) => (
        <button
          key={r}
          onClick={() => onRun(r)}
          disabled={disabled}
          className="bg-indigo-600 text-white py-5 rounded-xl text-xl font-bold disabled:opacity-40"
        >
          {r}
        </button>
      ))}
    </div>
  );
}

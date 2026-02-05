import { Trophy } from "lucide-react";

export default function ThisOver({ balls }) {
  return (
    <div className="mb-6">
      <h3 className="font-bold mb-2 flex gap-2">
        <Trophy /> This Over
      </h3>

      <div className="flex gap-2 flex-wrap">
        {balls.map((b, i) => (
          <div
            key={i}
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              b === "W" ? "bg-red-600 text-white" : "bg-gray-200"
            }`}
          >
            {b}
          </div>
        ))}
      </div>
    </div>
  );
}

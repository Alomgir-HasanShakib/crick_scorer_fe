import { useEffect, useState } from "react";
import api from "../../api/axios";

const FALLBACK_AVATAR = "/avatar.png";

export default function BowlingCardOverlay({ matchId }) {
  const [bowlers, setBowlers] = useState([]);

  useEffect(() => {
    api
      .get(`/matches/${matchId}/bowling-card`)
      .then((res) => setBowlers(res.data.data || []))
      .catch(() => setBowlers([]));
  }, [matchId]);

  if (!bowlers.length) return null;

  return (
    <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-black/95 text-white rounded-3xl p-6 w-[720px] shadow-2xl">
      {/* HEADER */}
      <div className="text-xl font-extrabold mb-4 tracking-wide">
        Bowling Card
      </div>

      {/* TABLE */}
      <table className="w-full text-sm border-collapse">
        <thead className="text-white/70 border-b border-white/20">
          <tr>
            <th align="left" className="pb-2">
              Bowler
            </th>
            <th>O</th>
            <th>M</th>
            <th>R</th>
            <th>W</th>
            <th>Eco</th>
          </tr>
        </thead>

        <tbody>
          {bowlers.map((b) => (
            <tr
              key={b.playerId}
              className="border-b border-white/10 last:border-none"
            >
              <td className="py-2 flex items-center gap-3">
                <img
                  src={b.image || FALLBACK_AVATAR}
                  className="w-8 h-8 rounded-full object-cover border border-white/20"
                />
                <span className="font-medium">{b.name}</span>
              </td>
              <td align="center">{b.overs}</td>
              <td align="center">{b.maidens}</td>
              <td align="center">{b.runs}</td>
              <td align="center" className="font-bold">
                {b.wickets}
              </td>
              <td align="center">{b.economy}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* FOOTER */}
      <div className="mt-4 text-xs text-white/60 flex justify-between">
        <span>Overs • Maidens • Runs • Wickets • Economy</span>
        <span>Live Bowling Analysis</span>
      </div>
    </div>
  );
}

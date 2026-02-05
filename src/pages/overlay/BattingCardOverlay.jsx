import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function BattingCardOverlay({ matchId }) {
  const [card, setCard] = useState([]);

  useEffect(() => {
    api.get(`/matches/${matchId}/batting-card`).then((res) => {
      setCard(res.data.data || []);
    });
  }, [matchId]);

  return (
    <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-black/95 text-white rounded-3xl p-6 w-[700px]">
      <div className="text-xl font-extrabold mb-4">Batting Card</div>

      <table className="w-full text-sm">
        <thead className="opacity-70">
          <tr>
            <th align="left">Batsman</th>
            <th>R</th>
            <th>B</th>
            <th>4s</th>
            <th>6s</th>
            <th>SR</th>
          </tr>
        </thead>
        <tbody>
          {card.map((p) => (
            <tr key={p.playerId}>
              <td>{p.name}</td>
              <td>{p.runs}</td>
              <td>{p.balls}</td>
              <td>{p.fours}</td>
              <td>{p.sixes}</td>
              <td>{p.strikeRate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

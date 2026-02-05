import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { socket } from "../../socket/socket";

export default function LiveScoreboard() {
  const {matchId} = useParams();
  console.log(matchId);
  
  const [score, setScore] = useState(null);

  useEffect(() => {
    socket.connect();
    socket.emit("join:match", matchId);

    socket.on("score:update", (data) => {
      console.log(data);
      
      setScore(data);
    });

    return () => socket.disconnect();
  }, [matchId]);

  if (!score) return <div>Waiting for live score...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl">
        {score.score}/{score.wickets}
      </h1>
      <p>Overs: {score.overs}</p>
      <p>This Over: {score.thisOver.join(" ")}</p>
    </div>
  );
}

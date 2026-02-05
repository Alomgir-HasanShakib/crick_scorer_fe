import { useParams } from "react-router";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { scoringApi } from "../../api/scoring.api";
import { RotateCcw, AlertCircle, PlayCircle } from "lucide-react";
import { socket } from "../../socket/socket";

import ScoreHeader from "../../components/ScoreHeader";
import ExtrasPad from "../../components/ExtrasPad";
import RunPad from "../../components/RunPad";
import ThisOver from "../../components/ThisOver";
import EndMatchButton from "../../components/EndMatchButton";

import SelectModal from "../../components/modals/SelectModal";
import OpeningPairModal from "../../components/modals/OpeningPairModal";
import NewBatsmanModal from "../../components/modals/NewBatsmanModal";
import ExtraRunModal from "../../components/modals/ExtraRunModal";
import NoBallModal from "../../components/modals/NoBallModal";
import WicketModal from "../../components/modals/WicketModal";

export default function MatchScorer() {
  const { matchId } = useParams();

  /* ===== CORE STATE ===== */
  const [score, setScore] = useState(null);
  const [bowlingPlayers, setBowlingPlayers] = useState([]);
  const [remainingBatsmen, setRemainingBatsmen] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ===== MODALS ===== */
  const [bowlerModal, setBowlerModal] = useState(false);
  const [batsmanModal, setBatsmanModal] = useState(false);
  const [forceBowlerModal, setForceBowlerModal] = useState(false);
  const [forceBatsman, setForceBatsman] = useState(null);
  // null | "striker" | "nonStriker"

  const [extraModal, setExtraModal] = useState(null);
  const [noBallModal, setNoBallModal] = useState(false);
  const [wicketModal, setWicketModal] = useState(false);

  /* ================= SOCKET ================= */
  useEffect(() => {
    socket.connect();
    socket.emit("join:match", matchId);
    return () => socket.disconnect();
  }, [matchId]);

  /* ================= LOAD MATCH ================= */
  const loadMatchState = async () => {
    try {
      const res = await api.get(`/matches/${matchId}/current-score`);
      const data = res.data.data;
      setScore(data);
      if (!data) return;

      /* Bowler select (initial) */
      if (data.inningsStatus === "live" && !data.bowler) {
        const b = await api.get(`/innings/${data.inningsId}/bowlers`);
        setBowlingPlayers(b.data.data || []);
        setBowlerModal(true);
      } else {
        setBowlerModal(false);
      }

      /* Batsman select (initial) */
      const striker = data.batsmen?.find((b) => b.onStrike);
      const nonStriker = data.batsmen?.find((b) => !b.onStrike);

      const needsOpeningPair = !striker && !nonStriker;
      const needsNewBatsman =
        (striker && !nonStriker) || (!striker && nonStriker);

      if (
        data.inningsStatus === "live" &&
        (needsOpeningPair || needsNewBatsman)
      ) {
        const r = await api.get(`/innings/${data.inningsId}/remaining-batsmen`);
        setRemainingBatsmen(r.data.data || []);
        setBatsmanModal(true);
      } else {
        setBatsmanModal(false);
      }
    } catch {
      setError("Failed to load match");
    }
  };

  useEffect(() => {
    loadMatchState();
  }, [matchId]);

  if (!score) return <div className="p-10">Loading…</div>;

  const striker = score.batsmen?.find((b) => b.onStrike);
  const nonStriker = score.batsmen?.find((b) => !b.onStrike);

  const scoringDisabled =
    loading ||
    score.inningsStatus !== "live" ||
    !score.bowler ||
    !striker ||
    !nonStriker;

  /* ================= CORE SUBMIT ================= */
  const submitBall = async (payload) => {
    if (scoringDisabled) return;
    setLoading(true);
    try {
      await scoringApi.addBall({
        matchId,
        inningsId: score.inningsId,
        ...payload,
      });
      await loadMatchState();
    } catch {
      setError("Failed to add ball");
    } finally {
      setLoading(false);
    }
  };

  /* ================= HELPERS ================= */
  const normalRun = (r) =>
    submitBall({
      delivery: { extraType: null },
      runs: { bat: r, running: 0, extra: 0 },
    });

  const submitExtra = ({ extraType, running, runOut, outRole }) =>
    submitBall({
      delivery: { extraType },
      runs: {
        bat: 0,
        running: Number(running) || 0,
        extra: extraType === "wide" ? 1 : 0,
      },
      byeType:
        extraType === "bye" || extraType === "leg-bye" ? extraType : null,
      wicket: runOut ? { type: "run-out", outRole } : null,
    });

  const submitNoBall = ({
    bat = 0,
    running = 0,
    byeType = null,
    runOut = false,
    outRole = "striker",
  }) =>
    submitBall({
      delivery: { extraType: "no-ball" },
      runs: { bat: Number(bat) || 0, running: Number(running) || 0, extra: 1 },
      byeType,
      wicket: runOut ? { type: "run-out", outRole } : null,
    });

  /* ================= UI ================= */
  return (
    <div className="p-6 max-w-4xl mx-auto">
      {error && (
        <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">
          <AlertCircle className="inline mr-2" />
          {error}
        </div>
      )}
      {score.inningsNo === 1 &&
        score.inningsStatus === "completed" &&
        score.matchStatus === "live" && (
          <div className="bg-white shadow-xl rounded-2xl p-6 text-center mb-6">
            <h2 className="text-2xl font-bold mb-4">First Innings Completed</h2>

            <button
              onClick={() =>
                api
                  .post(`/matches/${matchId}/second-innings`)
                  .then(loadMatchState)
              }
              className="
          bg-green-600 hover:bg-green-700
          text-white px-8 py-4
          rounded-xl font-bold text-lg
        "
            >
              ▶ Start Second Innings
            </button>
          </div>
        )}

      {/* QUICK CORRECTIONS */}
      <div className="flex gap-3 mb-3">
        <button
          onClick={() => setForceBowlerModal(true)}
          className="bg-yellow-600 text-white px-4 py-2 rounded-lg font-semibold"
        >
          ✏️ Change Bowler
        </button>

        <button
          onClick={() => setForceBatsman("striker")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold"
        >
          ✏️ Change Striker
        </button>

        <button
          onClick={() => setForceBatsman("nonStriker")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold"
        >
          ✏️ Change Non-Striker
        </button>

        <button
          onClick={() =>
            api
              .post("/innings/swap-batsmen", { inningsId: score.inningsId })
              .then(loadMatchState)
          }
          disabled={scoringDisabled}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold"
        >
          🔁 Swap
        </button>
      </div>

      <ScoreHeader score={score} />
      <ThisOver balls={score.thisOver} />

      {!score.matchDecided && (
        <>
          <RunPad onRun={normalRun} disabled={scoringDisabled} />
          <ExtrasPad
            disabled={scoringDisabled}
            onWide={() => setExtraModal("wide")}
            onBye={() => setExtraModal("bye")}
            onLegBye={() => setExtraModal("leg-bye")}
            onNoBall={() => setNoBallModal(true)}
            onWicket={() => setWicketModal(true)}
          />

          <button
            onClick={() =>
              scoringApi.undo(score.inningsId).then(loadMatchState)
            }
            className="w-full bg-gray-700 text-white py-3 rounded mt-3"
          >
            <RotateCcw className="inline mr-2" /> Undo
          </button>
        </>
      )}

      <EndMatchButton
        visible={score.canEndMatch}
        loading={loading}
        onEnd={() => api.patch(`/matches/${matchId}/end`).then(loadMatchState)}
      />

      {/* ================= FORCE MODALS ================= */}

      {forceBowlerModal && (
        <SelectModal
          title="Change Bowler (Correction)"
          options={bowlingPlayers}
          onClose={() => setForceBowlerModal(false)}
          onConfirm={(id) =>
            api
              .post("/innings/change-bowler-force", {
                inningsId: score.inningsId,
                bowlerId: id,
              })
              .then(() => {
                setForceBowlerModal(false);
                loadMatchState();
              })
          }
        />
      )}

      {forceBatsman && (
        <SelectModal
          title={`Change ${forceBatsman}`}
          options={remainingBatsmen}
          onClose={() => setForceBatsman(null)}
          onConfirm={(id) =>
            api
              .post("/innings/change-batsman-force", {
                inningsId: score.inningsId,
                batsmanId: id,
                position: forceBatsman,
              })
              .then(() => {
                setForceBatsman(null);
                loadMatchState();
              })
          }
        />
      )}

      {/* ================= EXISTING MODALS (UNCHANGED) ================= */}
      {extraModal && (
        <ExtraRunModal
          title={extraModal.toUpperCase()}
          extraType={extraModal}
          onClose={() => setExtraModal(null)}
          onConfirm={(p) => {
            setExtraModal(null);
            submitExtra({ extraType: extraModal, ...p });
          }}
        />
      )}

      {noBallModal && (
        <NoBallModal
          onClose={() => setNoBallModal(false)}
          onConfirm={(p) => {
            setNoBallModal(false);
            submitNoBall(p);
          }}
        />
      )}

      {wicketModal && (
        <WicketModal
          onClose={() => setWicketModal(false)}
          onConfirm={(p) => {
            setWicketModal(false);
            submitBall(p);
          }}
        />
      )}
    </div>
  );
}

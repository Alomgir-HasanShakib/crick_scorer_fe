import { useParams } from "react-router";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { scoringApi } from "../../api/scoring.api";
import {
  RotateCcw,
  AlertCircle,
  Trophy,
  X,
  PlayCircle,
  Flag,
} from "lucide-react";

/* ======================================================
   MATCH SCORER – FINAL (WITH END MATCH)
====================================================== */
export default function MatchScorer() {
  const { matchId } = useParams();

  const [inningsId, setInningsId] = useState(localStorage.getItem("inningsId"));

  const [score, setScore] = useState(null);
  const [rawInnings, setRawInnings] = useState(null);

  const [bowlingPlayers, setBowlingPlayers] = useState([]);
  const [remainingBatsmen, setRemainingBatsmen] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const [bowlerModal, setBowlerModal] = useState(false);
  const [batsmanModal, setBatsmanModal] = useState(false);
  const [wideModal, setWideModal] = useState(false);
  const [byeModal, setByeModal] = useState(null);
  const [wicketModal, setWicketModal] = useState(false);

  /* ================= LOAD INNINGS ================= */
  const loadInnings = async () => {
    try {
      const res = await api.get(`/innings/${inningsId}`);
      const i = res.data.data;

      setRawInnings(i);

      setScore({
        runs: i.score,
        wickets: i.wickets,
        overs: `${i.oversPlayed}.${i.balls}`,
        striker: i.striker,
        nonStriker: i.nonStriker,
        bowler: i.currentBowler,
        thisOver: i.thisOver || [],
        inningsNo: i.inningsNo,
        status: i.status,
      });

      if (i.status === "live" && !i.currentBowler) {
        const b = await api.get(`/innings/${inningsId}/bowlers`);
        setBowlingPlayers(b.data.data || []);
        setBowlerModal(true);
      } else setBowlerModal(false);

      if (i.status === "live" && (!i.striker || !i.nonStriker)) {
        const r = await api.get(`/innings/${inningsId}/remaining-batsmen`);
        setRemainingBatsmen(r.data.data || []);
        setBatsmanModal(true);
      } else setBatsmanModal(false);
    } catch {
      setError("Failed to load innings");
    }
  };

  useEffect(() => {
    if (inningsId) loadInnings();
  }, [inningsId]);

  if (!score) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading…
      </div>
    );
  }

  /* ================= DERIVED ================= */
  const isFirstInningsCompleted =
    score.status === "completed" && score.inningsNo === 1;

  const needsOpeningPair =
    score.status === "live" &&
    score.striker === null &&
    score.nonStriker === null;

  const needsOneBatsman =
    score.status === "live" &&
    ((score.striker === null && score.nonStriker !== null) ||
      (score.striker !== null && score.nonStriker === null));

  const needsNewBowler = score.status === "live" && score.bowler === null;

  const scoringDisabled =
    loading ||
    needsOpeningPair ||
    needsOneBatsman ||
    needsNewBowler ||
    score.status !== "live";

  /* ================= END MATCH LOGIC ================= */
  const target =
    score.inningsNo === 2 && score.target !== null ? score.target : null;
  console.log(target);

  const targetAchieved = target && score.runs >= target;
  const allOut = score.wickets >= 10;

  const canEndMatch =
    score.inningsNo === 2 &&
    (targetAchieved || allOut || score.status === "completed");

  const endMatch = async () => {
    try {
      setLoading(true);
      await api.patch(`/matches/${matchId}/end`);
      setInfo("Match ended successfully");
    } catch {
      setError("Failed to end match");
    } finally {
      setLoading(false);
    }
  };

  /* ================= BALL ================= */
  const submitBall = async (payload) => {
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      await scoringApi.addBall({
        matchId,
        inningsId,
        ...payload,
      });
      await loadInnings();
    } catch {
      setError("Failed to add ball");
    } finally {
      setLoading(false);
    }
  };

  const normalRun = (r) =>
    submitBall({
      delivery: { extraType: null },
      runs: { bat: r, running: 0, extra: 0 },
    });

  /* ================= START 2ND INNINGS ================= */
  const startSecondInnings = async () => {
    try {
      setLoading(true);
      const res = await api.post(`/matches/${matchId}/second-innings`);
      const second = res.data.data;

      localStorage.setItem("inningsId", second._id);
      setInningsId(second._id);
      setScore(null);
    } catch {
      setError("Failed to start second innings");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 sm:p-6">
      {error && (
        <div className="max-w-4xl mx-auto mb-4 bg-red-50 border p-4 rounded-xl text-red-700 flex gap-2">
          <AlertCircle /> {error}
        </div>
      )}

      {info && (
        <div className="max-w-4xl mx-auto mb-4 bg-green-50 border p-4 rounded-xl text-green-700">
          {info}
        </div>
      )}

      {/* ================= FIRST INNINGS COMPLETE ================= */}
      {isFirstInningsCompleted && (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 text-center">
          <h2 className="text-3xl font-extrabold mb-6">
            First Innings Completed
          </h2>
          <button
            onClick={startSecondInnings}
            disabled={loading}
            className="w-full sm:w-auto bg-green-600 text-white px-10 py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 mx-auto"
          >
            <PlayCircle />
            Start Second Innings
          </button>
        </div>
      )}

      {/* ================= LIVE / COMPLETED ================= */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-6 sm:p-8">
        {/* SCORE HEADER */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div>
            <div className="text-5xl sm:text-6xl font-black">
              {score.runs}
              <span className="text-red-600">/{score.wickets}</span>
            </div>
            <div className="text-lg text-gray-600">
              Overs {score.overs} | Innings {score.inningsNo}
            </div>
          </div>
          <div className="text-sm">
            <div>Striker: {score.striker?.name || "—"}</div>
            <div>Non-Striker: {score.nonStriker?.name || "—"}</div>
            <div>Bowler: {score.bowler?.name || "—"}</div>
          </div>
        </div>

        {/* THIS OVER */}
        <div className="mb-6">
          <h3 className="font-bold mb-2 flex gap-2">
            <Trophy /> This Over
          </h3>
          <div className="flex gap-2 flex-wrap">
            {score.thisOver.map((b, i) => (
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

        {/* RUN PAD */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[0, 1, 2, 3, 4, 6].map((r) => (
            <button
              key={r}
              onClick={() => normalRun(r)}
              disabled={scoringDisabled}
              className="bg-indigo-600 text-white py-5 rounded-xl text-xl font-bold disabled:opacity-40"
            >
              {r}
            </button>
          ))}
        </div>

        {/* EXTRAS */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={() => setWideModal(true)}
            disabled={scoringDisabled}
            className="bg-yellow-500 text-white py-3 rounded-xl"
          >
            Wide
          </button>
          <button
            onClick={() => setByeModal("bye")}
            disabled={scoringDisabled}
            className="bg-blue-500 text-white py-3 rounded-xl"
          >
            Bye
          </button>
          <button
            onClick={() => setByeModal("leg-bye")}
            disabled={scoringDisabled}
            className="bg-blue-500 text-white py-3 rounded-xl"
          >
            Leg Bye
          </button>
          <button
            onClick={() => setWicketModal(true)}
            disabled={scoringDisabled}
            className="bg-red-600 text-white py-3 rounded-xl"
          >
            Wicket
          </button>
        </div>

        {/* UNDO */}
        <button
          onClick={() => scoringApi.undo(inningsId).then(loadInnings)}
          className="w-full bg-gray-700 text-white py-4 rounded-xl font-bold flex justify-center gap-2 mb-4"
        >
          <RotateCcw /> Undo
        </button>

        {/* END MATCH */}
        {canEndMatch && (
          <button
            onClick={endMatch}
            disabled={loading}
            className="w-full bg-black text-white py-4 rounded-xl font-bold flex justify-center gap-2"
          >
            <Flag />
            End Match
          </button>
        )}
      </div>

      {/* ================= MODALS ================= */}
      {bowlerModal && (
        <SelectModal
          title="Select Bowler"
          options={bowlingPlayers}
          onClose={() => setBowlerModal(false)}
          onConfirm={(id) =>
            api
              .post("/innings/change-bowler", { inningsId, bowlerId: id })
              .then(loadInnings)
          }
        />
      )}

      {batsmanModal && needsOpeningPair && (
        <OpeningPairModal
          options={remainingBatsmen}
          onClose={() => setBatsmanModal(false)}
          onConfirm={async (s, ns) => {
            await api.post("/innings/new-batsman", {
              inningsId,
              batsmanId: s,
              position: "striker",
            });
            await api.post("/innings/new-batsman", {
              inningsId,
              batsmanId: ns,
              position: "nonStriker",
            });
            loadInnings();
          }}
        />
      )}

      {batsmanModal && needsOneBatsman && (
        <NewBatsmanModal
          options={remainingBatsmen}
          position={score.striker === null ? "striker" : "nonStriker"}
          onClose={() => setBatsmanModal(false)}
          onConfirm={(id) =>
            api
              .post("/innings/new-batsman", {
                inningsId,
                batsmanId: id,
                position: score.striker === null ? "striker" : "nonStriker",
              })
              .then(loadInnings)
          }
        />
      )}

      {wideModal && (
        <WideModal
          onClose={() => setWideModal(false)}
          onConfirm={(p) => {
            setWideModal(false);
            submitBall(p);
          }}
        />
      )}

      {byeModal && (
        <ByeModal
          type={byeModal}
          onClose={() => setByeModal(null)}
          onConfirm={(p) => {
            setByeModal(null);
            submitBall(p);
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

/* ======================================================
   MODALS (UNCHANGED)
====================================================== */
function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400"
        >
          <X />
        </button>
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
}

/* ========== Wide ========= */
function WideModal({ onConfirm, onClose }) {
  const [runs, setRuns] = useState(0);
  return (
    <Modal title="Wide" onClose={onClose}>
      <div className="grid grid-cols-5 gap-2 mb-4">
        {[0, 1, 2, 3, 4].map((r) => (
          <button
            key={r}
            onClick={() => setRuns(r)}
            className={`py-2 rounded ${
              runs === r ? "bg-indigo-600 text-white" : "bg-gray-200"
            }`}
          >
            {r}
          </button>
        ))}
      </div>
      <button
        onClick={() =>
          onConfirm({
            delivery: { extraType: "wide" },
            runs: { bat: 0, running: runs, extra: 1 },
          })
        }
        className="w-full bg-yellow-500 text-white py-3 rounded-xl"
      >
        Confirm Wide
      </button>
    </Modal>
  );
}

/* ========== Bye / Leg Bye ========= */
function ByeModal({ type, onConfirm, onClose }) {
  const [runs, setRuns] = useState(1);
  return (
    <Modal title={type === "bye" ? "Bye" : "Leg Bye"} onClose={onClose}>
      <div className="grid grid-cols-5 gap-2 mb-4">
        {[1, 2, 3, 4].map((r) => (
          <button
            key={r}
            onClick={() => setRuns(r)}
            className={`py-2 rounded ${
              runs === r ? "bg-indigo-600 text-white" : "bg-gray-200"
            }`}
          >
            {r}
          </button>
        ))}
      </div>
      <button
        onClick={() =>
          onConfirm({
            delivery: { extraType: type },
            runs: { bat: 0, running: runs, extra: 0 },
          })
        }
        className="w-full bg-blue-600 text-white py-3 rounded-xl"
      >
        Confirm
      </button>
    </Modal>
  );
}

/* ========== Wicket ========= */
function WicketModal({ onConfirm, onClose }) {
  const [type, setType] = useState("bowled");
  const [outRole, setOutRole] = useState("striker");
  const [runs, setRuns] = useState(0);

  const isRunOut = type === "run-out";

  return (
    <Modal title="Wicket" onClose={onClose}>
      {/* WICKET TYPE */}
      <select
        className="w-full border p-2 rounded mb-3"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        {["bowled", "caught", "lbw", "stumped", "hit-wicket", "run-out"].map(
          (w) => (
            <option key={w} value={w}>
              {w}
            </option>
          )
        )}
      </select>

      {/* RUN OUT OPTIONS */}
      {isRunOut && (
        <>
          <select
            className="w-full border p-2 rounded mb-3"
            value={outRole}
            onChange={(e) => setOutRole(e.target.value)}
          >
            <option value="striker">Striker</option>
            <option value="nonStriker">Non-Striker</option>
          </select>

          <div className="grid grid-cols-5 gap-2 mb-4">
            {[0, 1, 2, 3, 4].map((r) => (
              <button
                key={r}
                onClick={() => setRuns(r)}
                className={`py-2 rounded ${
                  runs === r ? "bg-indigo-600 text-white" : "bg-gray-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </>
      )}

      {/* CONFIRM */}
      <button
        onClick={() =>
          onConfirm({
            delivery: { extraType: null },
            runs: {
              bat: 0,
              running: isRunOut ? runs : 0,
              extra: 0,
            },
            wicket: isRunOut
              ? {
                  type: "run-out",
                  outRole,
                }
              : {
                  type,
                },
          })
        }
        className="w-full bg-red-600 text-white py-3 rounded-xl font-bold"
      >
        Confirm Wicket
      </button>
    </Modal>
  );
}

/* ========== Select Modal ========= */
function SelectModal({ title, options, onConfirm, onClose }) {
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

function OpeningPairModal({ options, onConfirm, onClose }) {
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

function NewBatsmanModal({ options, position, onConfirm, onClose }) {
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

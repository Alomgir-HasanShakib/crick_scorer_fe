import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { playerApi } from "../../api/player.api";
import {
  Plus,
  Trash2,
  Loader2,
  User,
  Image as ImageIcon,
  Edit,
  X,
} from "lucide-react";

export default function PlayerManager() {
  const { teamId } = useParams();

  const [players, setPlayers] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);

  const [form, setForm] = useState({
    name: "",
    role: "",
    jerseyNo: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);

  /* ================= LOAD ================= */
  const load = async () => {
    setFetchLoading(true);
    try {
      const res = await playerApi.list(teamId);
      setPlayers(res.data.data || []);
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [teamId]);

  /* ================= MODAL ================= */
  const openAdd = () => {
    setEditingPlayer(null);
    setForm({ name: "", role: "", jerseyNo: "", image: null });
    setPreview(null);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingPlayer(p);
    setForm({
      name: p.name || "",
      role: p.role || "",
      jerseyNo: p.jerseyNo || "",
      image: null,
    });
    setPreview(p.image || null);
    setModalOpen(true);
  };

  /* ================= SAVE ================= */
  const savePlayer = async () => {
    if (!form.name.trim()) return alert("Player name required");

    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("teamId", teamId);
      fd.append("name", form.name);
      fd.append("role", form.role);
      fd.append("jerseyNo", form.jerseyNo);
      if (form.image) fd.append("image", form.image);

      if (editingPlayer) {
        await playerApi.update(editingPlayer._id, fd);
      } else {
        await playerApi.create(fd);
      }

      setModalOpen(false);
      load();
    } catch {
      alert("Failed to save player");
    } finally {
      setSaving(false);
    }
  };

  /* ================= DELETE ================= */
  const remove = async (id) => {
    if (!window.confirm("Delete this player?")) return;
    await playerApi.remove(id);
    load();
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-10">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-extrabold text-indigo-700 flex items-center gap-3">
            <User className="w-10 h-10" />
            Team Players
          </h1>
          <button
            onClick={openAdd}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold shadow-lg hover:scale-105 transition"
          >
            <Plus /> Add Player
          </button>
        </div>

        {/* GRID */}
        {fetchLoading ? (
          <Loader2 className="w-16 h-16 animate-spin mx-auto text-indigo-600" />
        ) : players.length === 0 ? (
          <div className="text-center text-gray-500 text-xl">
            No players added yet
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {players.map((p) => (
              <div key={p._id} className="bg-white rounded-3xl shadow-xl p-6">
                <div className="w-28 h-28 mx-auto rounded-full bg-gray-100 overflow-hidden mb-4 flex items-center justify-center">
                  {p.image ? (
                    <img src={p.image} className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-10 h-10 text-gray-400" />
                  )}
                </div>

                <h3 className="text-xl font-bold text-center">{p.name}</h3>
                <p className="text-center text-gray-500">{p.role || "—"}</p>
                <p className="text-center text-sm text-gray-400">
                  Jersey: {p.jerseyNo || "—"}
                </p>

                <div className="flex justify-between mt-6">
                  <button
                    onClick={() => openEdit(p)}
                    className="text-indigo-600 flex items-center gap-1"
                  >
                    <Edit size={18} /> Edit
                  </button>
                  <button
                    onClick={() => remove(p._id)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= MODAL ================= */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400"
            >
              <X />
            </button>

            <h2 className="text-2xl font-bold mb-6">
              {editingPlayer ? "Edit Player" : "Add Player"}
            </h2>

            {/* IMAGE UPLOAD */}
            <label className="block mb-4 cursor-pointer">
              <div className="border-2 border-dashed rounded-xl p-6 text-center hover:border-indigo-500 transition">
                {preview ? (
                  <img
                    src={preview}
                    className="w-24 h-24 mx-auto rounded-full object-cover"
                  />
                ) : (
                  <>
                    <ImageIcon className="w-10 h-10 mx-auto text-gray-400 mb-2" />
                    <p className="text-gray-500 text-sm">
                      Click to upload player image
                    </p>
                  </>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setForm((f) => ({ ...f, image: file }));
                    setPreview(URL.createObjectURL(file));
                  }
                }}
              />
            </label>

            {/* NAME */}
            <input
              placeholder="Player name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full border p-3 rounded-xl mb-3"
            />

            {/* ROLE SELECT */}
            <select
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              className="w-full border p-3 rounded-xl mb-3"
            >
              <option value="">Select Role</option>
              <option value="batsman">Batsman</option>
              <option value="bowler">Bowler</option>
              <option value="all-rounder">All-rounder</option>
              <option value="keeper">Wicket-keeper</option>
            </select>

            {/* JERSEY */}
            <input
              placeholder="Jersey number"
              value={form.jerseyNo}
              onChange={(e) =>
                setForm((f) => ({ ...f, jerseyNo: e.target.value }))
              }
              className="w-full border p-3 rounded-xl mb-6"
            />

            <button
              onClick={savePlayer}
              disabled={saving}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold"
            >
              {saving ? "Saving..." : "Save Player"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

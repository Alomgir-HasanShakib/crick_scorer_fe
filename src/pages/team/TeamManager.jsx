import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { teamApi } from "../../api/team.api";
import {
  Users,
  Plus,
  Trash2,
  Loader2,
  Shield,
  ArrowRight,
  Pencil,
  X,
  Upload,
} from "lucide-react";

/* ======================================================
   TEAM MANAGER
====================================================== */
export default function TeamManager() {
  const { groupId, tournamentId } = useParams();

  const [teams, setTeams] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(true);

  /* ---------- CREATE ---------- */
  const [name, setName] = useState("");
  const [shortName, setShortName] = useState("");
  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState(null);
  const [creating, setCreating] = useState(false);

  /* ---------- EDIT ---------- */
  const [editTeam, setEditTeam] = useState(null);
  const [editPreview, setEditPreview] = useState(null);
  const [editLoading, setEditLoading] = useState(false);

  /* ================= LOAD ================= */
  const load = async () => {
    setFetchLoading(true);
    try {
      const res = await teamApi.list(tournamentId);
      setTeams(res.data.data || []);
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [tournamentId]);

  /* ================= CREATE ================= */
  const createTeam = async () => {
    if (!name || !shortName) return;

    const fd = new FormData();
    fd.append("tournamentId", tournamentId);
    fd.append("name", name);
    fd.append("shortName", shortName);
    if (logo) fd.append("logo", logo);

    setCreating(true);
    try {
      await teamApi.create(fd);
      setName("");
      setShortName("");
      setLogo(null);
      setPreview(null);
      load();
    } finally {
      setCreating(false);
    }
  };

  /* ================= UPDATE ================= */
  const updateTeam = async () => {
    const fd = new FormData();
    fd.append("name", editTeam.name);
    fd.append("shortName", editTeam.shortName);
    if (editTeam.newLogo) fd.append("logo", editTeam.newLogo);

    setEditLoading(true);
    try {
      await teamApi.update(editTeam._id, fd);
      setEditTeam(null);
      setEditPreview(null);
      load();
    } finally {
      setEditLoading(false);
    }
  };

  /* ================= DELETE ================= */
  const removeTeam = async (id) => {
    if (!window.confirm("Delete this team?")) return;
    await teamApi.remove(id);
    load();
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-10">
      <h1 className="text-5xl font-extrabold text-center mb-12">
        Team Management
      </h1>

      {/* ================= CREATE ================= */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 mb-14">
        <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center">
          <Plus /> Create Team
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input
            placeholder="Team Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-4 rounded-xl"
          />
          <input
            placeholder="Short Name (e.g. IND)"
            value={shortName}
            onChange={(e) => setShortName(e.target.value.toUpperCase())}
            className="border p-4 rounded-xl"
          />
          <label className="border p-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer">
            <Upload />
            Logo
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                setLogo(file);
                setPreview(URL.createObjectURL(file));
              }}
            />
          </label>
        </div>

        {preview && (
          <img
            src={preview}
            className="w-24 h-24 rounded-full object-cover mb-4"
          />
        )}

        <button
          onClick={createTeam}
          disabled={creating}
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold"
        >
          {creating ? "Creating..." : "Create Team"}
        </button>
      </div>

      {/* ================= LIST ================= */}
      {fetchLoading ? (
        <Loader2 className="w-16 h-16 mx-auto animate-spin text-indigo-600" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teams.map((team) => (
            <div
              key={team._id}
              className="bg-white rounded-3xl shadow-lg p-6 relative"
            >
              <div className="flex justify-center mb-4">
                {team.logo ? (
                  <img
                    src={team.logo}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                ) : (
                  <Shield className="w-20 h-20 text-indigo-400" />
                )}
              </div>

              <h3 className="text-xl font-bold text-center">{team.name}</h3>
              <p className="text-center text-gray-500">{team.shortName}</p>

              <div className="flex justify-between mt-6">
                <Link
                  to={`/team/${team._id}/players`}
                  className="flex gap-2 text-indigo-600 font-semibold"
                >
                  <Users /> Players
                </Link>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setEditTeam({ ...team });
                      setEditPreview(team.logo || null);
                    }}
                  >
                    <Pencil className="text-gray-600" />
                  </button>
                  <button onClick={() => removeTeam(team._id)}>
                    <Trash2 className="text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= EDIT MODAL ================= */}
      {editTeam && (
        <Modal onClose={() => setEditTeam(null)} title="Edit Team">
          <input
            value={editTeam.name}
            onChange={(e) => setEditTeam({ ...editTeam, name: e.target.value })}
            className="border p-3 rounded mb-3 w-full"
          />
          <input
            value={editTeam.shortName}
            onChange={(e) =>
              setEditTeam({
                ...editTeam,
                shortName: e.target.value.toUpperCase(),
              })
            }
            className="border p-3 rounded mb-3 w-full"
          />

          <label className="border p-3 rounded flex justify-center gap-2 cursor-pointer mb-3">
            <Upload /> Change Logo
            <input
              hidden
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                setEditTeam({ ...editTeam, newLogo: file });
                setEditPreview(URL.createObjectURL(file));
              }}
            />
          </label>

          {editPreview && (
            <img
              src={editPreview}
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />
          )}

          <button
            onClick={updateTeam}
            disabled={editLoading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl"
          >
            {editLoading ? "Saving..." : "Save Changes"}
          </button>
        </Modal>
      )}
    </div>
  );
}

/* ======================================================
   MODAL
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

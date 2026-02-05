import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { groupApi } from "../../api/group.api";
import { Users, Plus, Loader2, Hash } from "lucide-react"; // npm install lucide-react

export default function GroupManager() {
  const { tournamentId } = useParams();
  const [groups, setGroups] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    groupApi.list(tournamentId)
      .then((res) => {
        setGroups(res.data.data || []);
        setFetchLoading(false);
      })
      .catch(() => setFetchLoading(false));
  }, [tournamentId]);

  const create = async () => {
    if (!name.trim()) {
      setError("Group name is required!");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await groupApi.create({ tournamentId, name: name.trim() });
      // Refresh groups without full reload
      const res = await groupApi.list(tournamentId);
      setGroups(res.data.data || []);
      setName("");
    } catch (err) {
      setError("Failed to create group. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-6">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="flex justify-center mb-6">
          <div className="p-6 bg-gradient-to-r from-indigo-600 to-purple-700 rounded-full shadow-2xl">
            <Users className="w-16 h-16 text-white" />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-4">
          Manage Groups
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Create and organize groups for your tournament. Divide teams fairly and get ready for the action!
        </p>
      </div>

      {/* Create Group Form */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
            <Plus className="w-9 h-9 text-indigo-600" />
            Create New Group
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !loading && create()}
              placeholder="Enter group name (e.g., Group A, Red Division)"
              className="flex-1 px-6 py-5 text-lg bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-500 transition-all"
            />
            <button
              onClick={create}
              disabled={loading}
              className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white font-bold text-xl px-10 py-5 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-7 h-7 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-7 h-7" />
                  Add Group
                </>
              )}
            </button>
          </div>
          {error && <p className="mt-4 text-red-500 font-medium">{error}</p>}
        </div>
      </div>

      {/* Groups Grid */}
      <div className="max-w-7xl mx-auto">
        {fetchLoading ? (
          <div className="text-center py-20">
            <Loader2 className="w-16 h-16 mx-auto animate-spin text-indigo-600" />
          </div>
        ) : groups.length === 0 ? (
          <div className="text-center py-20">
            <Users className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No groups yet</h3>
            <p className="text-gray-500">Create your first group to start organizing teams!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {groups.map((g, index) => (
              <Link
                key={g._id}
                to={`/tournament/${tournamentId}/group/${g._id}/teams`}
                className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-4"
              >
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="relative p-10 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center group-hover:from-white/30 group-hover:to-white/20 transition-all">
                    <Hash className="w-10 h-10 text-indigo-600 group-hover:text-white transition" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 group-hover:text-white transition">
                    {g.name || `Group ${index + 1}`}
                  </h3>
                  <p className="mt-3 text-gray-600 group-hover:text-white/80 transition">
                    Manage Teams →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
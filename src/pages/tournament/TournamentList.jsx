import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Link } from "react-router";
import {
  Trophy,
  Calendar,
  Users,
  Plus,
  ArrowRight,
  GamepadIcon,
} from "lucide-react"; // npm install lucide-react

export default function TournamentList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/tournaments")
      .then((res) => {
        setList(res.data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Header Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-4">
                <Trophy className="w-12 h-12" />
                My Tournaments
              </h1>
              <p className="text-xl opacity-90">
                Manage and explore all your gaming tournaments in one place
              </p>
            </div>
            <Link
              to="/tournament/create"
              className="group bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3"
            >
              <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
              Create New Tournament
            </Link>
          </div>
        </div>
      </div>

      {/* Tournament Cards Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {list.length === 0 ? (
          <div className="text-center py-20">
            <GamepadIcon className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">
              No tournaments yet
            </h3>
            <p className="text-gray-500 mb-8">
              Start by creating your first tournament!
            </p>
            <Link
              to="/tournament/create"
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Create Tournament <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {list.map((t) => (
              <Link
                key={t._id}
                to={`/tournament/${t._id}`}
                className="group block bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                {/* Card Image Placeholder (you can add real banner later) */}
                <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-30 transition"></div>
                  <div className="absolute bottom-4 left-6 text-white">
                    <Trophy className="w-10 h-10 mb-2 opacity-80" />
                    <p className="text-sm font-medium opacity-90">Tournament</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-sm font-semibold">Active</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition">
                    {t.name || "Unnamed Tournament"}
                  </h3>

                  <div className="space-y-3 text-sm text-gray-600">
                    {t.gameType && (
                      <div className="flex items-center gap-3">
                        <GamepadIcon className="w-5 h-5 text-indigo-500" />
                        <span>{t.gameType}</span>
                      </div>
                    )}
                    {t.startDate && (
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-indigo-500" />
                        <span>
                          {new Date(t.startDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    {t.totalTeams && (
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-indigo-500" />
                        <span>{t.totalTeams} Teams</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-indigo-600 font-medium flex items-center gap-2">
                      View Details
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// src/layouts/DashboardLayout.jsx
import { Outlet, NavLink, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import {
  Trophy,
  PlusCircle,
  LayoutDashboard,
  Users,
  Calendar,
  PlayCircle,
  Menu,
  X,
  LogOut,
} from "lucide-react";

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Extract tournamentId from URL
  const match = location.pathname.match(/\/tournament\/([^/]+)/);
  const tournamentId = match ? match[1] : null;

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("cric_token");
    localStorage.removeItem("inningsId");
    navigate("/login");
  };

  /* ================= NAV ITEM ================= */
  const NavItem = ({ to, icon: Icon, label, end }) => (
    <NavLink
      to={to}
      end={end}
      onClick={() => setMobileOpen(false)}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition font-medium
        ${
          isActive
            ? "bg-indigo-900 text-white shadow"
            : "text-indigo-100 hover:bg-indigo-700"
        }`
      }
    >
      <Icon className="w-5 h-5 shrink-0" />
      <span className="truncate">{label}</span>
    </NavLink>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex overflow-hidden">
      {/* ================= MOBILE OVERLAY ================= */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`
          fixed md:static z-50 inset-y-0 left-0
          w-72 bg-indigo-800 text-white
          transform transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          flex flex-col
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-indigo-700">
          <div className="text-xl font-bold">Tournament Manager</div>
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <X />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <NavItem to="/" end icon={Trophy} label="Tournaments" />
          <NavItem
            to="/tournament/create"
            icon={PlusCircle}
            label="Create Tournament"
          />

          {tournamentId && (
            <>
              <div className="pt-6 pb-2 px-4 text-indigo-300 text-xs uppercase tracking-wide">
                Current Tournament
              </div>

              <NavItem
                to={`/tournament/${tournamentId}`}
                icon={LayoutDashboard}
                label="Dashboard"
              />
              <NavItem
                to={`/tournament/${tournamentId}/groups`}
                icon={Users}
                label="Groups"
              />
              <NavItem
                to={`/tournament/${tournamentId}/matches`}
                icon={Calendar}
                label="Matches"
              />
              <NavItem
                to={`/tournament/${tournamentId}/match/create`}
                icon={PlayCircle}
                label="Create Match"
              />
            </>
          )}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-indigo-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-100 hover:bg-red-600 transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <div className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <header className="bg-white shadow-sm px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-gray-700"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </button>
            <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 truncate">
              {tournamentId
                ? `Tournament: ${tournamentId}`
                : "Tournament List"}
            </h1>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

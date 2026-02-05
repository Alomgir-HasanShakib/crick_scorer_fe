import { BrowserRouter, Routes, Route } from "react-router";

/* AUTH */
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

/* TOURNAMENT */
import TournamentList from "./pages/tournament/TournamentList";
import TournamentCreate from "./pages/tournament/TournamentCreate";
import TournamentDashboard from "./pages/tournament/TournamentDashboard";

/* GROUP / TEAM / PLAYER */
import GroupManager from "./pages/group/GroupManager";
import TeamManager from "./pages/team/TeamManager";
import PlayerManager from "./pages/player/PlayerManager";

/* MATCH */
import MatchList from "./pages/match/MatchList";
import MatchCreate from "./pages/match/MatchCreate";
import MatchScorer from "./pages/match/MatchScorer";
import MatchStart from "./pages/match/MatchStart";
import LiveScoreboard from "./pages/match/LiveScoreboard";

/* OVERLAY */
import OBSOverlay from "./pages/overlay/OBSOverlay";

/* ROUTE GUARDS */
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

/* LAYOUT */
import DashboardLayout from "./layouts/DashboardLayout";  // নতুন

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC AUTH */}
        <Route
          path="/login"
          element={<PublicRoute><Login /></PublicRoute>}
        />
        <Route
          path="/register"
          element={<PublicRoute><Register /></PublicRoute>}
        />

        {/* PROTECTED DASHBOARD WITH LAYOUT */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<TournamentList />} />
          <Route path="/tournament/create" element={<TournamentCreate />} />
          <Route path="/tournament/:tournamentId" element={<TournamentDashboard />} />
          <Route path="/tournament/:tournamentId/groups" element={<GroupManager />} />
          <Route path="/tournament/:tournamentId/group/:groupId/teams" element={<TeamManager />} />
          <Route path="/team/:teamId/players" element={<PlayerManager />} />
          <Route path="/tournament/:tournamentId/matches" element={<MatchList />} />
          <Route path="/tournament/:tournamentId/match/create" element={<MatchCreate />} />
          <Route path="/match/:matchId/start" element={<MatchStart />} />
          <Route path="/scorer/match/:matchId" element={<MatchScorer />} />
        </Route>

        {/* PUBLIC VIEWS (NO DASHBOARD LAYOUT) */}
        <Route path="/match/:matchId/live" element={<LiveScoreboard />} />
        <Route path="/overlay/match/:matchId" element={<OBSOverlay />} />
      </Routes>
    </BrowserRouter>
  );
}
import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import MovieDetails from "./pages/MovieDetails";
import DiscoverPage from "./pages/DiscoverPage";
import DiscoverActorPage from "./pages/DiscoverActorPage";
import ActorDetails from "./pages/ActorDetails";
import LoginPage from "./pages/LoginPage";
import WatchlistPage from "./pages/WatchlistPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/movies/:id" element={<MovieDetails />} />
      <Route path="/discover" element={<DiscoverPage />} />
      <Route path="/discoverActors" element={<DiscoverActorPage />} />
      <Route path="/actors/:id" element={<ActorDetails />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/watchlist" element={<WatchlistPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;

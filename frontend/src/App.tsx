import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import DiscoverPage from "./pages/DiscoverPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/discover" element={<DiscoverPage />} />
    </Routes>
  );
}

export default App;

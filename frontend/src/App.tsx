import './App.css';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Mainpage</h1>} />
      <Route path="/discover" element={<h1>discover</h1>} />
    </Routes>
  );
}

export default App;

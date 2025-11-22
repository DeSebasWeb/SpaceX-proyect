import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Upcoming from './pages/Upcoming';
import Rockets from './pages/Rockets';
import LaunchDetailPage from './pages/LaunchDetailPage';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/rockets" element={<Rockets />} />
        <Route path="/launch/:id" element={<LaunchDetailPage />} />
      </Routes>
    </div>
  );
}

export default App;

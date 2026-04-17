import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import CrimesList from './pages/CrimesList';
import AddCrime from './pages/AddCrime';
import CrimeDetail from './pages/CrimeDetail';
import Analytics from './pages/Analytics';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <Navigation />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/crimes" element={<CrimesList />} />
          <Route path="/add-crime" element={<AddCrime />} />
          <Route path="/crime/:reportId" element={<CrimeDetail />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

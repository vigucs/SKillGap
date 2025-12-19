import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Boot } from './pages/Boot';
import { Home } from './pages/Home';
import { RoleAnalysis } from './pages/RoleAnalysis';
import { UserSkillInput } from './pages/UserSkillInput';
import { GapDashboard } from './pages/GapDashboard';
import { Roadmap } from './pages/Roadmap';
import { Settings } from './pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Boot />} />
        <Route path="/home" element={<Home />} />
        <Route path="/analysis" element={<RoleAnalysis />} />
        <Route path="/input" element={<UserSkillInput />} />
        <Route path="/gap-report" element={<GapDashboard />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  );
}

export default App;

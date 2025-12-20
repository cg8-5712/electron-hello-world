import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Home from '../Pages/Home';
import GitHub from '../Pages/GitHub';
import SystemInfo from '../Pages/SystemInfo';

function App() {
  return (
    <HashRouter>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
        <Link to="/github" style={{ marginRight: '15px' }}>GitHub</Link>
        <Link to="/system">System Info</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/github" element={<GitHub />} />
        <Route path="/system" element={<SystemInfo />} />
      </Routes>
    </HashRouter>
  );
}

export default App;

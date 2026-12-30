import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom';
import PublicPage from './pages/PublicPage';
import DayDetail from './pages/DayDetail';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

const Router = import.meta.env.VITE_STATIC === 'true' ? HashRouter : BrowserRouter;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicPage />} />
        <Route path="/day/:dayNumber" element={<DayDetail />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import DoctorList from './pages/DoctorList';
import CreateAppointment from './pages/CreateAppointment';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

const Navigation = () => {
  const location = useLocation();
  const token = localStorage.getItem('token');

  if (!token && location.pathname === '/login') return null;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/70 border-b border-white/10 shadow-lg">
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-br from-indigo-500 to-cyan-400 p-2 rounded-xl shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.315 48.315 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
            </svg>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
            MediTurnos
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/doctors" className={`text-sm font-medium transition-colors hover:text-cyan-400 ${location.pathname === '/doctors' ? 'text-cyan-400' : 'text-slate-300'}`}>
            Médicos
          </Link>
          <Link to="/appointments/new" className={`text-sm font-medium transition-colors hover:text-cyan-400 ${location.pathname === '/appointments/new' ? 'text-cyan-400' : 'text-slate-300'}`}>
            Nuevo Turno
          </Link>
          {token && (
            <button
              onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }}
              className="px-5 py-2.5 rounded-full text-sm font-medium bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-all hover:border-white/20 hover:shadow-lg active:scale-95"
            >
              Cerrar Sesión
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0f172a] text-slate-50 flex flex-col items-stretch relative overflow-hidden backdrop-blur-3xl">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px] pointer-events-none" />

        <Navigation />

        <main className="flex-grow container mx-auto px-4 sm:px-6 py-8 relative z-10 w-full flex flex-col">
          <Routes>
            <Route path="/" element={<Navigate to="/doctors" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/doctors"
              element={
                <PrivateRoute>
                  <DoctorList />
                </PrivateRoute>
              }
            />
            <Route
              path="/appointments/new"
              element={
                <PrivateRoute>
                  <CreateAppointment />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>

        <footer className="relative z-10 py-6 text-center text-slate-500 text-sm border-t border-white/5 bg-slate-900/30">
          <p>&copy; 2026 MediTurnos Pro &mdash; Diseñado con excelencia</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;

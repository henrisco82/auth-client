import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import { OAuthProvider, useOAuth } from './contexts/OAuthContext';

// Loading component for authorization processing
function Authorized() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
        <p className="text-slate-600">Processing authentication...</p>
      </div>
    </div>
  );
}

function AppContent() {
  const { isAuthenticated } = useOAuth();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/authorized" element={<Authorized />} />
      <Route
        path="/dashboard"
        element={isAuthenticated ? <Dashboard /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <OAuthProvider>
      <AppContent />
    </OAuthProvider>
  );
}

export default App;
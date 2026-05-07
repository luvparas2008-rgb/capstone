import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Categories from './pages/Categories.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import MyList from './pages/MyList.jsx';
import Profile from './pages/Profile.jsx';
import Search from './pages/Search.jsx';
import Watch from './pages/Watch.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { useUser } from './context/UserContext.jsx';

function AppLayout({ children }) {
  const { isAuthenticated } = useAuth();
  const { activeProfile } = useUser();

  return (
    <div className="min-h-screen bg-netflix-dark text-white">
      {isAuthenticated && activeProfile ? <Navbar /> : null}
      {children}
    </div>
  );
}

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/profiles"
          element={
            <ProtectedRoute requireProfile={false}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <Categories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <Search />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-list"
          element={
            <ProtectedRoute>
              <MyList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/watch/:id"
          element={
            <ProtectedRoute>
              <Watch />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

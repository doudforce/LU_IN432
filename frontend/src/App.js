import './App.css';
import { BrowserRouter, Routes, Route , Navigate } from "react-router-dom";

import Signup from './pages/Signup';
import Login from './pages/Login';
import DisplayAll from './pages/DisplayAll';
import CartPage from './pages/CartPage';
import SearchPage from './pages/SearchPage';
import White from './pages/White';
import AdminPanel from './pages/AdminPanel';
import ProtectedRoute from './security/ProtectedRoute';

import Navbar from './components/Navbar';

function App() {
  return (
    
    <BrowserRouter>
      <Routes>

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/white" element={<White />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Navbar />
              <DisplayAll />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Navbar />
              <CartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <Navbar />
              <SearchPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
    
  );
}

export default App;

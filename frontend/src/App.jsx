import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BikeDetails from './pages/BikeDetails';
import AddBike from './pages/AddBike';
import EditBike from './pages/EditBike';
import MyListings from './pages/MyListings';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bikes/:id" element={<BikeDetails />} />
          <Route
            path="/login"
            element={user ? <Navigate to="/" /> : <Login />}
          />
          <Route
            path="/register"
            element={user ? <Navigate to="/" /> : <Register />}
          />
          <Route
            path="/add-bike"
            element={user ? <AddBike /> : <Navigate to="/login" />}
          />
          <Route
            path="/edit-bike/:id"
            element={user ? <EditBike /> : <Navigate to="/login" />}
          />
          <Route
            path="/my-listings"
            element={user ? <MyListings /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;

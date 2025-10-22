import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CarListing from './pages/carListing';
import OrderPage from './pages/orderPage';
import Navbar from './components/Navbar';
import './App.css';

function AppLayout() {
  return (
    <div className="App bg-gray-50 font-sans">
      <Navbar />
      <main className="pb-20 md:pb-0">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/listing" element={<CarListing />} />
          <Route path="/order" element={<OrderPage />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
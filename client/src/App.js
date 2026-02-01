import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import UserAuth from './pages/UserAuth';
import UserHotels from './pages/UserHotels';
import UserBookings from './pages/UserBookings';
import BookingForm from './pages/BookingForm';
import BookingConfirmation from './pages/BookingConfirmation';
import AgentLogin from './pages/AgentLogin';
import PMSDashboard from './pages/PMSDashboard';
import ReceptionLogin from './pages/ReceptionLogin';
import ReceptionDashboard from './pages/ReceptionDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home Route */}
          <Route path="/" element={<HomePage />} />
          
          {/* User Routes */}
          <Route path="/user/auth" element={<UserAuth />} />
          <Route path="/user/hotels" element={<UserHotels />} />
          <Route path="/user/bookings" element={<UserBookings />} />
          <Route path="/user/book/:hotelId/:roomId" element={<BookingForm />} />
          <Route path="/user/confirmation/:bookingId" element={<BookingConfirmation />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AgentLogin />} />
          <Route path="/admin/dashboard" element={<PMSDashboard />} />
          
          {/* Legacy Agent Routes for backward compatibility */}
          <Route path="/agent/login" element={<AgentLogin />} />
          <Route path="/agent/dashboard" element={<PMSDashboard />} />
          
          {/* Reception Routes */}
          <Route path="/reception/login" element={<ReceptionLogin />} />
          <Route path="/reception/dashboard" element={<ReceptionDashboard />} />
          
          {/* Legacy Routes for backward compatibility */}
          <Route path="/book/:hotelId/:roomId" element={<BookingForm />} />
          <Route path="/confirmation/:bookingId" element={<BookingConfirmation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
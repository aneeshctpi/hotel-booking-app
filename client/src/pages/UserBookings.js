import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UserBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem('userAuth');
    if (!userData) {
      navigate('/user/auth');
      return;
    }
    setUser(JSON.parse(userData));

    // Load bookings from localStorage (in a real app, this would be from an API)
    const savedBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    setBookings(savedBookings);
  }, [navigate]);

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const updatedBookings = bookings.map(booking =>
        booking.bookingId === bookingId
          ? { ...booking, status: 'Cancelled' }
          : booking
      );
      setBookings(updatedBookings);
      localStorage.setItem('userBookings', JSON.stringify(updatedBookings));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userAuth');
    navigate('/');
  };

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <div className="user-bookings">
      <div className="user-header">
        <div className="user-info">
          <h1>Welcome, {user.name}!</h1>
          <p>Manage your bookings</p>
        </div>
        <div className="header-actions">
          <button onClick={() => navigate('/user/hotels')} className="bookings-btn">
            Browse Hotels
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <button onClick={() => navigate('/user/hotels')} className="back-btn">
          Back to Hotels
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <h3>No bookings found</h3>
          <p>You haven't made any bookings yet.</p>
          <button 
            onClick={() => navigate('/user/hotels')}
            className="book-now-btn"
          >
            Book Your First Stay
          </button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map(booking => (
            <div key={booking.bookingId} className="booking-card">
              <div className="booking-header">
                <div className="booking-id">
                  <h3>Booking #{booking.bookingId}</h3>
                  <span className={`status ${booking.status?.toLowerCase() || 'confirmed'}`}>
                    {booking.status || 'Confirmed'}
                  </span>
                </div>
                <div className="booking-amount">
                  ₹{booking.totalAmount?.toLocaleString()}
                </div>
              </div>

              <div className="booking-details">
                <div className="hotel-info">
                  <h4>{booking.hotelName}</h4>
                  <p>{booking.roomType}</p>
                </div>

                <div className="stay-info">
                  <div className="date-info">
                    <span>Check-in: {new Date(booking.checkIn).toLocaleDateString()}</span>
                    <span>Check-out: {new Date(booking.checkOut).toLocaleDateString()}</span>
                  </div>
                  <div className="guest-info">
                    <span>Guests: {booking.guests}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  <button 
                    onClick={() => navigate(`/user/confirmation/${booking.bookingId}`)}
                    className="view-btn"
                  >
                    View Details
                  </button>
                  {(!booking.status || booking.status === 'Confirmed') && (
                    <button 
                      onClick={() => handleCancelBooking(booking.bookingId)}
                      className="cancel-btn"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserBookings;

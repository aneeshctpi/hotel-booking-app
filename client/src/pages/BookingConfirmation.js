import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    // Get booking from localStorage for demo
    const storedBooking = localStorage.getItem('currentBooking');
    if (storedBooking) {
      const bookingData = JSON.parse(storedBooking);
      if (bookingData.bookingId === bookingId) {
        setBooking(bookingData);
      }
    }
  }, [bookingId]);

  const calculateNights = () => {
    if (!booking) return 0;
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    return Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
  };

  if (!booking) {
    return (
      <div className="confirmation-error">
        <h2>Booking Not Found</h2>
        <p>We couldn't find your booking details.</p>
        <button onClick={() => navigate('/')} className="home-button">
          Return to Home
        </button>
      </div>
    );
  }

  const nights = calculateNights();

  return (
    <div className="confirmation-page">
      <div className="user-header">
        <div className="user-info">
          <h1>Booking Confirmed!</h1>
          <p>Your reservation is complete</p>
        </div>
        <div className="header-actions">
          <button onClick={() => navigate('/user/bookings')} className="bookings-btn">
            My Bookings
          </button>
          <button onClick={() => {localStorage.removeItem('userAuth'); navigate('/');}} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
      
    <div className="confirmation-container">
      <div className="confirmation-header">
        <div className="success-icon">✅</div>
        <h1>Booking Confirmed!</h1>
        <p>Your reservation has been successfully confirmed</p>
      </div>

      <div className="booking-details-card">
        <div className="booking-id">
          <h3>Booking Reference</h3>
          <p className="booking-ref">{booking.bookingId}</p>
        </div>

        <div className="guest-details">
          <h3>Guest Information</h3>
          <div className="detail-row">
            <span className="label">Name:</span>
            <span className="value">{booking.guestName}</span>
          </div>
          <div className="detail-row">
            <span className="label">Email:</span>
            <span className="value">{booking.email}</span>
          </div>
          <div className="detail-row">
            <span className="label">Phone:</span>
            <span className="value">{booking.phone}</span>
          </div>
          <div className="detail-row">
            <span className="label">Guests:</span>
            <span className="value">{booking.guests}</span>
          </div>
        </div>

        <div className="hotel-details">
          <h3>Hotel Information</h3>
          <div className="detail-row">
            <span className="label">Hotel:</span>
            <span className="value">{booking.hotelName}</span>
          </div>
          <div className="detail-row">
            <span className="label">Room Type:</span>
            <span className="value">{booking.roomType}</span>
          </div>
        </div>

        <div className="stay-details">
          <h3>Stay Details</h3>
          <div className="detail-row">
            <span className="label">Check-in:</span>
            <span className="value">{new Date(booking.checkIn).toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>
          <div className="detail-row">
            <span className="label">Check-out:</span>
            <span className="value">{new Date(booking.checkOut).toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>
          <div className="detail-row">
            <span className="label">Duration:</span>
            <span className="value">{nights} night{nights > 1 ? 's' : ''}</span>
          </div>
        </div>

        <div className="payment-details">
          <h3>Payment Summary</h3>
          <div className="detail-row">
            <span className="label">Room Rate:</span>
            <span className="value">₹{(booking.totalAmount / nights).toLocaleString()}/night</span>
          </div>
          <div className="detail-row">
            <span className="label">Total Nights:</span>
            <span className="value">{nights}</span>
          </div>
          <div className="detail-row total-amount">
            <span className="label"><strong>Total Amount:</strong></span>
            <span className="value"><strong>₹{booking.totalAmount.toLocaleString()}</strong></span>
          </div>
        </div>

        {booking.specialRequests && (
          <div className="special-requests">
            <h3>Special Requests</h3>
            <p>{booking.specialRequests}</p>
          </div>
        )}
      </div>

      <div className="confirmation-actions">
        <button onClick={() => window.print()} className="print-button">
          Print Confirmation
        </button>
        <button onClick={() => navigate('/')} className="home-button">
          Book Another Stay
        </button>
      </div>

      <div className="important-info">
        <h3>Important Information</h3>
        <ul>
          <li>Please arrive at the hotel with a valid photo ID</li>
          <li>Check-in time is 2:00 PM, Check-out time is 11:00 AM</li>
          <li>For any changes or cancellations, contact the hotel directly</li>
          <li>A confirmation email has been sent to {booking.email}</li>
        </ul>
      </div>
    </div>
    </div>
  );
};

export default BookingConfirmation;

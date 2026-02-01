import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHotelsFromDB } from '../data/hotelDatabase';
import { isDateRangeAvailable, getAvailableDates, formatTime12Hour, getMinimumCheckInDate, validateMinimumCheckInTime, getMinimumCheckInTime } from '../utils/bookingUtils';

const ReceptionDashboard = () => {
  const [reception, setReception] = useState(null);
  const [hotel, setHotel] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');
  const [showDirectBooking, setShowDirectBooking] = useState(false);
  const [timeFormat, setTimeFormat] = useState('12');
  const [dateError, setDateError] = useState('');
  const [directBookingData, setDirectBookingData] = useState({
    guestName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkInTime: '14:00',
    checkOut: '',
    checkOutTime: '11:00',
    guests: 1,
    roomId: '',
    paymentMode: 'cash',
    specialRequests: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const receptionData = localStorage.getItem('receptionAuth');
    if (!receptionData) {
      navigate('/reception/login');
      return;
    }
    
    const receptionInfo = JSON.parse(receptionData);
    setReception(receptionInfo);
    
    // Get hotel data for this reception
    const hotels = getHotelsFromDB();
    console.log('Reception hotelId:', receptionInfo.hotelId, typeof receptionInfo.hotelId);
    console.log('Available hotels:', hotels.map(h => ({id: h.id, name: h.name})));
    
    const hotelData = hotels.find(h => h.id === parseInt(receptionInfo.hotelId));
    console.log('Found hotel:', hotelData);
    
    // If hotel not found, use first hotel as fallback
    const finalHotel = hotelData || hotels[0];
    setHotel(finalHotel);
    
    // Get bookings for this hotel only
    const allBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    const hotelBookings = allBookings.filter(booking => 
      parseInt(booking.hotelId) === receptionInfo.hotelId
    );
    setBookings(hotelBookings);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('receptionAuth');
    navigate('/');
  };

  const calculateTotal = () => {
    if (!hotel || !directBookingData.roomId || !directBookingData.checkIn || !directBookingData.checkOut) return 0;
    
    const room = hotel.rooms.find(r => r.id === parseInt(directBookingData.roomId));
    if (!room) return 0;
    
    const checkIn = new Date(directBookingData.checkIn);
    const checkOut = new Date(directBookingData.checkOut);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights * room.price : 0;
  };

  const validateDateRange = (checkIn, checkOut, roomId) => {
    if (!checkIn || !checkOut || !roomId) return true;
    
    // Combine date and time for proper comparison
    const checkInDateTime = new Date(`${checkIn}T${directBookingData.checkInTime}`);
    const checkOutDateTime = new Date(`${checkOut}T${directBookingData.checkOutTime}`);
    
    if (checkOutDateTime <= checkInDateTime) {
      setDateError('Check-out date and time must be after check-in date and time');
      return false;
    }
    
    // Validate minimum 12-hour check-in time
    if (!validateMinimumCheckInTime(checkIn, directBookingData.checkInTime)) {
      const now = new Date();
      const minimumDateTime = new Date(now.getTime() + (12 * 60 * 60 * 1000));
      const minTimeStr = formatTime12Hour(minimumDateTime.toTimeString().slice(0, 5));
      const minDateStr = minimumDateTime.toLocaleDateString();
      setDateError(`Check-in must be at least 12 hours from now. Earliest available: ${minDateStr} at ${minTimeStr}`);
      return false;
    }
    
    if (!isDateRangeAvailable(parseInt(roomId), hotel.id, checkIn, checkOut, directBookingData.checkInTime, directBookingData.checkOutTime)) {
      setDateError('Selected time slot is not available. Room is already booked for this time period.');
      return false;
    }
    
    setDateError('');
    return true;
  };

  const handleDateChange = (field, value) => {
    const newData = { ...directBookingData, [field]: value };
    setDirectBookingData(newData);
    
    if (field === 'checkIn' || field === 'checkOut' || field === 'roomId' || field === 'checkInTime' || field === 'checkOutTime') {
      validateDateRange(
        field === 'checkIn' ? value : newData.checkIn,
        field === 'checkOut' ? value : newData.checkOut,
        field === 'roomId' ? value : newData.roomId
      );
    }
  };

  const getTimeSlots = () => {
    return [
      { value: '06:00', label: '6:00 AM - Early Morning' },
      { value: '08:00', label: '8:00 AM - Morning' },
      { value: '10:00', label: '10:00 AM - Late Morning' },
      { value: '12:00', label: '12:00 PM - Noon' },
      { value: '14:00', label: '2:00 PM - Standard Check-in' },
      { value: '16:00', label: '4:00 PM - Afternoon' },
      { value: '18:00', label: '6:00 PM - Evening' },
      { value: '20:00', label: '8:00 PM - Late Evening' },
      { value: '22:00', label: '10:00 PM - Night' }
    ];
  };

  const getCheckOutTimeSlots = () => {
    return [
      { value: '08:00', label: '8:00 AM - Early Checkout' },
      { value: '10:00', label: '10:00 AM - Express Checkout' },
      { value: '11:00', label: '11:00 AM - Standard Checkout' },
      { value: '12:00', label: '12:00 PM - Noon' },
      { value: '14:00', label: '2:00 PM - Afternoon' },
      { value: '16:00', label: '4:00 PM - Late Checkout' },
      { value: '18:00', label: '6:00 PM - Evening' },
      { value: '20:00', label: '8:00 PM - Extended Stay' },
      { value: '22:00', label: '10:00 PM - Late Night' },
      { value: '23:59', label: '11:59 PM - End of Day' }
    ];
  };

  const getAvailableRooms = () => {
    if (!hotel || !directBookingData.checkIn || !directBookingData.checkOut) {
      return hotel?.rooms.filter(room => room.available) || [];
    }
    
    return hotel.rooms.filter(room => 
      room.available && 
      isDateRangeAvailable(room.id, hotel.id, directBookingData.checkIn, directBookingData.checkOut, directBookingData.checkInTime, directBookingData.checkOutTime)
    );
  };

  const handleDirectBooking = (e) => {
    e.preventDefault();
    
    if (!directBookingData.guestName || !directBookingData.checkIn || !directBookingData.checkOut || !directBookingData.roomId) {
      alert('Please fill all required fields');
      return;
    }

    if (!validateDateRange(directBookingData.checkIn, directBookingData.checkOut, directBookingData.roomId)) {
      return;
    }

    const room = hotel.rooms.find(r => r.id === parseInt(directBookingData.roomId));
    const bookingData = {
      ...directBookingData,
      hotelId: hotel.id,
      hotelName: hotel.name,
      roomType: room.type,
      totalAmount: calculateTotal(),
      bookingId: `REC${Date.now()}`,
      status: 'Confirmed',
      bookingDate: new Date().toISOString(),
      bookingSource: 'Reception'
    };
    
    // Add to bookings
    const existingBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    existingBookings.push(bookingData);
    localStorage.setItem('userBookings', JSON.stringify(existingBookings));
    
    // Update local bookings state
    setBookings([...bookings, bookingData]);
    
    // Reset form
    setDirectBookingData({
      guestName: '',
      email: '',
      phone: '',
      checkIn: '',
      checkInTime: '14:00',
      checkOut: '',
      checkOutTime: '11:00',
      guests: 1,
      roomId: '',
      paymentMode: 'cash',
      specialRequests: ''
    });
    setDateError('');
    setShowDirectBooking(false);
    
    alert(`Booking confirmed! Booking ID: ${bookingData.bookingId}`);
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map(booking =>
      booking.bookingId === bookingId
        ? { ...booking, status: newStatus }
        : booking
    );
    setBookings(updatedBookings);
    
    // Update in localStorage
    const allBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    const updatedAllBookings = allBookings.map(booking =>
      booking.bookingId === bookingId
        ? { ...booking, status: newStatus }
        : booking
    );
    localStorage.setItem('userBookings', JSON.stringify(updatedAllBookings));
  };

  if (!reception) return <div className="loading">Loading...</div>;

  const totalAmount = calculateTotal();
  const nights = directBookingData.checkIn && directBookingData.checkOut ? 
    Math.ceil((new Date(directBookingData.checkOut) - new Date(directBookingData.checkIn)) / (1000 * 60 * 60 * 24)) : 0;

  return (
    <div className="reception-dashboard">
      <div className="user-header">
        <div className="user-info">
          <h1>{hotel?.name || 'Hotel'} - Reception</h1>
          <p>📍 {hotel?.location || 'Location not available'} • {reception.username}</p>
        </div>
        <div className="header-actions">
          <button 
            className="bookings-btn"
            onClick={() => setShowDirectBooking(true)}
          >
            New Booking
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <div className="tab-buttons">
          <button 
            className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            Bookings ({bookings.length})
          </button>
          <button 
            className={`tab-btn ${activeTab === 'rooms' ? 'active' : ''}`}
            onClick={() => setActiveTab('rooms')}
          >
            Rooms ({hotel?.rooms?.length || 0})
          </button>
        </div>
      </div>

      {activeTab === 'bookings' && (
        <div className="bookings-section">
          <h2>Hotel Bookings</h2>
          {bookings.length === 0 ? (
            <div className="no-bookings">
              <p>No bookings found for this hotel</p>
            </div>
          ) : (
            <div className="bookings-grid">
              {bookings.map(booking => (
                <div key={booking.bookingId} className="reception-booking-card">
                  <div className="booking-header">
                    <h4>#{booking.bookingId}</h4>
                    <span className={`booking-status ${booking.status?.toLowerCase() || 'confirmed'}`}>
                      {booking.status || 'Confirmed'}
                    </span>
                  </div>
                  <div className="booking-details">
                    <p><strong>Guest:</strong> {booking.guestName}</p>
                    <p><strong>Email:</strong> {booking.email}</p>
                    <p><strong>Phone:</strong> {booking.phone}</p>
                    <p><strong>Room:</strong> {booking.roomType}</p>
                    <p><strong>Check-in:</strong> {new Date(booking.checkIn).toLocaleDateString()}</p>
                    <p><strong>Check-out:</strong> {new Date(booking.checkOut).toLocaleDateString()}</p>
                    <p><strong>Guests:</strong> {booking.guests}</p>
                    <p><strong>Amount:</strong> ₹{booking.totalAmount?.toLocaleString()}</p>
                    {booking.paymentMode && <p><strong>Payment:</strong> {booking.paymentMode}</p>}
                    {booking.bookingSource && <p><strong>Source:</strong> {booking.bookingSource}</p>}
                  </div>
                  <div className="booking-actions">
                    {booking.status !== 'Checked-in' && booking.status !== 'Checked-out' && (
                      <button 
                        className="checkin-btn"
                        onClick={() => updateBookingStatus(booking.bookingId, 'Checked-in')}
                      >
                        Check In
                      </button>
                    )}
                    {booking.status === 'Checked-in' && (
                      <button 
                        className="checkout-btn"
                        onClick={() => updateBookingStatus(booking.bookingId, 'Checked-out')}
                      >
                        Check Out
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'rooms' && (
        <div className="rooms-section">
          <h2>Room Status</h2>
          <div className="rooms-grid">
            {hotel.rooms.map(room => (
              <div key={room.id} className="room-status-card">
                <h4>{room.type}</h4>
                <p>Room ID: {room.id}</p>
                <p>Price: ₹{room.price.toLocaleString()}/night</p>
                <div className={`room-availability ${room.available ? 'available' : 'occupied'}`}>
                  {room.available ? 'Available' : 'Occupied'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showDirectBooking && (
        <div className="modal-overlay">
          <div className="modal direct-booking-modal">
            <div className="modal-header">
              <h3>Direct Hotel Booking</h3>
            </div>
            
            <form onSubmit={handleDirectBooking}>
              <div className="form-row">
                <div className="form-group">
                  <label>Guest Name *</label>
                  <input
                    type="text"
                    value={directBookingData.guestName}
                    onChange={(e) => setDirectBookingData({...directBookingData, guestName: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={directBookingData.email}
                    onChange={(e) => setDirectBookingData({...directBookingData, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={directBookingData.phone}
                    onChange={(e) => setDirectBookingData({...directBookingData, phone: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Guests</label>
                  <select
                    value={directBookingData.guests}
                    onChange={(e) => setDirectBookingData({...directBookingData, guests: e.target.value})}
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Check-in Date *</label>
                  <input
                    type="date"
                    value={directBookingData.checkIn}
                    onChange={(e) => handleDateChange('checkIn', e.target.value)}
                    min={getMinimumCheckInDate()}
                    required
                  />
                  <label>Check-in Time</label>
                  <select
                    value={directBookingData.checkInTime}
                    onChange={(e) => handleDateChange('checkInTime', e.target.value)}
                    className="time-select"
                  >
                    {getTimeSlots().map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Check-out Date *</label>
                  <input
                    type="date"
                    value={directBookingData.checkOut}
                    onChange={(e) => handleDateChange('checkOut', e.target.value)}
                    min={directBookingData.checkIn || new Date().toISOString().split('T')[0]}
                    required
                  />
                  <label>Check-out Time</label>
                  <select
                    value={directBookingData.checkOutTime}
                    onChange={(e) => handleDateChange('checkOutTime', e.target.value)}
                    className="time-select"
                  >
                    {getCheckOutTimeSlots().map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Available Rooms *</label>
                  <select
                    value={directBookingData.roomId}
                    onChange={(e) => handleDateChange('roomId', e.target.value)}
                    required
                  >
                    <option value="">Select Room</option>
                    {getAvailableRooms().map(room => (
                      <option key={room.id} value={room.id}>
                        {room.type} - ₹{room.price.toLocaleString()}/night
                      </option>
                    ))}
                  </select>
                  {directBookingData.checkIn && directBookingData.checkOut && getAvailableRooms().length === 0 && (
                    <p className="no-rooms-available">No rooms available for selected dates</p>
                  )}
                </div>
                <div className="form-group">
                  <label>Payment Mode *</label>
                  <select
                    value={directBookingData.paymentMode}
                    onChange={(e) => setDirectBookingData({...directBookingData, paymentMode: e.target.value})}
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="upi">UPI</option>
                    <option value="bank_transfer">Bank Transfer</option>
                  </select>
                </div>
              </div>

              {dateError && (
                <div className="date-error">
                  {dateError}
                </div>
              )}

              <div className="form-group">
                <label>Special Requests</label>
                <textarea
                  value={directBookingData.specialRequests}
                  onChange={(e) => setDirectBookingData({...directBookingData, specialRequests: e.target.value})}
                  rows="2"
                />
              </div>

              {totalAmount > 0 && (
                <div className="booking-summary">
                  <p><strong>Duration:</strong> {nights} night{nights > 1 ? 's' : ''}</p>
                  <p><strong>Total Amount:</strong> ₹{totalAmount.toLocaleString()}</p>
                </div>
              )}

              <div className="modal-actions">
                <button 
                  type="submit" 
                  className="confirm-booking-btn" 
                  disabled={totalAmount === 0 || !!dateError || getAvailableRooms().length === 0}
                >
                  Confirm Booking - ₹{totalAmount.toLocaleString()}
                </button>
                <button type="button" onClick={() => setShowDirectBooking(false)} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceptionDashboard;

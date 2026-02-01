import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHotelsFromDB } from '../data/hotelDatabase';
import { isDateRangeAvailable, getAvailableDates, formatTime12Hour, getMinimumCheckInDate, validateMinimumCheckInTime, getMinimumCheckInTime } from '../utils/bookingUtils';

const BookingForm = () => {
  const { hotelId, roomId } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [room, setRoom] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);
  const [timeFormat, setTimeFormat] = useState('12'); // '12' or '24'
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkInTime: '14:00',
    checkOut: '',
    checkOutTime: '11:00',
    guests: 1,
    specialRequests: ''
  });
  const [dateError, setDateError] = useState('');

  const sampleHotels = [
    {
      id: 1,
      name: "Grand Palace Hotel",
      location: "Mumbai, India",
      rooms: [
        { id: 101, type: "Deluxe Room", price: 8500 },
        { id: 102, type: "Executive Suite", price: 15000 },
        { id: 103, type: "Presidential Suite", price: 25000 }
      ]
    },
    {
      id: 2,
      name: "Seaside Resort",
      location: "Goa, India",
      rooms: [
        { id: 201, type: "Ocean View Room", price: 12000 },
        { id: 202, type: "Beach Villa", price: 20000 },
        { id: 203, type: "Luxury Suite", price: 18000 }
      ]
    },
    {
      id: 3,
      name: "Mountain Retreat",
      location: "Manali, India",
      rooms: [
        { id: 301, type: "Standard Room", price: 6000 },
        { id: 302, type: "Mountain View Suite", price: 10000 },
        { id: 303, type: "Luxury Cabin", price: 14000 }
      ]
    },
    {
      id: 4,
      name: "Heritage Palace",
      location: "Jaipur, India",
      rooms: [
        { id: 401, type: "Royal Room", price: 11000 },
        { id: 402, type: "Maharaja Suite", price: 22000 },
        { id: 403, type: "Palace Suite", price: 35000 }
      ]
    },
    {
      id: 5,
      name: "Tech Hub Hotel",
      location: "Bangalore, India",
      rooms: [
        { id: 501, type: "Business Room", price: 7500 },
        { id: 502, type: "Executive Suite", price: 13000 },
        { id: 503, type: "Tech Suite", price: 16000 }
      ]
    }
  ];

  useEffect(() => {
    const selectedHotel = sampleHotels.find(h => h.id === parseInt(hotelId));
    const selectedRoom = selectedHotel?.rooms.find(r => r.id === parseInt(roomId));
    setHotel(selectedHotel);
    setRoom(selectedRoom);

    if (selectedRoom && selectedHotel) {
      const dates = getAvailableDates(parseInt(roomId), parseInt(hotelId));
      setAvailableDates(dates);
    }
  }, [hotelId, roomId]);

  const validateDateRange = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return true;
    
    // Combine date and time for proper comparison
    const checkInDateTime = new Date(`${checkIn}T${formData.checkInTime}`);
    const checkOutDateTime = new Date(`${checkOut}T${formData.checkOutTime}`);
    
    if (checkOutDateTime <= checkInDateTime) {
      setDateError('Check-out date and time must be after check-in date and time');
      return false;
    }
    
    // Validate minimum 12-hour check-in time
    if (!validateMinimumCheckInTime(checkIn, formData.checkInTime)) {
      const now = new Date();
      const minimumDateTime = new Date(now.getTime() + (12 * 60 * 60 * 1000));
      const minTimeStr = formatTime12Hour(minimumDateTime.toTimeString().slice(0, 5));
      const minDateStr = minimumDateTime.toLocaleDateString();
      setDateError(`Check-in must be at least 12 hours from now. Earliest available: ${minDateStr} at ${minTimeStr}`);
      return false;
    }
    
    if (!isDateRangeAvailable(parseInt(roomId), parseInt(hotelId), checkIn, checkOut, formData.checkInTime, formData.checkOutTime)) {
      setDateError('Selected time slot is not available. Room is already booked for this time period.');
      return false;
    }
    
    setDateError('');
    return true;
  };

  const handleDateChange = (field, value) => {
    const newFormData = { ...formData, [field]: value };
    setFormData(newFormData);
    
    if (field === 'checkIn' || field === 'checkOut' || field === 'checkInTime' || field === 'checkOutTime') {
      validateDateRange(
        field === 'checkIn' ? value : formData.checkIn,
        field === 'checkOut' ? value : formData.checkOut
      );
    }
  };

  const calculateTotal = () => {
    if (!room || !formData.checkIn || !formData.checkOut) return 0;
    
    const checkInDateTime = new Date(`${formData.checkIn}T${formData.checkInTime}`);
    const checkOutDateTime = new Date(`${formData.checkOut}T${formData.checkOutTime}`);
    const hours = Math.ceil((checkOutDateTime - checkInDateTime) / (1000 * 60 * 60));
    
    // If same day booking, calculate hourly rate (room price / 24 hours)
    if (formData.checkIn === formData.checkOut) {
      const hourlyRate = Math.ceil(room.price / 24);
      return hours * hourlyRate;
    }
    
    // Multi-day booking
    const nights = Math.ceil((checkOutDateTime - checkInDateTime) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights * room.price : room.price;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateDateRange(formData.checkIn, formData.checkOut)) {
      return;
    }

    const bookingData = {
      ...formData,
      hotelId,
      roomId,
      hotelName: hotel.name,
      roomType: room.type,
      totalAmount: calculateTotal(),
      bookingId: `BK${Date.now()}`,
      status: 'Confirmed',
      bookingDate: new Date().toISOString()
    };
    
    // Store booking in localStorage for demo
    localStorage.setItem('currentBooking', JSON.stringify(bookingData));
    
    // Also add to user's booking history
    const existingBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    existingBookings.push(bookingData);
    localStorage.setItem('userBookings', JSON.stringify(existingBookings));
    
    navigate(`/user/confirmation/${bookingData.bookingId}`);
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

  const isDateAvailable = (dateStr) => {
    return availableDates.includes(dateStr);
  };

  if (!hotel || !room) {
    return <div className="loading">Loading booking details...</div>;
  }

  const totalAmount = calculateTotal();
  const nights = formData.checkIn && formData.checkOut ? 
    Math.ceil((new Date(formData.checkOut) - new Date(formData.checkIn)) / (1000 * 60 * 60 * 24)) : 0;

  return (
    <div className="booking-container">
      <div className="booking-summary">
        <h2>Booking Summary</h2>
        <div className="hotel-summary">
          <h3>{hotel.name}</h3>
          <p>📍 {hotel.location}</p>
          <div className="room-summary">
            <h4>{room.type}</h4>
            <p>₹{room.price.toLocaleString()}/night</p>
          </div>
        </div>
        
        {totalAmount > 0 && (
          <div className="price-breakdown">
            <div className="price-row">
              <span>₹{room.price.toLocaleString()} × {nights} nights</span>
              <span>₹{totalAmount.toLocaleString()}</span>
            </div>
            <div className="price-row total">
              <span><strong>Total Amount</strong></span>
              <span><strong>₹{totalAmount.toLocaleString()}</strong></span>
            </div>
          </div>
        )}

        <div className="availability-info">
          <h4>Booking Requirements</h4>
          <p className="availability-note">
            • Check-in must be at least 12 hours from now<br/>
            • Only available dates are shown<br/>
            • Room is already booked for other dates
          </p>
        </div>
      </div>

      <div className="booking-form">
        <div className="form-header">
          <h2>Guest Details</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={formData.guestName}
              onChange={(e) => setFormData({...formData, guestName: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Check-in Date *</label>
              <input
                type="date"
                value={formData.checkIn}
                onChange={(e) => handleDateChange('checkIn', e.target.value)}
                min={getMinimumCheckInDate()}
                required
                className={!isDateAvailable(formData.checkIn) && formData.checkIn ? 'invalid-date' : ''}
              />
              <div className="form-group">
                <label>Check-in Time</label>
                <select
                  value={formData.checkInTime}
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
            </div>

            <div className="form-group">
              <label>Check-out Date *</label>
              <input
                type="date"
                value={formData.checkOut}
                onChange={(e) => handleDateChange('checkOut', e.target.value)}
                min={formData.checkIn || new Date().toISOString().split('T')[0]}
                required
                className={!isDateAvailable(formData.checkOut) && formData.checkOut ? 'invalid-date' : ''}
              />
              <div className="form-group">
                <label>Check-out Time</label>
                <select
                  value={formData.checkOutTime}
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
          </div>

          {dateError && (
            <div className="date-error">
              {dateError}
            </div>
          )}

          <div className="debug-info" style={{fontSize: '12px', color: '#666', marginBottom: '10px'}}>
            Debug: Button disabled = {(!formData.guestName || !formData.email || !formData.phone || !formData.checkIn || !formData.checkOut || !!dateError).toString()}
            {dateError && ` | Error: ${dateError}`}
          </div>

          <div className="form-group">
            <label>Number of Guests</label>
            <select
              value={formData.guests}
              onChange={(e) => setFormData({...formData, guests: e.target.value})}
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
            </select>
          </div>

          <div className="form-group">
            <label>Special Requests</label>
            <textarea
              value={formData.specialRequests}
              onChange={(e) => setFormData({...formData, specialRequests: e.target.value})}
              placeholder="Any special requests or preferences..."
              rows="3"
            />
          </div>

          <button 
            type="submit" 
            className="book-button" 
            disabled={!formData.guestName || !formData.email || !formData.phone || !formData.checkIn || !formData.checkOut || !!dateError}
            title={dateError || (!formData.guestName || !formData.email || !formData.phone || !formData.checkIn || !formData.checkOut ? 'Please fill all required fields' : 'Ready to book')}
          >
            Confirm Booking - ₹{totalAmount.toLocaleString()}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;

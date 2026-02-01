import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHotelsFromDB, getUniqueLocations } from '../data/hotelDatabase';

const HomePage = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const hotelData = getHotelsFromDB();
    setHotels(hotelData);
    setLocations(getUniqueLocations());
    
    // Check if user is logged in
    const userData = localStorage.getItem('userAuth');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Filter hotels by location
  const filteredHotels = selectedLocation 
    ? hotels.filter(hotel => hotel.location.toLowerCase().includes(selectedLocation.toLowerCase()))
    : hotels;

  const handleHotelClick = (hotel) => {
    // Check if user is logged in before allowing hotel selection
    if (!user) {
      navigate('/user/auth');
      return;
    }
    
    // Store selected hotel for booking page
    localStorage.setItem('selectedHotel', JSON.stringify({
      hotelId: hotel.id,
      hotelName: hotel.name
    }));
    navigate('/user/hotels');
  };

  const handleLogout = () => {
    localStorage.removeItem('userAuth');
    setUser(null);
  };

  return (
    <div className="homepage">
      {user ? (
        <div className="user-header">
          <div className="user-info">
            <h1>Welcome, {user.name}!</h1>
            <p>Find your perfect stay</p>
          </div>
          <div className="header-actions">
            <button onClick={() => navigate('/user/bookings')} className="bookings-btn">
              My Bookings
            </button>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      ) : (
        <div className="user-header">
          <div className="user-info">
            <h1>Premium Hotels</h1>
            <p>Discover exceptional hospitality</p>
          </div>
          <div className="header-actions">
            <button 
              className="login-btn"
              onClick={() => navigate('/user/auth')}
            >
              Login / Sign Up
            </button>
          </div>
        </div>
      )}

      <div className="hero-section">
        <div className="hero-content">
          <h1>Discover Luxury Hotels Across India</h1>
          <p>From royal palaces to beachfront resorts - find your perfect escape</p>
        </div>
      </div>

      <div className="hotels-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Hotels</h2>
            <div className="location-filter">
              <label>Filter by Location:</label>
              <select 
                value={selectedLocation} 
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="location-select"
              >
                <option value="">All Locations ({hotels.length} hotels)</option>
                {locations.map(location => (
                  <option key={location} value={location}>
                    {location} ({hotels.filter(h => h.location.includes(location)).length} hotels)
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="hotels-grid">
            {filteredHotels.map(hotel => (
              <div key={hotel.id} className="hotel-card" onClick={() => handleHotelClick(hotel)}>
                <div className="hotel-image">
                  <img src={hotel.image} alt={hotel.name} />
                  <div className="rating">★ {hotel.rating}</div>
                </div>
                <div className="hotel-info">
                  <h3>{hotel.name}</h3>
                  <p className="location">📍 {hotel.location}</p>
                  <p className="description">{hotel.description}</p>
                  
                  <div className="amenities">
                    {hotel.amenities.slice(0, 3).map((amenity, index) => (
                      <span key={index} className="amenity-tag">{amenity}</span>
                    ))}
                    {hotel.amenities.length > 3 && (
                      <span className="more-amenities">+{hotel.amenities.length - 3} more</span>
                    )}
                  </div>

                  <div className="price-info">
                    <span className="from-price">From ₹{Math.min(...hotel.rooms.map(r => r.price)).toLocaleString()}/night</span>
                    <span className="room-count">{hotel.rooms.length} room types</span>
                  </div>

                  <button className="book-hotel-btn">
                    View Rooms & Book
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredHotels.length === 0 && (
            <div className="no-hotels">
              <h3>No hotels found</h3>
              <p>Try selecting a different location or clear the filter to see all hotels.</p>
            </div>
          )}
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2>Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🏨</div>
              <h3>Premium Properties</h3>
              <p>Carefully curated hotels with exceptional service standards</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💳</div>
              <h3>Secure Booking</h3>
              <p>Safe and secure payment processing with instant confirmation</p>
            </div>
            <div className="feature">
              <div className="feature-icon">📱</div>
              <h3>Easy Management</h3>
              <p>Simple booking management and 24/7 customer support</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⭐</div>
              <h3>Best Rates</h3>
              <p>Competitive pricing with exclusive deals and offers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHotelsFromDB } from '../data/hotelDatabase';

const UserHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [user, setUser] = useState(null);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedHotelGallery, setSelectedHotelGallery] = useState(null);
  const [filters, setFilters] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    priceRange: 'all'
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem('userAuth');
    if (!userData) {
      navigate('/user/auth');
      return;
    }
    setUser(JSON.parse(userData));
    
    // Get hotels from centralized database
    const hotelData = getHotelsFromDB();
    setHotels(hotelData);

    // Check if coming from homepage hotel selection
    const selectedHotel = localStorage.getItem('selectedHotel');
    if (selectedHotel) {
      const selectedHotelData = JSON.parse(selectedHotel);
      // Find the specific hotel in the loaded hotels
      const hotel = hotelData.find(h => h.id === selectedHotelData.hotelId);
      if (hotel && hotel.gallery && hotel.gallery.length > 0) {
        // Auto-open gallery if hotel has photos
        setTimeout(() => {
          setSelectedHotelGallery(hotel);
          setShowGallery(true);
        }, 100);
      }
      localStorage.removeItem('selectedHotel'); // Clear after use
    }

    // Check if coming from homepage hotel group selection
    const selectedGroup = localStorage.getItem('selectedHotelGroup');
    if (selectedGroup) {
      const groupData = JSON.parse(selectedGroup);
      setFilters({...filters, location: groupData.location || groupData.groupName});
      localStorage.removeItem('selectedHotelGroup'); // Clear after use
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userAuth');
    navigate('/');
  };

  const filteredHotels = hotels.filter(hotel => {
    const locationMatch = filters.location === '' || 
      hotel.location.toLowerCase().includes(filters.location.toLowerCase()) ||
      hotel.group.toLowerCase().includes(filters.location.toLowerCase()) ||
      hotel.name.toLowerCase().includes(filters.location.toLowerCase());
    
    const priceMatch = filters.priceRange === 'all' || 
      (filters.priceRange === 'budget' && hotel.rooms.some(room => room.price < 10000)) ||
      (filters.priceRange === 'mid' && hotel.rooms.some(room => room.price >= 10000 && room.price < 20000)) ||
      (filters.priceRange === 'luxury' && hotel.rooms.some(room => room.price >= 20000));

    return locationMatch && priceMatch;
  });

  const handleBookRoom = (hotelId, roomId) => {
    navigate(`/user/book/${hotelId}/${roomId}`);
  };

  const openGallery = (hotel) => {
    setSelectedHotelGallery(hotel);
    setShowGallery(true);
  };

  const closeGallery = () => {
    setShowGallery(false);
    setSelectedHotelGallery(null);
  };

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <div className="user-hotels">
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

      <div className="search-section">
        <div className="search-filters">
          <input
            type="text"
            placeholder="Search by location..."
            value={filters.location}
            onChange={(e) => setFilters({...filters, location: e.target.value})}
            className="location-input"
          />
          <input
            type="date"
            value={filters.checkIn}
            onChange={(e) => setFilters({...filters, checkIn: e.target.value})}
            className="date-input"
          />
          <input
            type="date"
            value={filters.checkOut}
            onChange={(e) => setFilters({...filters, checkOut: e.target.value})}
            className="date-input"
          />
          <select
            value={filters.guests}
            onChange={(e) => setFilters({...filters, guests: e.target.value})}
            className="guests-select"
          >
            <option value={1}>1 Guest</option>
            <option value={2}>2 Guests</option>
            <option value={3}>3 Guests</option>
            <option value={4}>4+ Guests</option>
          </select>
          <select
            value={filters.priceRange}
            onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
            className="price-select"
          >
            <option value="all">All Prices</option>
            <option value="budget">Budget (Under ₹10k)</option>
            <option value="mid">Mid-range (₹10k-20k)</option>
            <option value="luxury">Luxury (₹20k+)</option>
          </select>
        </div>
      </div>

      <div className="hotels-grid">
        {filteredHotels.map(hotel => (
          <div key={hotel.id} className="hotel-card">
            <div className="hotel-image">
              <img src={hotel.image} alt={hotel.name} />
              <div className="rating">★ {hotel.rating}</div>
              {hotel.gallery && hotel.gallery.length > 0 && (
                <button className="gallery-btn" onClick={() => openGallery(hotel)}>
                  📷 {hotel.gallery.length} Photos
                </button>
              )}
            </div>
            
            <div className="hotel-info">
              <h3>{hotel.name}</h3>
              <p className="location">📍 {hotel.location}</p>
              <p className="description">{hotel.description}</p>
              
              <div className="amenities">
                {hotel.amenities.slice(0, 3).map((amenity, index) => (
                  <span key={index} className="amenity-tag">{amenity}</span>
                ))}
                {hotel.amenities.length > 3 && 
                  <span className="more-amenities">+{hotel.amenities.length - 3} more</span>
                }
              </div>

              <div className="rooms-section">
                <h4>Available Rooms</h4>
                {hotel.rooms.map(room => (
                  <div key={room.id} className={`room-option ${!room.available ? 'unavailable' : ''}`}>
                    <div className="room-details">
                      <span className="room-type">{room.type}</span>
                      <span className="room-price">₹{room.price.toLocaleString()}/night</span>
                    </div>
                    {room.available ? (
                      <button 
                        className="book-btn"
                        onClick={() => handleBookRoom(hotel.id, room.id)}
                      >
                        Book Now
                      </button>
                    ) : (
                      <span className="unavailable-text">Not Available</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredHotels.length === 0 && (
        <div className="no-results">
          <h3>No hotels found</h3>
          <p>Try adjusting your search filters</p>
        </div>
      )}

      {/* Photo Gallery Modal */}
      {showGallery && selectedHotelGallery && (
        <div className="gallery-modal-overlay" onClick={closeGallery}>
          <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-header">
              <h2>{selectedHotelGallery.name} - Photo Gallery</h2>
              <button className="close-gallery" onClick={closeGallery}>×</button>
            </div>
            <div className="gallery-grid">
              {selectedHotelGallery.gallery?.map((image, index) => (
                <div key={index} className="gallery-item">
                  <img src={image} alt={`${selectedHotelGallery.name} ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserHotels;

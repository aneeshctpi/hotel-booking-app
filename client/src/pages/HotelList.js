import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HotelList = () => {
  const [hotels, setHotels] = useState([]);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  // Sample hotel data
  const sampleHotels = [
    {
      id: 1,
      name: "Grand Palace Hotel",
      location: "Mumbai, India",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
      amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym"],
      description: "Luxury hotel in the heart of Mumbai with stunning city views",
      rooms: [
        { id: 101, type: "Deluxe Room", price: 8500, available: true },
        { id: 102, type: "Executive Suite", price: 15000, available: true },
        { id: 103, type: "Presidential Suite", price: 25000, available: false }
      ]
    },
    {
      id: 2,
      name: "Seaside Resort",
      location: "Goa, India",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400",
      amenities: ["Beach Access", "WiFi", "Pool", "Restaurant", "Bar"],
      description: "Beachfront resort with pristine beaches and tropical vibes",
      rooms: [
        { id: 201, type: "Ocean View Room", price: 12000, available: true },
        { id: 202, type: "Beach Villa", price: 20000, available: true },
        { id: 203, type: "Luxury Suite", price: 18000, available: true }
      ]
    },
    {
      id: 3,
      name: "Mountain Retreat",
      location: "Manali, India",
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400",
      amenities: ["Mountain View", "WiFi", "Restaurant", "Fireplace", "Spa"],
      description: "Cozy mountain retreat with breathtaking Himalayan views",
      rooms: [
        { id: 301, type: "Standard Room", price: 6000, available: true },
        { id: 302, type: "Mountain View Suite", price: 10000, available: true },
        { id: 303, type: "Luxury Cabin", price: 14000, available: false }
      ]
    },
    {
      id: 4,
      name: "Heritage Palace",
      location: "Jaipur, India",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400",
      amenities: ["Heritage Architecture", "WiFi", "Pool", "Restaurant", "Cultural Shows"],
      description: "Royal heritage hotel showcasing Rajasthani culture and architecture",
      rooms: [
        { id: 401, type: "Royal Room", price: 11000, available: true },
        { id: 402, type: "Maharaja Suite", price: 22000, available: true },
        { id: 403, type: "Palace Suite", price: 35000, available: true }
      ]
    },
    {
      id: 5,
      name: "Tech Hub Hotel",
      location: "Bangalore, India",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400",
      amenities: ["High-Speed WiFi", "Business Center", "Gym", "Restaurant", "Conference Rooms"],
      description: "Modern business hotel in the Silicon Valley of India",
      rooms: [
        { id: 501, type: "Business Room", price: 7500, available: true },
        { id: 502, type: "Executive Suite", price: 13000, available: true },
        { id: 503, type: "Tech Suite", price: 16000, available: true }
      ]
    }
  ];

  useEffect(() => {
    setHotels(sampleHotels);
  }, []);

  const filteredHotels = hotels.filter(hotel => 
    location === '' || hotel.location.toLowerCase().includes(location.toLowerCase())
  );

  const handleBookRoom = (hotelId, roomId) => {
    navigate(`/book/${hotelId}/${roomId}`);
  };

  return (
    <div className="hotel-list">
      <div className="search-section">
        <h2>Find Your Perfect Stay</h2>
        <div className="search-filters">
          <input
            type="text"
            placeholder="Where do you want to stay?"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="location-input"
          />
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="date-input"
          />
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="date-input"
          />
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="guests-select"
          >
            <option value={1}>1 Guest</option>
            <option value={2}>2 Guests</option>
            <option value={3}>3 Guests</option>
            <option value={4}>4+ Guests</option>
          </select>
        </div>
      </div>

      <div className="hotels-grid">
        {filteredHotels.map(hotel => (
          <div key={hotel.id} className="hotel-card">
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
                {hotel.amenities.length > 3 && <span className="more-amenities">+{hotel.amenities.length - 3} more</span>}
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
    </div>
  );
};

export default HotelList;
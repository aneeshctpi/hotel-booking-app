import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHotelsFromDB, initializeHotelDatabase } from '../data/hotelDatabase';

const PMSDashboard = () => {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditRoom, setShowEditRoom] = useState(null);
  const [newHotel, setNewHotel] = useState({
    name: '', location: '', rating: 4.0, image: '', amenities: [], description: '', rooms: []
  });
  const [newRoom, setNewRoom] = useState({
    type: '', price: '', capacity: 2, available: true
  });
  const [analytics, setAnalytics] = useState({});
  const [receptionUsers, setReceptionUsers] = useState([]);
  const [showReceptionForm, setShowReceptionForm] = useState(false);
  const [newReceptionUser, setNewReceptionUser] = useState({
    username: '',
    password: '',
    hotelId: '',
    fullName: '',
    email: '',
    phone: ''
  });
  const navigate = useNavigate();

  const initialHotels = [
    // Luxury Palace Hotels Group
    {
      id: 1, name: "Grand Palace Hotel", location: "Mumbai, India", rating: 4.8, group: "Luxury Palace Hotels",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
      amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Room Service", "Parking"],
      description: "Luxury hotel in the heart of Mumbai with stunning city views",
      rooms: [
        { id: 101, type: "Deluxe Room", price: 8500, available: true, capacity: 2, status: 'clean' },
        { id: 102, type: "Executive Suite", price: 15000, available: true, capacity: 4, status: 'clean' },
        { id: 103, type: "Presidential Suite", price: 25000, available: false, capacity: 6, status: 'occupied' }
      ]
    },
    {
      id: 4, name: "Heritage Palace", location: "Jaipur, India", rating: 4.9, group: "Luxury Palace Hotels",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400",
      amenities: ["Heritage Architecture", "WiFi", "Pool", "Restaurant", "Cultural Shows"],
      description: "Royal heritage hotel showcasing Rajasthani culture and architecture",
      rooms: [
        { id: 401, type: "Royal Room", price: 11000, available: true, capacity: 2, status: 'clean' },
        { id: 402, type: "Maharaja Suite", price: 22000, available: true, capacity: 4, status: 'clean' },
        { id: 403, type: "Palace Suite", price: 35000, available: true, capacity: 6, status: 'clean' }
      ]
    },
    {
      id: 6, name: "Desert Oasis Resort", location: "Jodhpur, India", rating: 4.7, group: "Luxury Palace Hotels",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
      amenities: ["Desert Safari", "WiFi", "Pool", "Restaurant", "Spa", "Cultural Programs"],
      description: "Luxury desert resort with authentic Rajasthani experience",
      rooms: [
        { id: 601, type: "Desert View Room", price: 9500, available: true, capacity: 2, status: 'clean' },
        { id: 602, type: "Royal Tent", price: 18000, available: true, capacity: 4, status: 'clean' },
        { id: 603, type: "Palace Suite", price: 28000, available: true, capacity: 6, status: 'clean' }
      ]
    },
    {
      id: 9, name: "Royal Fort Palace", location: "Udaipur, India", rating: 4.9, group: "Luxury Palace Hotels",
      image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=400",
      amenities: ["Lake View", "WiFi", "Pool", "Restaurant", "Spa", "Boat Rides"],
      description: "Majestic palace hotel overlooking Lake Pichola",
      rooms: [
        { id: 901, type: "Lake View Room", price: 12000, available: true, capacity: 2, status: 'clean' },
        { id: 902, type: "Royal Suite", price: 25000, available: true, capacity: 4, status: 'clean' },
        { id: 903, type: "Maharana Suite", price: 40000, available: true, capacity: 6, status: 'clean' }
      ]
    },

    // Seaside Resorts Group
    {
      id: 2, name: "Seaside Resort", location: "Goa, India", rating: 4.6, group: "Seaside Resorts",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400",
      amenities: ["Beach Access", "WiFi", "Pool", "Restaurant", "Bar", "Water Sports"],
      description: "Beachfront resort with pristine beaches and tropical vibes",
      rooms: [
        { id: 201, type: "Ocean View Room", price: 12000, available: true, capacity: 2, status: 'clean' },
        { id: 202, type: "Beach Villa", price: 20000, available: true, capacity: 4, status: 'maintenance' },
        { id: 203, type: "Luxury Suite", price: 18000, available: true, capacity: 3, status: 'clean' }
      ]
    },
    {
      id: 7, name: "Backwater Paradise", location: "Kerala, India", rating: 4.5, group: "Seaside Resorts",
      image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400",
      amenities: ["Backwater View", "WiFi", "Ayurvedic Spa", "Restaurant", "Boat Rides"],
      description: "Serene backwater resort with traditional Kerala hospitality",
      rooms: [
        { id: 701, type: "Backwater Room", price: 8000, available: true, capacity: 2, status: 'clean' },
        { id: 702, type: "Houseboat Suite", price: 15000, available: true, capacity: 4, status: 'clean' },
        { id: 703, type: "Premium Villa", price: 22000, available: true, capacity: 6, status: 'clean' }
      ]
    },
    {
      id: 10, name: "Coastal Paradise Resort", location: "Pondicherry, India", rating: 4.4, group: "Seaside Resorts",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400",
      amenities: ["Beach Access", "WiFi", "Pool", "Restaurant", "French Cuisine"],
      description: "French colonial charm meets beachfront luxury",
      rooms: [
        { id: 1001, type: "Colonial Room", price: 9000, available: true, capacity: 2, status: 'clean' },
        { id: 1002, type: "Beach Suite", price: 16000, available: true, capacity: 4, status: 'clean' },
        { id: 1003, type: "French Villa", price: 24000, available: true, capacity: 6, status: 'clean' }
      ]
    },

    // Mountain Retreats Group
    {
      id: 3, name: "Mountain Retreat", location: "Manali, India", rating: 4.4, group: "Mountain Retreats",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400",
      amenities: ["Mountain View", "WiFi", "Restaurant", "Fireplace", "Spa"],
      description: "Cozy mountain retreat with breathtaking Himalayan views",
      rooms: [
        { id: 301, type: "Standard Room", price: 6000, available: true, capacity: 2, status: 'clean' },
        { id: 302, type: "Mountain View Suite", price: 10000, available: true, capacity: 4, status: 'clean' },
        { id: 303, type: "Luxury Cabin", price: 14000, available: false, capacity: 6, status: 'occupied' }
      ]
    },
    {
      id: 8, name: "Himalayan Heights", location: "Shimla, India", rating: 4.6, group: "Mountain Retreats",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      amenities: ["Mountain View", "WiFi", "Restaurant", "Fireplace", "Adventure Sports"],
      description: "Hill station retreat with panoramic Himalayan views",
      rooms: [
        { id: 801, type: "Valley View Room", price: 7000, available: true, capacity: 2, status: 'clean' },
        { id: 802, type: "Mountain Suite", price: 12000, available: true, capacity: 4, status: 'clean' },
        { id: 803, type: "Presidential Lodge", price: 20000, available: true, capacity: 6, status: 'clean' }
      ]
    },
    {
      id: 11, name: "Alpine Meadows Resort", location: "Darjeeling, India", rating: 4.5, group: "Mountain Retreats",
      image: "https://images.unsplash.com/photo-1464822759844-d150baec93c5?w=400",
      amenities: ["Tea Garden View", "WiFi", "Restaurant", "Fireplace", "Tea Tasting"],
      description: "Charming hill resort amidst tea gardens with Kanchenjunga views",
      rooms: [
        { id: 1101, type: "Garden View Room", price: 6500, available: true, capacity: 2, status: 'clean' },
        { id: 1102, type: "Tea Estate Suite", price: 11000, available: true, capacity: 4, status: 'clean' },
        { id: 1103, type: "Mountain Lodge", price: 18000, available: true, capacity: 6, status: 'clean' }
      ]
    },

    // Business Hotels Group
    {
      id: 5, name: "Tech Hub Hotel", location: "Bangalore, India", rating: 4.3, group: "Business Hotels",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400",
      amenities: ["High-Speed WiFi", "Business Center", "Gym", "Restaurant", "Conference Rooms"],
      description: "Modern business hotel in the Silicon Valley of India",
      rooms: [
        { id: 501, type: "Business Room", price: 7500, available: true, capacity: 2, status: 'clean' },
        { id: 502, type: "Executive Suite", price: 13000, available: true, capacity: 4, status: 'clean' },
        { id: 503, type: "Tech Suite", price: 16000, available: true, capacity: 3, status: 'clean' }
      ]
    },
    {
      id: 12, name: "Corporate Plaza Hotel", location: "Hyderabad, India", rating: 4.4, group: "Business Hotels",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400",
      amenities: ["High-Speed WiFi", "Business Center", "Gym", "Restaurant", "Meeting Rooms"],
      description: "Premium business hotel in HITEC City with modern amenities",
      rooms: [
        { id: 1201, type: "Corporate Room", price: 8000, available: true, capacity: 2, status: 'clean' },
        { id: 1202, type: "Business Suite", price: 14000, available: true, capacity: 4, status: 'clean' },
        { id: 1203, type: "Executive Floor", price: 18000, available: true, capacity: 4, status: 'clean' }
      ]
    },
    {
      id: 13, name: "Metro Business Hotel", location: "Pune, India", rating: 4.2, group: "Business Hotels",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400",
      amenities: ["High-Speed WiFi", "Business Center", "Gym", "Restaurant", "Co-working Space"],
      description: "Contemporary business hotel in Pune's IT corridor",
      rooms: [
        { id: 1301, type: "Standard Business", price: 7000, available: true, capacity: 2, status: 'clean' },
        { id: 1302, type: "Premium Suite", price: 12000, available: true, capacity: 4, status: 'clean' },
        { id: 1303, type: "Corporate Suite", price: 15000, available: true, capacity: 4, status: 'clean' }
      ]
    }
  ];

  useEffect(() => {
    if (!localStorage.getItem('agentAuth')) {
      navigate('/agent/login');
      return;
    }
    
    const savedHotels = localStorage.getItem('agentHotels');
    if (savedHotels) {
      setHotels(JSON.parse(savedHotels));
    } else {
      setHotels(initialHotels);
      localStorage.setItem('agentHotels', JSON.stringify(initialHotels));
    }

    const savedBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    setBookings(savedBookings);
    
    // Load reception users
    const savedReceptionUsers = JSON.parse(localStorage.getItem('receptionUsers') || '[]');
    setReceptionUsers(savedReceptionUsers);
    
    calculateAnalytics(savedBookings, savedHotels ? JSON.parse(savedHotels) : initialHotels);
  }, [navigate]);

  const calculateAnalytics = (bookingData, hotelData) => {
    const today = new Date();
    const thisMonth = today.getMonth();
    const thisYear = today.getFullYear();
    
    const monthlyBookings = bookingData.filter(booking => {
      const bookingDate = new Date(booking.bookingDate);
      return bookingDate.getMonth() === thisMonth && bookingDate.getFullYear() === thisYear;
    });

    const totalRevenue = bookingData.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
    const monthlyRevenue = monthlyBookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
    const totalRooms = hotelData.reduce((sum, hotel) => sum + hotel.rooms.length, 0);
    const occupiedRooms = hotelData.reduce((sum, hotel) => 
      sum + hotel.rooms.filter(room => !room.available).length, 0);
    const occupancyRate = totalRooms > 0 ? ((occupiedRooms / totalRooms) * 100).toFixed(1) : 0;

    setAnalytics({
      totalBookings: bookingData.length,
      monthlyBookings: monthlyBookings.length,
      totalRevenue,
      monthlyRevenue,
      totalRooms,
      occupiedRooms,
      occupancyRate,
      avgRoomRate: totalRooms > 0 ? Math.round(hotelData.reduce((sum, hotel) => 
        sum + hotel.rooms.reduce((roomSum, room) => roomSum + room.price, 0), 0) / totalRooms) : 0
    });
  };

  const saveHotels = (updatedHotels) => {
    setHotels(updatedHotels);
    localStorage.setItem('agentHotels', JSON.stringify(updatedHotels));
    calculateAnalytics(bookings, updatedHotels);
  };

  const handleLogout = () => {
    localStorage.removeItem('agentAuth');
    navigate('/');
  };

  const updateRoomStatus = (hotelId, roomId, status) => {
    const updatedHotels = hotels.map(hotel => 
      hotel.id === hotelId 
        ? {
            ...hotel,
            rooms: hotel.rooms.map(room =>
              room.id === roomId 
                ? { ...room, status, available: status !== 'occupied' && status !== 'maintenance' }
                : room
            )
          }
        : hotel
    );
    saveHotels(updatedHotels);
  };

  const toggleRoomAvailability = (hotelId, roomId) => {
    const updatedHotels = hotels.map(hotel => 
      hotel.id === hotelId 
        ? {
            ...hotel,
            rooms: hotel.rooms.map(room =>
              room.id === roomId 
                ? { ...room, available: !room.available, status: !room.available ? 'occupied' : 'clean' }
                : room
            )
          }
        : hotel
    );
    saveHotels(updatedHotels);
  };

  const updateAmenities = (hotelId, newAmenities) => {
    const updatedHotels = hotels.map(hotel =>
      hotel.id === hotelId ? { ...hotel, amenities: newAmenities } : hotel
    );
    saveHotels(updatedHotels);
  };

  const addNewHotel = () => {
    if (!newHotel.name || !newHotel.location) {
      alert('Please fill in hotel name and location');
      return;
    }

    const hotel = {
      ...newHotel,
      id: Date.now(),
      amenities: newHotel.amenities.length > 0 ? newHotel.amenities : ['WiFi'],
      image: newHotel.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400'
    };

    const updatedHotels = [...hotels, hotel];
    saveHotels(updatedHotels);
    setNewHotel({ name: '', location: '', rating: 4.0, image: '', amenities: [], description: '', rooms: [] });
    setShowAddForm(false);
  };

  const deleteHotel = (hotelId) => {
    if (window.confirm('Are you sure you want to delete this hotel?')) {
      const updatedHotels = hotels.filter(hotel => hotel.id !== hotelId);
      saveHotels(updatedHotels);
    }
  };

  const addRoom = (hotelId) => {
    if (!newRoom.type || !newRoom.price) {
      alert('Please fill in room type and price');
      return;
    }

    const room = { ...newRoom, id: Date.now(), price: parseInt(newRoom.price), status: 'clean' };
    const updatedHotels = hotels.map(hotel =>
      hotel.id === hotelId ? { ...hotel, rooms: [...hotel.rooms, room] } : hotel
    );
    
    saveHotels(updatedHotels);
    setNewRoom({ type: '', price: '', capacity: 2, available: true });
  };

  const updateRoom = (hotelId, roomId, updatedRoom) => {
    const updatedHotels = hotels.map(hotel =>
      hotel.id === hotelId
        ? {
            ...hotel,
            rooms: hotel.rooms.map(room =>
              room.id === roomId ? { ...room, ...updatedRoom } : room
            )
          }
        : hotel
    );
    saveHotels(updatedHotels);
    setShowEditRoom(null);
  };

  const deleteRoom = (hotelId, roomId) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      const updatedHotels = hotels.map(hotel =>
        hotel.id === hotelId
          ? { ...hotel, rooms: hotel.rooms.filter(room => room.id !== roomId) }
          : hotel
      );
      saveHotels(updatedHotels);
    }
  };

  const updateHotelDetails = (hotelId, field, value) => {
    const updatedHotels = hotels.map(hotel =>
      hotel.id === hotelId ? { ...hotel, [field]: value } : hotel
    );
    saveHotels(updatedHotels);
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map(booking =>
      booking.bookingId === bookingId ? { ...booking, status: newStatus } : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem('userBookings', JSON.stringify(updatedBookings));
  };

  const createReceptionUser = () => {
    if (!newReceptionUser.username || !newReceptionUser.password || !newReceptionUser.hotelId) {
      alert('Please fill in username, password, and select a hotel');
      return;
    }

    // Check if username already exists
    if (receptionUsers.some(user => user.username === newReceptionUser.username)) {
      alert('Username already exists. Please choose a different username.');
      return;
    }

    const receptionUser = {
      ...newReceptionUser,
      id: Date.now(),
      hotelName: hotels.find(h => h.id === parseInt(newReceptionUser.hotelId))?.name || '',
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [...receptionUsers, receptionUser];
    setReceptionUsers(updatedUsers);
    localStorage.setItem('receptionUsers', JSON.stringify(updatedUsers));
    
    setNewReceptionUser({
      username: '', password: '', hotelId: '', fullName: '', email: '', phone: ''
    });
    setShowReceptionForm(false);
    alert(`Reception user created successfully! Username: ${receptionUser.username}`);
  };

  const deleteReceptionUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this reception user?')) {
      const updatedUsers = receptionUsers.filter(user => user.id !== userId);
      setReceptionUsers(updatedUsers);
      localStorage.setItem('receptionUsers', JSON.stringify(updatedUsers));
    }
  };

  const updateReceptionUserHotel = (userId, newHotelId) => {
    const updatedUsers = receptionUsers.map(user =>
      user.id === userId 
        ? { 
            ...user, 
            hotelId: newHotelId, 
            hotelName: hotels.find(h => h.id === parseInt(newHotelId))?.name || '' 
          }
        : user
    );
    setReceptionUsers(updatedUsers);
    localStorage.setItem('receptionUsers', JSON.stringify(updatedUsers));
  };

  return (
    <div className="pms-dashboard">
      <div className="dashboard-header">
        <h1>Property Management System</h1>
        <div className="header-actions">
          <div className="tab-buttons">
            <button className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
              Dashboard
            </button>
            <button className={`tab-btn ${activeTab === 'hotels' ? 'active' : ''}`} onClick={() => setActiveTab('hotels')}>
              Hotels ({hotels.length})
            </button>
            <button className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
              Bookings ({bookings.length})
            </button>
            <button className={`tab-btn ${activeTab === 'housekeeping' ? 'active' : ''}`} onClick={() => setActiveTab('housekeeping')}>
              Housekeeping
            </button>
            <button className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}>
              Reports
            </button>
            <button className={`tab-btn ${activeTab === 'reception' ? 'active' : ''}`} onClick={() => setActiveTab('reception')}>
              Reception Users ({receptionUsers.length})
            </button>
          </div>
          <button className="add-hotel-btn" onClick={() => setShowAddForm(true)}>Add Hotel</button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <div className="dashboard-overview">
          <div className="stats-grid">
            <div className="stat-card revenue">
              <h3>Total Revenue</h3>
              <p className="stat-value">₹{analytics.totalRevenue?.toLocaleString()}</p>
              <span className="stat-label">All Time</span>
            </div>
            <div className="stat-card bookings">
              <h3>Total Bookings</h3>
              <p className="stat-value">{analytics.totalBookings}</p>
              <span className="stat-label">{analytics.monthlyBookings} this month</span>
            </div>
            <div className="stat-card occupancy">
              <h3>Occupancy Rate</h3>
              <p className="stat-value">{analytics.occupancyRate}%</p>
              <span className="stat-label">{analytics.occupiedRooms}/{analytics.totalRooms} rooms</span>
            </div>
            <div className="stat-card adr">
              <h3>Avg Room Rate</h3>
              <p className="stat-value">₹{analytics.avgRoomRate?.toLocaleString()}</p>
              <span className="stat-label">Per night</span>
            </div>
          </div>

          <div className="dashboard-widgets">
            <div className="widget recent-bookings">
              <h3>Recent Bookings</h3>
              <div className="booking-list">
                {bookings.slice(0, 5).map(booking => (
                  <div key={booking.bookingId} className="booking-item">
                    <div className="booking-info">
                      <strong>{booking.guestName}</strong>
                      <span>{booking.hotelName} - {booking.roomType}</span>
                    </div>
                    <div className="booking-amount">₹{booking.totalAmount?.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="widget room-status">
              <h3>Room Status Overview</h3>
              <div className="status-summary">
                {hotels.map(hotel => (
                  <div key={hotel.id} className="hotel-status">
                    <h4>{hotel.name}</h4>
                    <div className="status-counts">
                      <span className="clean">Clean: {hotel.rooms.filter(r => r.status === 'clean').length}</span>
                      <span className="occupied">Occupied: {hotel.rooms.filter(r => r.status === 'occupied').length}</span>
                      <span className="maintenance">Maintenance: {hotel.rooms.filter(r => r.status === 'maintenance').length}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'housekeeping' && (
        <div className="housekeeping-section">
          <h2>Housekeeping Management</h2>
          {hotels.map(hotel => (
            <div key={hotel.id} className="hotel-housekeeping">
              <h3>{hotel.name}</h3>
              <div className="rooms-housekeeping">
                {hotel.rooms.map(room => (
                  <div key={room.id} className={`room-hk-card ${room.status}`}>
                    <div className="room-info">
                      <h4>Room {room.id}</h4>
                      <p>{room.type}</p>
                      <span className={`status-badge ${room.status}`}>{room.status}</span>
                    </div>
                    <div className="room-actions">
                      <select
                        value={room.status}
                        onChange={(e) => updateRoomStatus(hotel.id, room.id, e.target.value)}
                        className="status-select"
                      >
                        <option value="clean">Clean</option>
                        <option value="dirty">Dirty</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="occupied">Occupied</option>
                        <option value="out-of-order">Out of Order</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="reports-section">
          <h2>Reports & Analytics</h2>
          <div className="reports-grid">
            <div className="report-card">
              <h3>Revenue Report</h3>
              <div className="report-data">
                <p>This Month: ₹{analytics.monthlyRevenue?.toLocaleString()}</p>
                <p>Total Revenue: ₹{analytics.totalRevenue?.toLocaleString()}</p>
                <p>Average per Booking: ₹{analytics.totalBookings > 0 ? Math.round(analytics.totalRevenue / analytics.totalBookings).toLocaleString() : 0}</p>
              </div>
            </div>
            
            <div className="report-card">
              <h3>Occupancy Report</h3>
              <div className="report-data">
                <p>Current Occupancy: {analytics.occupancyRate}%</p>
                <p>Total Rooms: {analytics.totalRooms}</p>
                <p>Occupied Rooms: {analytics.occupiedRooms}</p>
                <p>Available Rooms: {analytics.totalRooms - analytics.occupiedRooms}</p>
              </div>
            </div>

            <div className="report-card">
              <h3>Booking Trends</h3>
              <div className="report-data">
                <p>Total Bookings: {analytics.totalBookings}</p>
                <p>This Month: {analytics.monthlyBookings}</p>
                <p>Confirmed: {bookings.filter(b => b.status === 'Confirmed').length}</p>
                <p>Checked-in: {bookings.filter(b => b.status === 'Checked-in').length}</p>
              </div>
            </div>

            <div className="report-card">
              <h3>Hotel Performance</h3>
              <div className="report-data">
                {hotels.map(hotel => (
                  <div key={hotel.id} className="hotel-performance">
                    <strong>{hotel.name}</strong>
                    <p>Rooms: {hotel.rooms.length}</p>
                    <p>Occupied: {hotel.rooms.filter(r => !r.available).length}</p>
                    <p>Rate: {hotel.rooms.length > 0 ? Math.round((hotel.rooms.filter(r => !r.available).length / hotel.rooms.length) * 100) : 0}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reception' && (
        <div className="reception-management">
          <div className="reception-header">
            <h2>Reception User Management</h2>
            <button 
              className="add-reception-btn"
              onClick={() => setShowReceptionForm(true)}
            >
              Create Reception User
            </button>
          </div>

          <div className="reception-users-list">
            {receptionUsers.length === 0 ? (
              <div className="no-users">
                <p>No reception users created yet</p>
              </div>
            ) : (
              <div className="users-grid">
                {receptionUsers.map(user => (
                  <div key={user.id} className="reception-user-card">
                    <div className="user-info">
                      <h4>{user.fullName || user.username}</h4>
                      <p><strong>Username:</strong> {user.username}</p>
                      <p><strong>Hotel:</strong> {user.hotelName}</p>
                      <p><strong>Email:</strong> {user.email}</p>
                      <p><strong>Phone:</strong> {user.phone}</p>
                      <p><strong>Created:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="user-actions">
                      <select
                        value={user.hotelId}
                        onChange={(e) => updateReceptionUserHotel(user.id, e.target.value)}
                        className="hotel-select"
                      >
                        <option value="">Select Hotel</option>
                        {hotels.map(hotel => (
                          <option key={hotel.id} value={hotel.id}>
                            {hotel.name}
                          </option>
                        ))}
                      </select>
                      <button 
                        className="delete-user-btn"
                        onClick={() => deleteReceptionUser(user.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {showReceptionForm && (
        <div className="modal-overlay">
          <div className="modal reception-form-modal">
            <h3>Create Reception User</h3>
            <form onSubmit={(e) => { e.preventDefault(); createReceptionUser(); }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Username *</label>
                  <input
                    type="text"
                    value={newReceptionUser.username}
                    onChange={(e) => setNewReceptionUser({...newReceptionUser, username: e.target.value})}
                    placeholder="Enter username"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password *</label>
                  <input
                    type="password"
                    value={newReceptionUser.password}
                    onChange={(e) => setNewReceptionUser({...newReceptionUser, password: e.target.value})}
                    placeholder="Enter password"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={newReceptionUser.fullName}
                    onChange={(e) => setNewReceptionUser({...newReceptionUser, fullName: e.target.value})}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={newReceptionUser.email}
                    onChange={(e) => setNewReceptionUser({...newReceptionUser, email: e.target.value})}
                    placeholder="Enter email"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={newReceptionUser.phone}
                    onChange={(e) => setNewReceptionUser({...newReceptionUser, phone: e.target.value})}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="form-group">
                  <label>Assign Hotel *</label>
                  <select
                    value={newReceptionUser.hotelId}
                    onChange={(e) => setNewReceptionUser({...newReceptionUser, hotelId: e.target.value})}
                    required
                  >
                    <option value="">Select Hotel</option>
                    {hotels.map(hotel => (
                      <option key={hotel.id} value={hotel.id}>
                        {hotel.name} - {hotel.location}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="submit" className="create-user-btn">Create User</button>
                <button type="button" onClick={() => setShowReceptionForm(false)} className="cancel-btn">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'hotels' && (
        <div className="hotels-management">
          <h2>Hotel Management</h2>
          {hotels.map(hotel => (
            <div key={hotel.id} className="hotel-management-card">
              <div className="hotel-header">
                <img src={hotel.image} alt={hotel.name} className="hotel-thumb" />
                <div className="hotel-basic-info">
                  <input
                    type="text"
                    value={hotel.name}
                    onChange={(e) => updateHotelDetails(hotel.id, 'name', e.target.value)}
                    className="editable-title"
                  />
                  <input
                    type="text"
                    value={hotel.location}
                    onChange={(e) => updateHotelDetails(hotel.id, 'location', e.target.value)}
                    className="editable-location"
                  />
                  <div className="rating-input">
                    ⭐ 
                    <input
                      type="number"
                      min="1"
                      max="5"
                      step="0.1"
                      value={hotel.rating}
                      onChange={(e) => updateHotelDetails(hotel.id, 'rating', parseFloat(e.target.value))}
                      className="rating-field"
                    />
                  </div>
                </div>
                <div className="hotel-actions">
                  <button 
                    className="manage-btn"
                    onClick={() => setSelectedHotel(selectedHotel?.id === hotel.id ? null : hotel)}
                  >
                    {selectedHotel?.id === hotel.id ? 'Hide Details' : 'Manage'}
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteHotel(hotel.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              {selectedHotel?.id === hotel.id && (
                <div className="hotel-details">
                  <div className="description-section">
                    <h4>Description</h4>
                    <textarea
                      value={hotel.description}
                      onChange={(e) => updateHotelDetails(hotel.id, 'description', e.target.value)}
                      className="description-field"
                      rows="3"
                    />
                  </div>

                  <div className="amenities-section">
                    <h4>Amenities Management</h4>
                    <div className="amenities-grid">
                      {hotel.amenities.map((amenity, index) => (
                        <span key={index} className="amenity-tag editable">
                          {amenity}
                          <button 
                            className="remove-amenity"
                            onClick={() => {
                              const newAmenities = hotel.amenities.filter((_, i) => i !== index);
                              updateAmenities(hotel.id, newAmenities);
                            }}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <button 
                        className="add-amenity-btn"
                        onClick={() => {
                          const newAmenity = prompt('Enter new amenity:');
                          if (newAmenity && newAmenity.trim()) {
                            updateAmenities(hotel.id, [...hotel.amenities, newAmenity.trim()]);
                          }
                        }}
                      >
                        + Add Amenity
                      </button>
                    </div>
                  </div>

                  <div className="rooms-management">
                    <div className="rooms-header">
                      <h4>Room Management</h4>
                      <div className="add-room-form">
                        <input
                          type="text"
                          placeholder="Room Type"
                          value={newRoom.type}
                          onChange={(e) => setNewRoom({...newRoom, type: e.target.value})}
                        />
                        <input
                          type="number"
                          placeholder="Price"
                          value={newRoom.price}
                          onChange={(e) => setNewRoom({...newRoom, price: e.target.value})}
                        />
                        <select
                          value={newRoom.capacity}
                          onChange={(e) => setNewRoom({...newRoom, capacity: parseInt(e.target.value)})}
                        >
                          <option value={1}>1 Guest</option>
                          <option value={2}>2 Guests</option>
                          <option value={3}>3 Guests</option>
                          <option value={4}>4 Guests</option>
                          <option value={6}>6 Guests</option>
                        </select>
                        <button 
                          className="add-room-btn"
                          onClick={() => addRoom(hotel.id)}
                        >
                          Add Room
                        </button>
                      </div>
                    </div>
                    
                    <div className="rooms-grid">
                      {hotel.rooms.map(room => (
                        <div key={room.id} className="room-management-card">
                          {showEditRoom === room.id ? (
                            <div className="edit-room-form">
                              <input
                                type="text"
                                value={room.type}
                                onChange={(e) => updateRoom(hotel.id, room.id, { type: e.target.value })}
                              />
                              <input
                                type="number"
                                value={room.price}
                                onChange={(e) => updateRoom(hotel.id, room.id, { price: parseInt(e.target.value) })}
                              />
                              <select
                                value={room.capacity}
                                onChange={(e) => updateRoom(hotel.id, room.id, { capacity: parseInt(e.target.value) })}
                              >
                                <option value={1}>1 Guest</option>
                                <option value={2}>2 Guests</option>
                                <option value={3}>3 Guests</option>
                                <option value={4}>4 Guests</option>
                                <option value={6}>6 Guests</option>
                              </select>
                              <button onClick={() => setShowEditRoom(null)}>Save</button>
                            </div>
                          ) : (
                            <>
                              <div className="room-info">
                                <h5>Room {room.id}</h5>
                                <p>{room.type}</p>
                                <p>₹{room.price.toLocaleString()}/night</p>
                                <p>Capacity: {room.capacity} guests</p>
                                <span className={`room-status-badge ${room.status || 'clean'}`}>
                                  {room.status || 'clean'}
                                </span>
                              </div>
                              <div className="room-controls">
                                <label className="availability-toggle">
                                  <input
                                    type="checkbox"
                                    checked={room.available}
                                    onChange={() => toggleRoomAvailability(hotel.id, room.id)}
                                  />
                                  <span className={`toggle-slider ${room.available ? 'available' : 'unavailable'}`}>
                                    {room.available ? 'Available' : 'Unavailable'}
                                  </span>
                                </label>
                                <div className="room-actions">
                                  <button 
                                    className="edit-room-btn"
                                    onClick={() => setShowEditRoom(room.id)}
                                  >
                                    Edit
                                  </button>
                                  <button 
                                    className="delete-room-btn"
                                    onClick={() => deleteRoom(hotel.id, room.id)}
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="bookings-management">
          <h2>Booking Management</h2>
          {bookings.length === 0 ? (
            <div className="no-bookings">
              <p>No bookings found</p>
            </div>
          ) : (
            <div className="bookings-list">
              {bookings.map(booking => (
                <div key={booking.bookingId} className="booking-management-card">
                  <div className="booking-info">
                    <h4>Booking #{booking.bookingId}</h4>
                    <p><strong>Guest:</strong> {booking.guestName}</p>
                    <p><strong>Email:</strong> {booking.email}</p>
                    <p><strong>Hotel:</strong> {booking.hotelName}</p>
                    <p><strong>Room:</strong> {booking.roomType}</p>
                    <p><strong>Check-in:</strong> {new Date(booking.checkIn).toLocaleDateString()}</p>
                    <p><strong>Check-out:</strong> {new Date(booking.checkOut).toLocaleDateString()}</p>
                    <p><strong>Amount:</strong> ₹{booking.totalAmount?.toLocaleString()}</p>
                    <div className="booking-status-controls">
                      <label>Status:</label>
                      <select
                        value={booking.status || 'Confirmed'}
                        onChange={(e) => updateBookingStatus(booking.bookingId, e.target.value)}
                        className="status-select"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Checked-in">Checked-in</option>
                        <option value="Checked-out">Checked-out</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="No-show">No-show</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal add-hotel-modal">
            <h3>Add New Hotel</h3>
            <div className="form-group">
              <label>Hotel Name *</label>
              <input
                type="text"
                value={newHotel.name}
                onChange={(e) => setNewHotel({...newHotel, name: e.target.value})}
                placeholder="Enter hotel name"
              />
            </div>
            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                value={newHotel.location}
                onChange={(e) => setNewHotel({...newHotel, location: e.target.value})}
                placeholder="City, Country"
              />
            </div>
            <div className="form-group">
              <label>Rating</label>
              <input
                type="number"
                min="1"
                max="5"
                step="0.1"
                value={newHotel.rating}
                onChange={(e) => setNewHotel({...newHotel, rating: parseFloat(e.target.value)})}
              />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                value={newHotel.image}
                onChange={(e) => setNewHotel({...newHotel, image: e.target.value})}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newHotel.description}
                onChange={(e) => setNewHotel({...newHotel, description: e.target.value})}
                placeholder="Hotel description"
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Amenities (comma separated)</label>
              <input
                type="text"
                value={newHotel.amenities.join(', ')}
                onChange={(e) => setNewHotel({...newHotel, amenities: e.target.value.split(',').map(a => a.trim()).filter(a => a)})}
                placeholder="WiFi, Pool, Restaurant"
              />
            </div>
            <div className="modal-actions">
              <button onClick={addNewHotel} className="save-btn">Add Hotel</button>
              <button onClick={() => setShowAddForm(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PMSDashboard;

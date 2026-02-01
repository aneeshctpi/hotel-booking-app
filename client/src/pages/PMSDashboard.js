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
    name: '', location: '', rating: 4.0, image: '', amenities: [], description: '', rooms: [], group: '', gallery: []
  });
  const [newRoom, setNewRoom] = useState({
    type: '', price: '', capacity: 2, available: true
  });
  const [analytics, setAnalytics] = useState({});
  const [receptionUsers, setReceptionUsers] = useState([]);
  const [showReceptionForm, setShowReceptionForm] = useState(false);
  const [newReceptionUser, setNewReceptionUser] = useState({
    username: '', password: '', hotelId: '', fullName: '', email: '', phone: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('agentAuth')) {
      navigate('/admin/login');
      return;
    }
    
    // Initialize and load hotels
    const hotelData = getHotelsFromDB();
    setHotels(hotelData);

    const savedBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    setBookings(savedBookings);
    
    const savedReceptionUsers = JSON.parse(localStorage.getItem('receptionUsers') || '[]');
    setReceptionUsers(savedReceptionUsers);
    
    calculateAnalytics(savedBookings, hotelData);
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
    if (!newHotel.name || !newHotel.location || !newHotel.group) {
      alert('Please fill in hotel name, location, and group');
      return;
    }

    const hotel = {
      ...newHotel,
      id: Date.now(),
      amenities: newHotel.amenities.length > 0 ? newHotel.amenities : ['WiFi'],
      image: newHotel.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
      gallery: newHotel.gallery || [],
      rooms: []
    };

    const updatedHotels = [...hotels, hotel];
    saveHotels(updatedHotels);
    setNewHotel({ name: '', location: '', rating: 4.0, image: '', amenities: [], description: '', rooms: [], group: '', gallery: [] });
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
      <div className="user-header">
        <div className="user-info">
          <h1>Admin Management System</h1>
          <p>Manage hotels, bookings & reception users</p>
        </div>
        <div className="header-actions">
          <button className="add-hotel-btn bookings-btn" onClick={() => setShowAddForm(true)}>Add Hotel</button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="admin-tabs">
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

      {activeTab === 'hotels' && (
        <div className="hotels-management">
          <div className="hotels-grid">
            {hotels.map(hotel => (
              <div key={hotel.id} className="hotel-management-card">
                <div className="hotel-image">
                  <img src={hotel.image} alt={hotel.name} />
                </div>
                <div className="hotel-details">
                  <h3>{hotel.name}</h3>
                  <p>{hotel.location}</p>
                  <p>Rating: ★ {hotel.rating}</p>
                  <p>Rooms: {hotel.rooms.length}</p>
                  <div className="hotel-actions">
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn" onClick={() => deleteHotel(hotel.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="bookings-management">
          <div className="bookings-list">
            {bookings.map(booking => (
              <div key={booking.bookingId} className="booking-card">
                <div className="booking-header">
                  <h4>{booking.guestName}</h4>
                  <span className={`status ${booking.status?.toLowerCase()}`}>{booking.status || 'Confirmed'}</span>
                </div>
                <div className="booking-details">
                  <p><strong>Hotel:</strong> {booking.hotelName}</p>
                  <p><strong>Room:</strong> {booking.roomType}</p>
                  <p><strong>Check-in:</strong> {booking.checkIn}</p>
                  <p><strong>Check-out:</strong> {booking.checkOut}</p>
                  <p><strong>Amount:</strong> ₹{booking.totalAmount?.toLocaleString()}</p>
                </div>
              </div>
            ))}
            {bookings.length === 0 && (
              <div className="no-bookings">
                <h3>No bookings found</h3>
                <p>Bookings will appear here once customers make reservations.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'housekeeping' && (
        <div className="housekeeping-management">
          <div className="hotels-housekeeping">
            {hotels.map(hotel => (
              <div key={hotel.id} className="hotel-housekeeping">
                <h3>{hotel.name}</h3>
                <div className="rooms-grid">
                  {hotel.rooms.map(room => (
                    <div key={room.id} className={`room-status-card ${room.status}`}>
                      <h4>Room {room.id}</h4>
                      <p>{room.type}</p>
                      <p>Status: <span className="status">{room.status}</span></p>
                      <div className="status-actions">
                        <button onClick={() => updateRoomStatus(hotel.id, room.id, 'clean')}>Clean</button>
                        <button onClick={() => updateRoomStatus(hotel.id, room.id, 'occupied')}>Occupied</button>
                        <button onClick={() => updateRoomStatus(hotel.id, room.id, 'maintenance')}>Maintenance</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="reports-section">
          <div className="reports-grid">
            <div className="report-card">
              <h3>Revenue Report</h3>
              <div className="report-stats">
                <p>Total Revenue: ₹{analytics.totalRevenue?.toLocaleString()}</p>
                <p>Monthly Revenue: ₹{analytics.monthlyRevenue?.toLocaleString()}</p>
                <p>Average Booking Value: ₹{analytics.avgBookingValue?.toLocaleString()}</p>
              </div>
            </div>
            <div className="report-card">
              <h3>Occupancy Report</h3>
              <div className="report-stats">
                <p>Total Rooms: {analytics.totalRooms}</p>
                <p>Occupied Rooms: {analytics.occupiedRooms}</p>
                <p>Occupancy Rate: {analytics.occupancyRate}%</p>
              </div>
            </div>
            <div className="report-card">
              <h3>Booking Report</h3>
              <div className="report-stats">
                <p>Total Bookings: {analytics.totalBookings}</p>
                <p>Monthly Bookings: {analytics.monthlyBookings}</p>
                <p>Average Room Rate: ₹{analytics.avgRoomRate?.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reception' && (
        <div className="reception-management">
          <div className="reception-header">
            <h3>Reception Users</h3>
            <button className="add-reception-btn" onClick={() => setShowReceptionForm(true)}>
              Add Reception User
            </button>
          </div>
          <div className="reception-users-list">
            {receptionUsers.map((user, index) => (
              <div key={index} className="reception-user-card">
                <div className="user-info">
                  <h4>{user.fullName}</h4>
                  <p><strong>Username:</strong> {user.username}</p>
                  <p><strong>Hotel:</strong> {user.hotelName}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone}</p>
                </div>
                <div className="user-actions">
                  <button className="edit-btn">Edit</button>
                  <button className="delete-btn">Delete</button>
                </div>
              </div>
            ))}
            {receptionUsers.length === 0 && (
              <div className="no-users">
                <h3>No reception users created</h3>
                <p>Create reception users to manage hotel operations.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hotel Form Modal */}
      {showAddForm && (
        <div className="modal-overlay">
          <div className="hotel-form-modal">
            <div className="modal-header">
              <h2>Add New Hotel</h2>
              <button className="close-btn" onClick={() => setShowAddForm(false)}>×</button>
            </div>
            <div className="modal-content">
              <div className="form-row">
                <div className="form-group">
                  <label>Hotel Name</label>
                  <input
                    type="text"
                    value={newHotel.name}
                    onChange={(e) => setNewHotel({...newHotel, name: e.target.value})}
                    placeholder="Enter hotel name"
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={newHotel.location}
                    onChange={(e) => setNewHotel({...newHotel, location: e.target.value})}
                    placeholder="City, State"
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Group Category</label>
                  <select
                    value={newHotel.group}
                    onChange={(e) => setNewHotel({...newHotel, group: e.target.value})}
                  >
                    <option value="">Select Category</option>
                    <option value="Luxury Palace Hotels">Luxury Palace Hotels</option>
                    <option value="Beach Resorts">Beach Resorts</option>
                    <option value="Mountain Retreats">Mountain Retreats</option>
                    <option value="Business Hotels">Business Hotels</option>
                  </select>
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
              </div>

              <div className="form-group">
                <label>Main Image URL</label>
                <input
                  type="url"
                  value={newHotel.image}
                  onChange={(e) => setNewHotel({...newHotel, image: e.target.value})}
                  placeholder="https://example.com/hotel-image.jpg"
                />
                {newHotel.image && (
                  <div className="image-preview">
                    <img src={newHotel.image} alt="Hotel preview" />
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Photo Gallery URLs (one per line)</label>
                <textarea
                  value={newHotel.gallery?.join('\n') || ''}
                  onChange={(e) => setNewHotel({...newHotel, gallery: e.target.value.split('\n').filter(url => url.trim())})}
                  placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg&#10;https://example.com/image3.jpg"
                  rows="4"
                />
                {newHotel.gallery?.length > 0 && (
                  <div className="gallery-preview">
                    {newHotel.gallery.slice(0, 3).map((url, index) => (
                      <img key={index} src={url} alt={`Gallery ${index + 1}`} />
                    ))}
                    {newHotel.gallery.length > 3 && <span>+{newHotel.gallery.length - 3} more</span>}
                  </div>
                )}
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
                  placeholder="WiFi, Pool, Restaurant, Spa"
                />
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowAddForm(false)}>Cancel</button>
                <button className="save-btn" onClick={addNewHotel}>Add Hotel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rest of the component remains the same */}
    </div>
  );
};

export default PMSDashboard;

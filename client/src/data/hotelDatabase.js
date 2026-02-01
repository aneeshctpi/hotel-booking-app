// Centralized hotel database
export const HOTEL_DATABASE = [
  {
    id: 1, name: "Maharaja Palace", location: "Jaipur, Rajasthan", rating: 4.9, group: "Luxury Palace Hotels",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
      "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800"
    ],
    amenities: ["Heritage Architecture", "WiFi", "Pool", "Restaurant", "Cultural Shows", "Spa"],
    description: "Authentic royal palace hotel with traditional Rajasthani hospitality",
    rooms: [
      { id: 101, type: "Royal Room", price: 12000, available: true, capacity: 2, status: 'clean' },
      { id: 102, type: "Maharaja Suite", price: 25000, available: true, capacity: 4, status: 'clean' },
      { id: 103, type: "Palace Suite", price: 40000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 2, name: "Mysore Royal Residency", location: "Mysore, Karnataka", rating: 4.8, group: "Luxury Palace Hotels",
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=400",
    gallery: [
      "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
    ],
    amenities: ["Palace Architecture", "WiFi", "Pool", "Restaurant", "Garden", "Museum"],
    description: "Historic palace hotel showcasing South Indian royal heritage",
    rooms: [
      { id: 201, type: "Heritage Room", price: 10000, available: true, capacity: 2, status: 'clean' },
      { id: 202, type: "Royal Suite", price: 22000, available: true, capacity: 4, status: 'clean' },
      { id: 203, type: "Maharaja Villa", price: 35000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 3, name: "Udaipur Lake Palace", location: "Udaipur, Rajasthan", rating: 5.0, group: "Luxury Palace Hotels",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    gallery: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
    ],
    amenities: ["Lake View", "WiFi", "Pool", "Restaurant", "Boat Service", "Spa"],
    description: "Floating palace hotel on Lake Pichola with breathtaking views",
    rooms: [
      { id: 301, type: "Lake View Room", price: 15000, available: true, capacity: 2, status: 'clean' },
      { id: 302, type: "Royal Lake Suite", price: 30000, available: true, capacity: 4, status: 'clean' },
      { id: 303, type: "Maharana Suite", price: 50000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 4, name: "Goa Beach Paradise", location: "Goa", rating: 4.6, group: "Beach Resorts",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400",
    gallery: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
    ],
    amenities: ["Beach Access", "WiFi", "Pool", "Restaurant", "Water Sports", "Bar"],
    description: "Luxury beachfront resort with pristine beaches and tropical vibes",
    rooms: [
      { id: 401, type: "Ocean View Room", price: 8000, available: true, capacity: 2, status: 'clean' },
      { id: 402, type: "Beach Villa", price: 15000, available: true, capacity: 4, status: 'clean' },
      { id: 403, type: "Presidential Suite", price: 25000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 5, name: "Kerala Backwater Resort", location: "Alleppey, Kerala", rating: 4.7, group: "Beach Resorts",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400",
    amenities: ["Backwater View", "WiFi", "Ayurvedic Spa", "Restaurant", "Houseboat", "Yoga"],
    description: "Serene backwater resort with traditional Kerala architecture",
    rooms: [
      { id: 501, type: "Backwater Room", price: 7000, available: true, capacity: 2, status: 'clean' },
      { id: 502, type: "Houseboat Suite", price: 12000, available: true, capacity: 4, status: 'clean' },
      { id: 503, type: "Premium Villa", price: 20000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 6, name: "Andaman Island Resort", location: "Port Blair, Andaman", rating: 4.5, group: "Beach Resorts",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400",
    amenities: ["Beach Access", "WiFi", "Pool", "Restaurant", "Diving", "Snorkeling"],
    description: "Tropical island resort with crystal clear waters and coral reefs",
    rooms: [
      { id: 601, type: "Island Room", price: 9000, available: true, capacity: 2, status: 'clean' },
      { id: 602, type: "Beach Cottage", price: 16000, available: true, capacity: 4, status: 'clean' },
      { id: 603, type: "Ocean Villa", price: 28000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 7, name: "Himalayan Heights", location: "Manali, Himachal Pradesh", rating: 4.4, group: "Mountain Retreats",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400",
    amenities: ["Mountain View", "WiFi", "Restaurant", "Fireplace", "Adventure Sports", "Spa"],
    description: "Mountain retreat with breathtaking Himalayan views and adventure activities",
    rooms: [
      { id: 701, type: "Valley View Room", price: 6000, available: true, capacity: 2, status: 'clean' },
      { id: 702, type: "Mountain Suite", price: 10000, available: true, capacity: 4, status: 'clean' },
      { id: 703, type: "Alpine Lodge", price: 15000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 8, name: "Darjeeling Tea Estate", location: "Darjeeling, West Bengal", rating: 4.6, group: "Mountain Retreats",
    image: "https://images.unsplash.com/photo-1464822759844-d150baec93c5?w=400",
    amenities: ["Tea Garden View", "WiFi", "Restaurant", "Tea Tasting", "Library", "Garden"],
    description: "Heritage tea estate resort with panoramic mountain views",
    rooms: [
      { id: 801, type: "Garden View Room", price: 5500, available: true, capacity: 2, status: 'clean' },
      { id: 802, type: "Tea Estate Suite", price: 9000, available: true, capacity: 4, status: 'clean' },
      { id: 803, type: "Heritage Bungalow", price: 14000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 9, name: "Kashmir Valley Resort", location: "Srinagar, Kashmir", rating: 4.8, group: "Mountain Retreats",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    amenities: ["Dal Lake View", "WiFi", "Restaurant", "Shikara Rides", "Garden", "Spa"],
    description: "Luxury resort on Dal Lake with traditional Kashmiri hospitality",
    rooms: [
      { id: 901, type: "Lake View Room", price: 8000, available: true, capacity: 2, status: 'clean' },
      { id: 902, type: "Houseboat Suite", price: 14000, available: true, capacity: 4, status: 'clean' },
      { id: 903, type: "Royal Shikara", price: 22000, available: true, capacity: 6, status: 'clean' }
    ]
  },
  {
    id: 10, name: "Bangalore Tech Hub", location: "Bangalore, Karnataka", rating: 4.3, group: "Business Hotels",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400",
    amenities: ["High-Speed WiFi", "Business Center", "Gym", "Restaurant", "Conference Rooms", "Co-working"],
    description: "Modern business hotel in the heart of India's Silicon Valley",
    rooms: [
      { id: 1001, type: "Business Room", price: 7000, available: true, capacity: 2, status: 'clean' },
      { id: 1002, type: "Executive Suite", price: 12000, available: true, capacity: 4, status: 'clean' },
      { id: 1003, type: "Corporate Floor", price: 18000, available: true, capacity: 4, status: 'clean' }
    ]
  },
  {
    id: 11, name: "Mumbai Corporate Plaza", location: "Mumbai, Maharashtra", rating: 4.5, group: "Business Hotels",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400",
    amenities: ["High-Speed WiFi", "Business Center", "Gym", "Restaurant", "Meeting Rooms", "Lounge"],
    description: "Premium business hotel in Mumbai's financial district",
    rooms: [
      { id: 1101, type: "Corporate Room", price: 9000, available: true, capacity: 2, status: 'clean' },
      { id: 1102, type: "Business Suite", price: 16000, available: true, capacity: 4, status: 'clean' },
      { id: 1103, type: "Executive Floor", price: 24000, available: true, capacity: 4, status: 'clean' }
    ]
  },
  {
    id: 12, name: "Delhi Business Center", location: "New Delhi", rating: 4.4, group: "Business Hotels",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400",
    amenities: ["High-Speed WiFi", "Business Center", "Gym", "Restaurant", "Airport Shuttle", "Concierge"],
    description: "Strategic business hotel near Delhi's commercial centers",
    rooms: [
      { id: 1201, type: "Standard Business", price: 8000, available: true, capacity: 2, status: 'clean' },
      { id: 1202, type: "Premium Suite", price: 14000, available: true, capacity: 4, status: 'clean' },
      { id: 1203, type: "Diplomatic Suite", price: 20000, available: true, capacity: 4, status: 'clean' }
    ]
  }
];

// Initialize fresh hotel database
export const initializeHotelDatabase = () => {
  // Clear existing data
  localStorage.removeItem('agentHotels');
  localStorage.removeItem('userBookings');
  localStorage.removeItem('receptionUsers');
  
  // Set fresh hotel data
  localStorage.setItem('agentHotels', JSON.stringify(HOTEL_DATABASE));
  
  console.log('Hotel database initialized with fresh data');
  return HOTEL_DATABASE;
};

// Get hotels from database
export const getHotelsFromDB = () => {
  const savedHotels = localStorage.getItem('agentHotels');
  if (savedHotels && JSON.parse(savedHotels).length > 0) {
    return JSON.parse(savedHotels);
  }
  // Force initialize if no hotels found
  return initializeHotelDatabase();
};

// Get unique locations for filtering
export const getUniqueLocations = () => {
  const hotels = getHotelsFromDB();
  const locations = [...new Set(hotels.map(hotel => {
    const location = hotel.location.split(',')[0].trim(); // Get city name only
    return location;
  }))];
  return locations.sort();
};

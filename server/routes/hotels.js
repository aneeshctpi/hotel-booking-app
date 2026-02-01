const express = require('express');
const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking');
const router = express.Router();

// Get all hotels
router.get('/', async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get available rooms for dates
router.get('/:id/availability', async (req, res) => {
  try {
    const { checkIn, checkOut } = req.query;
    const hotel = await Hotel.findById(req.params.id);
    
    // Get booked rooms for the date range
    const bookedRooms = await Booking.find({
      hotelId: req.params.id,
      status: 'confirmed',
      $or: [
        { checkIn: { $lte: new Date(checkOut) }, checkOut: { $gte: new Date(checkIn) } }
      ]
    }).select('roomId');
    
    const bookedRoomIds = bookedRooms.map(b => b.roomId);
    const availableRooms = hotel.rooms.filter(room => 
      room.isAvailable && !bookedRoomIds.includes(room._id.toString())
    );
    
    res.json(availableRooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
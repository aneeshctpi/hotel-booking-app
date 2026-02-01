const express = require('express');
const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');
const router = express.Router();

// Create booking
router.post('/', async (req, res) => {
  try {
    const { hotelId, roomId, guestDetails, checkIn, checkOut } = req.body;
    
    // Check room availability
    const existingBooking = await Booking.findOne({
      hotelId,
      roomId,
      status: 'confirmed',
      $or: [
        { checkIn: { $lte: new Date(checkOut) }, checkOut: { $gte: new Date(checkIn) } }
      ]
    });
    
    if (existingBooking) {
      return res.status(400).json({ error: 'Room not available for selected dates' });
    }
    
    // Calculate total amount
    const hotel = await Hotel.findById(hotelId);
    const room = hotel.rooms.id(roomId);
    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    const totalAmount = room.price * nights;
    
    const booking = new Booking({
      hotelId,
      roomId,
      guestDetails,
      checkIn,
      checkOut,
      totalAmount
    });
    
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get booking by ID
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('hotelId');
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
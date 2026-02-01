const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true },
  type: { type: String, required: true }, // Single, Double, Suite
  price: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true },
  amenities: [String]
});

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  description: String,
  images: [String],
  rooms: [roomSchema],
  contact: {
    phone: String,
    email: String,
    address: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);
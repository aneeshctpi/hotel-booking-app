// Utility functions for booking management
export const getBookedDates = (roomId, hotelId) => {
  const allBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
  const roomBookings = allBookings.filter(booking => 
    parseInt(booking.roomId) === parseInt(roomId) && 
    parseInt(booking.hotelId) === parseInt(hotelId) &&
    (booking.status === 'Confirmed' || booking.status === 'Checked-in')
  );
  
  const bookedDates = [];
  roomBookings.forEach(booking => {
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    
    for (let d = new Date(checkIn); d < checkOut; d.setDate(d.getDate() + 1)) {
      bookedDates.push(d.toISOString().split('T')[0]);
    }
  });
  
  return bookedDates;
};

export const isDateRangeAvailable = (roomId, hotelId, checkIn, checkOut, checkInTime = '00:00', checkOutTime = '23:59') => {
  const allBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
  const roomBookings = allBookings.filter(booking => 
    parseInt(booking.roomId) === parseInt(roomId) && 
    parseInt(booking.hotelId) === parseInt(hotelId) &&
    (booking.status === 'Confirmed' || booking.status === 'Checked-in')
  );
  
  const newCheckIn = new Date(`${checkIn}T${checkInTime}`);
  const newCheckOut = new Date(`${checkOut}T${checkOutTime}`);
  
  for (const booking of roomBookings) {
    const existingCheckIn = new Date(`${booking.checkIn}T${booking.checkInTime || '00:00'}`);
    const existingCheckOut = new Date(`${booking.checkOut}T${booking.checkOutTime || '23:59'}`);
    
    // Check for time overlap
    if (newCheckIn < existingCheckOut && newCheckOut > existingCheckIn) {
      return false; // Overlap detected
    }
  }
  
  return true; // No overlap, available
};

export const getAvailableDates = (roomId, hotelId, daysAhead = 90) => {
  const bookedDates = getBookedDates(roomId, hotelId);
  const availableDates = [];
  const today = new Date();
  
  for (let i = 0; i < daysAhead; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    if (!bookedDates.includes(dateStr)) {
      availableDates.push(dateStr);
    }
  }
  
  return availableDates;
};

export const formatTime12Hour = (time24) => {
  if (!time24) return '';
  const [hours, minutes] = time24.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

export const getMinimumCheckInDate = () => {
  const now = new Date();
  const minimumCheckIn = new Date(now.getTime() + (12 * 60 * 60 * 1000)); // Add 12 hours
  return minimumCheckIn.toISOString().split('T')[0];
};

export const getMinimumCheckInDateTime = () => {
  const now = new Date();
  const minimumCheckIn = new Date(now.getTime() + (12 * 60 * 60 * 1000)); // Add 12 hours
  return minimumCheckIn.toISOString().slice(0, 16); // YYYY-MM-DDTHH:MM format
};

export const getMinimumCheckInTime = (selectedDate) => {
  const now = new Date();
  const minimumDateTime = new Date(now.getTime() + (12 * 60 * 60 * 1000));
  const selectedDateObj = new Date(selectedDate);
  
  // If selected date is same as minimum date, return the minimum time
  if (selectedDate === minimumDateTime.toISOString().split('T')[0]) {
    const hours = minimumDateTime.getHours().toString().padStart(2, '0');
    const minutes = minimumDateTime.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }
  
  // If selected date is after minimum date, any time is allowed
  return '00:00';
};

export const validateMinimumCheckInTime = (checkInDate, checkInTime) => {
  if (!checkInDate || !checkInTime) return true;
  
  const checkInDateTime = new Date(`${checkInDate}T${checkInTime}`);
  const minimumDateTime = new Date(Date.now() + (12 * 60 * 60 * 1000));
  
  return checkInDateTime >= minimumDateTime;
};

# 🏨 Premium Hotel Booking System

A comprehensive hotel booking and management system built with React.js, featuring separate portals for customers, administrators, and reception staff.

## ✨ Features

### 🌟 Customer Portal
- **Hotel Discovery**: Browse luxury hotels across India with photo galleries
- **Advanced Booking**: Real-time availability checking with 12-hour minimum booking
- **User Authentication**: Google Sign-In integration
- **Booking Management**: View and manage reservations
- **Responsive Design**: Luxurious UI with professional styling

### 🏢 Admin Portal
- **Hotel Management**: Add, edit, and delete hotels with image galleries
- **Booking Oversight**: Monitor all customer bookings
- **Reception Management**: Create and manage reception staff accounts
- **Analytics Dashboard**: Revenue, occupancy, and booking reports
- **Housekeeping**: Room status management

### 🏨 Reception Portal
- **Hotel-Specific Access**: Each reception user assigned to specific hotel
- **Direct Bookings**: Create walk-in bookings for guests
- **Room Management**: Update room status and availability
- **Guest Services**: Handle check-in/check-out processes

## 🚀 Technology Stack

- **Frontend**: React.js with React Router
- **Styling**: Custom CSS with luxurious gradients and animations
- **Authentication**: localStorage-based session management
- **Data Storage**: Browser localStorage (demo purposes)
- **Image Handling**: Unsplash integration for hotel photos

## 📁 Project Structure

```
hotel-booking-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── data/           # Database and utilities
│   │   └── utils/          # Helper functions
├── server/                 # Backend (future expansion)
└── shared/                 # Shared utilities
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hotel-booking-app.git
   cd hotel-booking-app
   ```

2. **Install dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Access the application**
   - Open http://localhost:3000 in your browser

## 🎯 Usage

### Customer Access
1. Visit the homepage
2. Click "Login / Sign Up" to authenticate
3. Browse hotels and select your preferred accommodation
4. Complete booking with guest details

### Admin Access
1. Navigate to `/admin/login`
2. Use admin credentials to access the management system
3. Manage hotels, bookings, and reception staff

### Reception Access
1. Navigate to `/reception/login`
2. Use reception credentials (created by admin)
3. Handle hotel-specific operations and guest services

## 🏨 Sample Hotels

The system includes 12 pre-configured luxury hotels:
- **Maharaja Palace** - Jaipur, Rajasthan
- **Goa Beach Paradise** - Goa
- **Udaipur Lake Palace** - Udaipur, Rajasthan
- **Kerala Backwater Resort** - Alleppey, Kerala
- And 8 more across India...

## 🎨 Design Features

- **Luxurious Headers**: Purple gradient backgrounds with glass-morphism effects
- **Professional Typography**: Carefully crafted text hierarchy
- **Responsive Layout**: Works seamlessly across devices
- **Interactive Elements**: Smooth hover animations and transitions
- **Photo Galleries**: Hotel image showcases with modal viewing

## 🔧 Key Components

- **Hotel Database**: Centralized data management
- **Booking System**: Real-time availability and validation
- **User Management**: Multi-role authentication system
- **Image Galleries**: Professional photo presentation
- **Analytics Dashboard**: Business intelligence features

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices

## 🚀 Future Enhancements

- Backend API integration
- Payment gateway integration
- Email notifications
- Advanced reporting
- Multi-language support
- Mobile app development

## 👨‍💻 Developer

Built with ❤️ by Aneesh Kurian

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Note**: This is a demonstration application using localStorage for data persistence. For production use, integrate with a proper backend database and authentication system.

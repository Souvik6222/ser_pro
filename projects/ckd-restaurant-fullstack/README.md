# 🍽️ CKD Restaurant App - Full Stack Application

A modern, full-stack restaurant food ordering application built with React, Tailwind CSS, Node.js, and Express.js. This project extends the original HTML/CSS/JS version with advanced features including user authentication, real-time order tracking, payment integration, and admin dashboard.

## 🚀 Features

### 🎨 Frontend (React + Tailwind CSS)
- **Modern UI/UX**: Beautiful, responsive design with smooth animations using Framer Motion
- **Multi-page Application**: 8+ fully functional pages with React Router
- **State Management**: Zustand for efficient global state management
- **Real-time Updates**: Socket.IO integration for live order tracking
- **Authentication**: Complete login/register system with protected routes
- **Shopping Cart**: Advanced cart management with persistent storage
- **Payment Integration**: Mock payment system with multiple payment methods
- **Admin Dashboard**: Comprehensive admin panel with analytics

### 🔧 Backend (Node.js + Express.js)
- **RESTful API**: Complete API with 6 main route modules
- **Authentication**: JWT-based authentication with role-based access control
- **Real-time Communication**: Socket.IO for live updates
- **Payment Processing**: Mock payment gateway integration
- **Order Management**: Complete order lifecycle management
- **Admin Features**: Dashboard analytics and management tools
- **Security**: Helmet, rate limiting, and input validation

### 📱 Pages & Components

#### User Pages
1. **Splash Screen** - Animated welcome screen with CKD branding
2. **Home Page** - Food menu with categories, search, and favorites
3. **Detail Page** - Individual food item details with reviews and nutrition info
4. **Login Page** - User authentication with demo credentials
5. **Register Page** - User registration with validation
6. **Profile Page** - User profile management and statistics
7. **Checkout Page** - Complete checkout flow with address and payment selection
8. **Orders Page** - Order history with tracking and reorder functionality

#### Admin Pages
9. **Admin Dashboard** - Analytics, order management, and system overview

#### Reusable Components
- **StatusBar** - Mobile-style status bar with real-time clock
- **FoodCard** - Interactive food item cards with animations
- **CartSummary** - Floating cart summary with navigation
- **ProtectedRoute** - Route protection for authenticated users

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework with custom design system
- **Framer Motion** - Smooth animations and transitions
- **React Router DOM** - Client-side routing
- **Zustand** - Lightweight state management
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful toast notifications
- **Lucide React** - Modern icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation and sanitization
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API rate limiting protection

## 📁 Project Structure

```
ckd-restaurant-app/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── StatusBar.jsx
│   │   │   ├── FoodCard.jsx
│   │   │   ├── CartSummary.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── SplashScreen.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── DetailPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrdersPage.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── store/           # State management
│   │   │   └── useStore.js
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # App entry point
│   │   └── index.css        # Global styles
│   ├── package.json         # Frontend dependencies
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── postcss.config.js    # PostCSS configuration
├── backend/                 # Node.js backend application
│   ├── routes/              # API route modules
│   │   ├── auth.js          # Authentication routes
│   │   ├── food.js          # Food item routes
│   │   ├── orders.js        # Order management routes
│   │   ├── users.js         # User management routes
│   │   ├── admin.js         # Admin routes
│   │   └── payment.js       # Payment processing routes
│   ├── server.js            # Main server file
│   ├── package.json         # Backend dependencies
│   └── .env                 # Environment variables
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ckd-restaurant-app
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   ```bash
   cd ../backend
   # Copy and configure environment variables
   cp .env.example .env
   # Edit .env file with your configurations
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   # Server runs on http://localhost:5000
   ```

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   # Frontend runs on http://localhost:3000
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

## 🔐 Authentication

### Demo Credentials
- **Regular User**: `user@demo.com` / `password123`
- **Admin User**: `admin@ckd.com` / `admin123`

### Features
- JWT-based authentication
- Role-based access control (user/admin)
- Protected routes
- Persistent login sessions
- Password hashing with bcrypt

## 🛒 Core Functionality

### Food Ordering System
- Browse menu with categories and search
- Add items to cart with quantity selection
- Favorite items management
- Real-time cart updates
- Checkout with address and payment selection

### Order Management
- Complete order lifecycle tracking
- Real-time status updates via Socket.IO
- Order history with reorder functionality
- Rating and review system
- Admin order management

### Payment System
- Multiple payment methods (Card, UPI, Cash on Delivery)
- Mock payment processing
- Payment history tracking
- Refund processing (admin)

### Admin Dashboard
- Sales analytics and reporting
- Order management and tracking
- Customer management
- Menu item management
- Real-time statistics

## 🎨 Design System

### Color Palette
- **Primary Green**: #22c55e (CKD brand color)
- **Accent Red**: #ef4444 (favorites, alerts)
- **Background**: #f8f9fa (light gray)
- **Text**: #333 (dark), #666 (medium), #fff (light)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800
- **Responsive sizing** for different screen sizes

### Components
- **Cards**: Rounded corners (12-20px), subtle shadows
- **Buttons**: Primary, secondary, and icon variants
- **Inputs**: Consistent styling with focus states
- **Animations**: Smooth transitions with Framer Motion

## 📱 Mobile-First Design

- **Responsive Layout**: Optimized for mobile devices
- **Touch-Friendly**: Minimum 44px touch targets
- **Status Bar**: Mobile-style status bar simulation
- **Gestures**: Swipe detection and touch interactions
- **Performance**: Optimized images and lazy loading

## 🔧 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile
- `PUT /change-password` - Change password
- `POST /logout` - User logout

### Food Items (`/api/food`)
- `GET /` - Get all food items (with filters)
- `GET /:id` - Get single food item
- `GET /categories/list` - Get food categories
- `POST /:id/review` - Add food review
- `GET /:id/reviews` - Get food reviews

### Orders (`/api/orders`)
- `POST /` - Create new order
- `GET /` - Get user orders
- `GET /:id` - Get single order
- `PUT /:id/status` - Update order status (admin)
- `PUT /:id/cancel` - Cancel order
- `POST /:id/rate` - Rate order
- `GET /:id/track` - Get order tracking info

### Users (`/api/users`)
- `GET /favorites` - Get user favorites
- `POST /favorites/:foodId` - Toggle favorite
- `GET /addresses` - Get user addresses
- `POST /addresses` - Add new address
- `PUT /addresses/:id` - Update address
- `DELETE /addresses/:id` - Delete address
- `GET /stats` - Get user statistics
- `GET /notifications` - Get notifications

### Admin (`/api/admin`)
- `GET /dashboard` - Get dashboard statistics
- `GET /orders` - Get all orders (admin)
- `GET /customers` - Get all customers
- `POST /menu` - Add menu item
- `PUT /menu/:id` - Update menu item
- `DELETE /menu/:id` - Delete menu item
- `GET /analytics` - Get sales analytics

### Payment (`/api/payment`)
- `POST /create-intent` - Create payment intent
- `POST /confirm` - Confirm payment
- `GET /methods` - Get payment methods
- `POST /methods` - Add payment method
- `GET /history` - Get payment history
- `POST /:id/refund` - Process refund (admin)

## 🔄 Real-time Features

### Socket.IO Events
- **Connection Management**: User room joining
- **Order Updates**: Real-time order status changes
- **Notifications**: Live notification delivery
- **Admin Updates**: Real-time dashboard updates

## 🚀 Deployment

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy dist/ folder to your hosting service
```

### Backend Deployment
```bash
cd backend
npm start
# Deploy to your server with PM2 or similar process manager
```

### Environment Variables
```env
# Server Configuration
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com

# Database (when using real database)
MONGODB_URI=mongodb://localhost:27017/ckd-restaurant

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Payment Configuration
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_publishable_key
```

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm run test
```

### Backend Testing
```bash
cd backend
npm run test
```

## 📈 Performance Optimizations

- **Code Splitting**: React lazy loading for pages
- **Image Optimization**: WebP format with fallbacks
- **Caching**: Browser caching for static assets
- **Minification**: Production build optimization
- **Lazy Loading**: Components and images loaded on demand

## 🔒 Security Features

- **Input Validation**: Express Validator for all inputs
- **Rate Limiting**: API rate limiting protection
- **CORS**: Configured cross-origin resource sharing
- **Helmet**: Security headers middleware
- **JWT**: Secure token-based authentication
- **Password Hashing**: bcrypt for password security

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Original Figma design provided by user
- **Icons**: Lucide React icon library
- **Images**: Unsplash for high-quality food photography
- **Fonts**: Google Fonts (Poppins family)
- **Animation**: Framer Motion for smooth animations

## 📞 Support

For support, email support@ckd.com or create an issue in the repository.

---

**Built with ❤️ for CKD Restaurant by the development team**

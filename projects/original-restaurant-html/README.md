# CKD Restaurant App

A modern, responsive restaurant food ordering app built with HTML, CSS, and JavaScript. This app replicates the mobile design from the provided Figma mockup with three fully functional pages.

## 🚀 Features

### 📱 Three Main Pages
1. **Splash Screen** - Welcome page with CKD branding and call-to-action
2. **Home/Menu Page** - Browse food items with categories and favorites
3. **Detail Page** - View detailed food information, recipes, and location

### ✨ Interactive Features
- **Navigation**: Smooth transitions between pages
- **Add to Cart**: Functional cart system with real-time updates
- **Favorites**: Toggle favorite items with heart icons
- **Categories**: Interactive category tabs
- **Real-time Clock**: Live time display in status bar
- **Notifications**: User feedback for actions
- **Touch Gestures**: Mobile-friendly swipe detection
- **Keyboard Navigation**: Accessibility support

### 🎨 Design Features
- **Exact Figma Match**: Pixel-perfect recreation of the design
- **Mobile-First**: Optimized for mobile devices
- **Smooth Animations**: CSS transitions and keyframe animations
- **Modern UI**: Clean, contemporary design with proper spacing
- **Responsive**: Adapts to different screen sizes

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Grid, Flexbox, and animations
- **JavaScript ES6+**: Interactive functionality and DOM manipulation
- **Font Awesome**: Icons for UI elements
- **Google Fonts**: Poppins font family
- **Unsplash API**: High-quality food images

## 📁 Project Structure

```
resturent_pro/
├── index.html          # Main HTML file with all three pages
├── styles.css          # Complete CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Enjoy** the fully functional restaurant app!

No build process or dependencies required - it's ready to run!

## 📱 Pages Overview

### 1. Splash Screen
- Green gradient background with animated elements
- CKD logo and branding
- "Get a meal" call-to-action button
- Auto-navigation option (currently disabled)

### 2. Home/Menu Page
- Work Place location header
- Category navigation tabs
- Food grid with 4 items:
  - Tandoori Chicken (₹285)
  - Chicken Lollipop (₹330)
  - Paneer Masala (₹200) - with 40% OFF badge
  - Pav Bhaji (₹100)
- Interactive add buttons and favorites
- Cart summary at bottom

### 3. Detail Page
- Large food image display
- Food name and pricing
- Quantity controls
- Recipe description
- Location and delivery time info
- Back navigation to home

## 🎯 Interactive Elements

### Cart System
- Add items to cart with + buttons
- Real-time cart count and total updates
- Persistent cart state across pages

### Favorites
- Toggle heart icons (filled/outline)
- Visual feedback for user preferences

### Navigation
- Smooth page transitions
- Back button functionality
- Category tab switching

### Notifications
- Success messages for cart additions
- Animated notification popups

## 🎨 Design Details

### Color Scheme
- **Primary Green**: #4CAF50
- **Background**: #f8f9fa
- **Text**: #333 (dark), #666 (medium), #fff (light)
- **Accent Red**: #ff4757 (favorites, discounts)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive sizing** for different screen sizes

### Layout
- **Mobile-first** responsive design
- **CSS Grid** for food item layout
- **Flexbox** for component alignment
- **Border radius**: Consistent 10-20px rounded corners

## 📱 Mobile Optimization

- Touch-friendly button sizes (minimum 44px)
- Swipe gesture detection
- Responsive grid layout
- Optimized images with proper aspect ratios
- Status bar simulation for mobile feel

## 🔧 Customization

### Adding New Food Items
1. Add item data to `foodData` object in `script.js`
2. Add corresponding HTML in the food grid
3. Update images and pricing as needed

### Styling Changes
- Modify colors in `styles.css`
- Adjust spacing and sizing variables
- Update animations and transitions

### Functionality Extensions
- Add user authentication
- Implement real cart persistence
- Add payment integration
- Connect to backend API

## 🌟 Future Enhancements

- [ ] User login/registration
- [ ] Real-time order tracking
- [ ] Payment gateway integration
- [ ] Restaurant location finder
- [ ] Order history
- [ ] Push notifications
- [ ] Social sharing features

## 📞 Support

For any questions or issues, please refer to the code comments or create an issue in the project repository.

---

**Built with ❤️ for CKD Restaurant**

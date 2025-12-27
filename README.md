# ShopFlow - Modern E-commerce Store

A beautiful, fully-functional e-commerce website built with React, featuring authentication, shopping cart, and product management.

## Features

### 🛍️ Shopping Experience
- Browse products by category
- Search and filter products
- Product detail pages with image galleries
- Related products recommendations
- Responsive product grid layouts

### 🛒 Shopping Cart
- Add/remove items with smooth animations
- Quantity management with validation
- Persistent cart state using localStorage
- Cart total calculations
- Slide-out cart sidebar

### 🔐 Authentication System
- User registration and login
- Protected routes for cart and profile
- JWT token-based authentication
- Form validation and error handling
- Demo accounts for testing

### 🎨 Modern Design
- Clean, minimalist aesthetic
- Smooth animations and transitions
- Mobile-responsive design
- Accessibility-focused UI
- Loading states and skeleton screens

### 🛠️ Technical Features
- React 18 with Hooks
- React Router v6 for navigation
- Context API for state management
- Axios for API calls
- Tailwind CSS for styling
- Toast notifications

## Demo Accounts

Use these credentials to test the authentication system:

**User Account:**
- Email: `user@example.com`
- Password: `password123`

**Demo Account:**
- Email: `demo@demo.com`
- Password: `demo123`

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-ecommerce-store
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Auth/           # Authentication components
│   ├── Cart/           # Shopping cart components
│   ├── Layout/         # Header, Footer, Layout
│   ├── Products/       # Product-related components
│   └── UI/             # Generic UI components
├── pages/              # Page components
├── context/            # React Context providers
├── hooks/              # Custom React hooks
├── services/           # API services
├── utils/              # Utility functions and constants
└── styles/             # Global styles
```

## Key Technologies

- **React 18** - UI framework
- **React Router v6** - Routing and navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first styling
- **React Hot Toast** - Toast notifications
- **Splide.js** - Carousel components
- **Typed.js** - Text animations
- **Lucide React** - Icon library

## API Integration

The application uses the FakeStore API for product data:
- Base URL: `https://fakestoreapi.com`
- Endpoints: products, categories, users, carts
- No API key required

## Features in Detail

### Product Management
- Fetch products from FakeStore API
- Category-based filtering
- Search functionality
- Sort by price, rating, name
- Product detail views with ratings

### Cart Functionality
- Add items with quantity
- Update quantities
- Remove items
- Calculate totals
- Persistent storage
- Smooth animations

### User Authentication
- Registration with validation
- Login with JWT tokens
- Protected routes
- User profile management
- Session persistence

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Accessible navigation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- Lazy loading images
- Optimized bundle size
- Efficient re-rendering
- Smooth animations
- Fast API calls

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
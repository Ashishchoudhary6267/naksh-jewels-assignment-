# Naksh Jewels - E-commerce Platform

A modern, full-stack e-commerce application for a luxury jewelry store built with React and Node.js.

## 🎯 Project Overview

This project is a complete e-commerce solution featuring a beautiful jewelry collection with advanced search, filtering, and shopping cart functionality. The application demonstrates modern web development practices with a responsive design and real-time API integration.

## ✨ Features

### Frontend Features
- **Responsive Design**: Mobile-first approach with modern UI/UX
- **Product Catalog**: 9 curated jewelry products across multiple categories
- **Advanced Search**: Real-time product search by name and description
- **Category Filtering**: Filter products by jewelry type (rings, necklaces, earrings, etc.)
- **Price Range Filtering**: Set minimum and maximum price filters
- **Product Details**: Individual product pages with full descriptions
- **Shopping Cart**: Add, remove, and update item quantities
- **Real-time Updates**: Live cart count and instant filtering results
- **Smooth Animations**: Professional hover effects and transitions

### Backend Features
- **RESTful API**: Complete product and cart management endpoints
- **Filtering & Search**: Server-side filtering with query parameters
- **Data Persistence**: In-memory cart storage with full CRUD operations
- **Error Handling**: Comprehensive error responses and validation

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **CSS-in-JS** - Inline styling for component-specific styles

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Git

### Run with Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd naksh-jewels-assignment
   ```

2. **Start the application**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

### Local Development

#### Backend Setup
```bash
cd backend
npm install
npm start
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📱 Usage

### Browsing Products
- **Home Page**: View all jewelry products in a responsive grid
- **Search**: Use the search bar to find products by name or description
- **Filter**: Apply category and price filters using the filter panel
- **Product Details**: Click any product card to view detailed information

### Shopping Cart
- **Add to Cart**: Click "Add to Cart" on any product
- **View Cart**: Click "Cart" in the navigation (shows item count)
- **Manage Cart**: Update quantities or remove items in the cart page
- **Cart Summary**: View subtotal and proceed to checkout

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products (with optional filtering)
  - Query parameters: `category`, `search`, `minPrice`, `maxPrice`
- `GET /api/products/:id` - Get single product by ID
- `GET /api/products/categories` - Get all available categories

### Shopping Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Add item to cart (body: `{ productId, quantity }`)
- `PUT /api/cart/:productId` - Update item quantity (body: `{ quantity }`)
- `DELETE /api/cart/:productId` - Remove item from cart

### Examples
```bash
# Get all products
curl http://localhost:5000/api/products

# Search for rings
curl "http://localhost:5000/api/products?search=ring"

# Filter by price range
curl "http://localhost:5000/api/products?minPrice=500&maxPrice=1000"

# Add item to cart
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 1}'
```

## 📁 Project Structure

```
naksh-jewels-assignment/
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.jsx       # Navigation component
│   │   │   ├── ProductCard.jsx  # Product display card
│   │   │   └── SearchFilter.jsx # Search and filter controls
│   │   ├── pages/               # Page components
│   │   │   ├── ProductList.jsx  # Main product catalog
│   │   │   ├── ProductDetail.jsx # Individual product page
│   │   │   └── Cart.jsx         # Shopping cart page
│   │   ├── context/             # React context providers
│   │   │   └── CartContext.jsx  # Cart state management
│   │   ├── services/            # API service functions
│   │   │   └── api.js           # API client
│   │   ├── App.jsx              # Main application component
│   │   ├── main.jsx             # Application entry point
│   │   └── index.css            # Global styles
│   ├── public/                  # Static assets
│   ├── package.json             # Frontend dependencies
│   ├── vite.config.js           # Vite configuration
│   ├── Dockerfile               # Frontend container config
│   └── .env.example             # Environment variables template
├── backend/
│   ├── routes/                  # API route handlers
│   │   ├── productRoutes.js     # Product API endpoints
│   │   └── cartRoutes.js        # Cart API endpoints
│   ├── middleware/              # Express middleware
│   │   └── validate.js          # Request validation
│   ├── server.js                # Express server setup
│   ├── package.json             # Backend dependencies
│   ├── Dockerfile               # Backend container config
│   └── .env.example             # Environment variables template
├── docker-compose.yml           # Multi-container setup
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## 🔧 Development

### Available Scripts

#### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

#### Backend
```bash
npm start        # Start production server
```

### Environment Variables

Create `.env` files in both `frontend/` and `backend/` directories:

**Frontend (.env)**
```
VITE_BACKEND_URL=http://localhost:5000
```

**Backend (.env)**
```
PORT=5000
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Products load correctly
- [ ] Search functionality works
- [ ] Category filtering works
- [ ] Price filtering works (min and max)
- [ ] Product details page loads
- [ ] Add to cart functionality works
- [ ] Cart updates in real-time
- [ ] Quantity updates work
- [ ] Remove from cart works
- [ ] Responsive design on mobile

### API Testing
```bash
# Test all endpoints
curl http://localhost:5000/api/products
curl http://localhost:5000/api/cart
```

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run in production
docker-compose up --build -d

# Scale services if needed
docker-compose up --scale frontend=3 --scale backend=2
```

### Environment Setup
1. Configure production environment variables
2. Set up reverse proxy (nginx)
3. Configure SSL certificates
4. Set up monitoring and logging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the Naksh Jewels internship assignment.

## 👥 Author

Built as part of the Naksh Jewels React & Node.js internship program.

---

**Happy Shopping! 💎✨**

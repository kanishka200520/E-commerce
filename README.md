# ShopEasy - E-commerce Website

A modern, fully-functional e-commerce website built with React. Features include product browsing, shopping cart, user authentication, and a complete checkout process.

## 🚀 Features

- **Home Page**: Hero section, category showcase, and featured products
- **Product Catalog**: Browse all products with filtering and sorting options
- **Product Details**: Detailed product view with related products
- **Shopping Cart**: Add/remove items, update quantities, view totals
- **Checkout Process**: Complete order form with shipping and payment info
- **User Authentication**: Login/Register system with profile management
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional design with smooth animations

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **React Router** - Client-side routing
- **Context API** - State management
- **CSS3** - Styling with responsive design
- **HTML5** - Semantic markup

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   Navigate to `http://localhost:3000`

## 🎯 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js       # Navigation bar
│   ├── Footer.js       # Footer component
│   └── ProductCard.js  # Product display card
├── context/            # React Context for state management
│   ├── AuthContext.js  # User authentication state
│   └── CartContext.js  # Shopping cart state
├── data/               # Static data files
│   └── products.js     # Product catalog data
├── pages/              # Main application pages
│   ├── Home.js         # Landing page
│   ├── Products.js     # Product catalog
│   ├── ProductDetail.js # Individual product page
│   ├── Cart.js         # Shopping cart
│   ├── Checkout.js     # Order checkout
│   ├── Login.js        # User login
│   ├── Register.js     # User registration
│   └── Profile.js      # User profile
├── App.js              # Main app component with routing
├── index.js            # Application entry point
└── index.css           # Global styles
```

## 🎨 Key Features Explained

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent cart state
- Total calculations with tax

### User Authentication
- Login/Register forms
- Protected routes
- User profile management
- Session persistence

### Product Management
- Product filtering by category
- Search functionality
- Price and rating sorting
- Stock status tracking

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🚀 Getting Started

1. **Browse Products**: Visit the home page to see featured products
2. **Search & Filter**: Use the products page to find specific items
3. **Add to Cart**: Click "Add to Cart" on any product
4. **Manage Cart**: View cart to update quantities or remove items
5. **Checkout**: Complete the checkout process (demo mode)
6. **User Account**: Register/login to access profile features

## 🎭 Demo Features

- **Mock Data**: All products are sample data with placeholder images
- **Local Storage**: User sessions and cart persist in browser
- **Simulated Payments**: Checkout process is for demonstration only
- **No Backend**: All data is stored locally in the browser

## 📱 Mobile Support

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Customization

### Adding New Products
Edit `src/data/products.js` to add new products:
```javascript
{
  id: 9,
  name: "New Product",
  price: 99.99,
  image: "image-url",
  description: "Product description",
  category: "Category",
  inStock: true,
  rating: 4.5,
  reviews: 100
}
```

### Styling
- Global styles: `src/index.css`
- Component-specific styles: Inline styles in components
- Color scheme: Customize CSS variables for branding

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy Shopping! 🛒**

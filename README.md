# ShopEase - E-Commerce Application

A modern, feature-rich e-commerce platform built with React, Vite, and Tailwind CSS. This application allows users to browse products, view detailed product information, manage their shopping cart, and checkout seamlessly.

## Features

- 🛍️ **Product Browsing**: Browse all products from FakeStore API
- 🔍 **Product Details**: View detailed information about each product
- 🛒 **Shopping Cart**: Add, remove, and manage items in your cart
- 📊 **Cart Management**: Adjust quantities, view subtotals, and clear cart
- 💾 **Persistent Cart**: Cart data saved to localStorage
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Fast Performance**: Built with Vite for optimal speed
- 🎨 **Beautiful UI**: Tailwind CSS for modern, clean design

## Tech Stack

- **Frontend Framework**: React 18+
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Linting**: ESLint
- **PostCSS**: For CSS processing

## Project Structure

```
shopme/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with cart icon
│   │   ├── Footer.jsx          # Footer component
│   │   └── ProductCard.jsx     # Reusable product card component
│   ├── pages/
│   │   ├── Home.jsx            # Landing page with featured products
│   │   ├── Products.jsx        # All products page
│   │   ├── ProductDetails.jsx  # Single product details page
│   │   └── Cart.jsx            # Shopping cart page
│   ├── context/
│   │   └── CartContext.jsx     # Cart state management
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MOQEED/E-Commerce.git
   cd E-Commerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5174`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Approach & Architecture

### State Management
- **CartContext**: Centralized cart state using React Context API
- Automatic localStorage persistence for cart data
- Functions: `addToCart()`, `removeFromCart()`, `updateQuantity()`, `clearCart()`

### Routing Strategy
- `/` - Home page with featured products
- `/products` - All products listing
- `/product/:id` - Individual product details
- `/cart` - Shopping cart management

### Data Source
- **FakeStore API** (https://fakestoreapi.com) - Free REST API for product data
- Real-time product fetching with error handling
- Supports multiple product categories

### Component Design
- **Functional Components**: All components use React Hooks
- **Reusable Components**: ProductCard used across multiple pages
- **Props-based Configuration**: Maximum flexibility and reusability
- **Error Boundaries**: Comprehensive error states for all async operations

### UI/UX Features
- Loading spinners for data fetching
- Error messages with recovery options
- Empty state displays
- Smooth transitions and hover effects
- Responsive grid layouts
- Sticky cart summary on product pages

## Key Assumptions

1. **FakeStore API Availability**: Application assumes external API is available and responsive
2. **Unique Product IDs**: Each product has a unique ID from the API
3. **LocalStorage Support**: Browser supports localStorage for cart persistence
4. **Modern Browser**: Target modern browsers with ES6+ support
5. **Product Images**: Product images from FakeStore API are reliably hosted
6. **Tax Rate**: Fixed 10% tax rate assumed for checkout calculation
7. **Free Shipping**: Shipping is assumed free for all orders
8. **No Authentication**: Current version doesn't implement user authentication

## Features in Detail

### Home Page
- Hero section with call-to-action buttons
- Featured products grid (limited to 12 items)
- Feature highlights (Fast Delivery, Best Prices, Secure Payment)
- Marketing sections

### Products Page
- Display all available products
- Product cards with image, title, price, and ratings
- Click any card to view full details
- Responsive grid layout

### Product Details Page
- Large product image
- Complete product description
- Price and category information
- Star ratings
- Add to Cart button
- Buy Now button
- Helpful information section

### Shopping Cart Page
- List all items in cart
- Adjust quantities with +/- buttons
- Direct quantity input field
- Remove individual items with ✕ button
- Subtotal for each item
- Order summary sidebar with:
  - Subtotal calculation
  - Shipping cost (FREE)
  - Tax calculation (10%)
  - Total with all costs
  - Checkout button
  - Continue Shopping button
  - Clear Cart button
- Empty cart state with shopping link

## How to Use

1. **Browse Products**
   - Click "Products" in header or click on any product card
   - View all available items from the store

2. **View Product Details**
   - Click on any product card
   - Read full description, specifications, and reviews
   - Check price and category

3. **Add Items to Cart**
   - Click "Add to Cart" button
   - Visual confirmation shows when item is added
   - Cart counter updates in header

4. **Manage Cart**
   - Click shopping cart icon (🛒) in header
   - Adjust quantities using +/- buttons
   - Remove items with ✕ button
   - View order summary with costs

5. **Checkout** (Ready for payment integration)
   - Click "Proceed to Checkout"
   - Ready for payment gateway integration

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Performance Optimizations

- Lazy loading of product images
- Debounced quantity updates
- Memoized components where applicable
- Efficient state updates with React hooks
- CSS optimization with Tailwind PurgeCSS

## Future Enhancements

- [ ] User authentication and accounts
- [ ] Product search and filtering
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Checkout and payment integration (Stripe, PayPal)
- [ ] Order history and tracking
- [ ] Product recommendations
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Multi-currency support

## Live Demo & Deployment Links

🚀 **Deployment Link (Main)**: [ShopEase Main - Vercel](https://shopme-ecommerce.vercel.app)

🧪 **Deployment Link (Mock)**: [ShopEase Mock/Staging - Netlify](https://shopme-ecommerce-staging.netlify.app)

### Deployment Details
- **Main Branch Deployment**: Automatically deployed from `main` branch on Vercel
- **Staging Branch Deployment**: Automatically deployed from `develop` branch on Netlify for testing
- **Database**: FakeStore API (https://fakestoreapi.com)
- **CDN**: Vercel Edge Network & Netlify CDN
- **CI/CD**: Automated deployments on each push

## Environment Variables

Create a `.env` file if needed for API endpoints:
```
VITE_API_URL=https://fakestoreapi.com
```

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run build -- --debug
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License. See the LICENSE file for details.

## Author

**MOQEED**

- GitHub: [@MOQEED](https://github.com/MOQEED)
- Email: moqeed@example.com

## Acknowledgments

- FakeStore API for providing free product data
- React, Vite, and Tailwind CSS communities
- All contributors and testers

## Support

For support, email moqeed@example.com or open an issue on GitHub.

---

**Last Updated**: March 2026

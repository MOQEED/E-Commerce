import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-white hover:text-blue-100 transition">🛍️ ShopEase</h1>
          </Link>

          <nav className="hidden md:flex gap-8">
            <Link to="/" className="text-white hover:text-blue-100 font-medium transition">
              Home
            </Link>
            <Link to="/products" className="text-white hover:text-blue-100 font-medium transition">
              Products
            </Link>
          </nav>

          <Link to="/cart" className="relative group">
            <span className="text-3xl hover:scale-110 transition transform">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
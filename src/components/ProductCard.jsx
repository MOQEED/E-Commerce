import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
    >
      <div className="relative overflow-hidden bg-gray-100 h-48 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-contain group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          Sale
        </div>
      </div>

      <div className="p-4">
        <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 min-h-10">
          {product.title}
        </h2>

        <div className="flex items-center justify-between mb-3">
          <p className="text-2xl font-bold text-blue-600">${product.price}</p>
          <div className="flex items-center text-yellow-400">
            <span className="text-sm">★★★★★</span>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 ${
            isAdded
              ? "bg-green-500 text-white"
              : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
          }`}
        >
          {isAdded ? "✓ Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    console.log("Loading product with ID:", id);
    if (!id) {
      setError("No product ID provided");
      setLoading(false);
      return;
    }
    
    setLoading(true);
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        console.log("Product loaded successfully:", res.data);
        setProduct(res.data);
        setError(null);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setError("Unable to load product. Please try again.");
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-gray-50">
      <Header />

      <main className="flex-1 w-full">
        {loading && (
          <div className="w-full h-96 flex flex-col justify-center items-center bg-white">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg font-medium">Loading product details...</p>
          </div>
        )}

        {error && !loading && (
          <div className="w-full min-h-96 flex justify-center items-center bg-white p-4">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md border-2 border-red-200">
              <div className="text-5xl mb-4">⚠️</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Product Not Found</h2>
              <p className="text-gray-600 mb-6">{error}</p>
              <button
                onClick={() => navigate("/")}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold w-full"
              >
                ← Back to Home
              </button>
            </div>
          </div>
        )}

        {product && !loading && (
          <div className="w-full max-w-6xl mx-auto px-4 py-12">
            <button
              onClick={() => navigate("/")}
              className="mb-8 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2 text-lg"
            >
              ← Back to Products
            </button>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="flex items-center justify-center bg-gray-100 rounded-lg p-8 h-full min-h-96">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-80 object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <div className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                      Sale
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      {product.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 mb-6">
                      <div className="text-4xl font-bold text-blue-600">
                        ${product.price}
                      </div>
                      <div className="flex items-center text-yellow-400">
                        <span className="text-2xl">★★★★★</span>
                        <span className="text-gray-600 ml-2 text-sm">(4.8 - 324 reviews)</span>
                      </div>
                    </div>

                    <div className="mb-6 pb-6 border-b border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        Description
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">
                        Category
                      </h3>
                      <div className="inline-block bg-gray-200 text-gray-800 px-4 py-2 rounded-lg capitalize">
                        {product.category}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={handleAddToCart}
                      className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 text-lg ${
                        isAdded
                          ? "bg-green-500 text-white"
                          : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                      }`}
                    >
                      {isAdded ? "✓ Added to Cart" : "Add to Cart"}
                    </button>
                    <button className="w-full py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition text-lg">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Why Shop with Us?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                  <div className="text-4xl mb-3">🚚</div>
                  <h3 className="font-bold text-gray-800 mb-2 text-lg">Free Shipping</h3>
                  <p className="text-gray-600 text-sm">On orders over $50</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                  <div className="text-4xl mb-3">↩️</div>
                  <h3 className="font-bold text-gray-800 mb-2 text-lg">Easy Returns</h3>
                  <p className="text-gray-600 text-sm">30-day return policy</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                  <div className="text-4xl mb-3">🔒</div>
                  <h3 className="font-bold text-gray-800 mb-2 text-lg">Secure Payment</h3>
                  <p className="text-gray-600 text-sm">100% secure transactions</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

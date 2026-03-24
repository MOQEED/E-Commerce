import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        console.log("Products loaded:", res.data);
        setProducts(res.data);
        setError(null);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to load products");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto w-full px-4 py-12">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              All Products
            </h1>
            <p className="text-lg text-gray-600">
              Explore our entire collection of quality products
            </p>
            <div className="w-20 h-1 bg-blue-600 rounded mt-4"></div>
          </div>

          {loading && (
            <div className="flex flex-col justify-center items-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mb-4"></div>
              <p className="text-gray-600 text-lg font-medium">Loading products...</p>
            </div>
          )}

          {error && !loading && (
            <div className="flex justify-center items-center py-20">
              <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md border-2 border-red-200">
                <div className="text-5xl mb-4">⚠️</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Products</h2>
                <p className="text-gray-600 mb-6">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold w-full"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div>
              <p className="text-gray-600 mb-8 text-lg">
                Showing {products.length} products
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="flex justify-center items-center py-20">
              <div className="text-center">
                <div className="text-5xl mb-4">📦</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">No Products Found</h2>
                <p className="text-gray-600">Please try again later</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

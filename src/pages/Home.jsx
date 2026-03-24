import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products?limit=12")
      .then((res) => setProducts(res.data))
      .catch(() => console.log("Error fetching products"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            Welcome to ShopEase
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Discover amazing products at unbeatable prices
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition transform hover:scale-105">
              Shop Now
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-600 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center">
          <div className="text-4xl mb-4">🚚</div>
          <h3 className="text-lg font-bold mb-2">Fast Delivery</h3>
          <p className="text-gray-600">Get your orders delivered quickly to your door</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center">
          <div className="text-4xl mb-4">💰</div>
          <h3 className="text-lg font-bold mb-2">Best Prices</h3>
          <p className="text-gray-600">Competitive pricing on all our premium products</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h3 className="text-lg font-bold mb-2">Secure Payment</h3>
          <p className="text-gray-600">Your transactions are safe and secure</p>
        </div>
      </section>

      <section className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Featured Products
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded"></div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-blue-600 text-white py-12 px-4 mt-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to shop?</h2>
          <p className="text-blue-100 mb-6 text-lg">Join thousands of satisfied customers enjoying great deals</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition transform hover:scale-105">
            Start Shopping
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
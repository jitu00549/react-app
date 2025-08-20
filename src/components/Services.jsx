import { useEffect, useState } from "react";

export default function Services() {
  const [services, setServices] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch API Data
  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  // Add to cart
  const addToCart = (service) => {
    setCart([...cart, service]);
    alert(`${service.title} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Our Services
      </h1>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-48 object-contain p-4"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2 text-gray-700">
                {service.title.slice(0, 30)}...
              </h2>
              <p className="text-blue-600 font-bold text-xl mb-4">
                ₹{service.price}
              </p>
              <button
                onClick={() => addToCart(service)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div className="max-w-4xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4">🛒 Your Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-600">No items in cart</p>
        ) : (
          <ul className="space-y-2">
            {cart.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b pb-2"
              >
                <span>{item.title.slice(0, 25)}...</span>
                <span className="font-bold text-blue-600">₹{item.price}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

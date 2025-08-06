// src/pages/Home.jsx
import React from 'react';
import { useCartStore } from '../store/useCartStore';

const Home = () => {
  const { addToCart } = useCartStore();

  const products = [
    {
      id: 1,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 2,
      name: "Fashionable Jeans",
      price: 999,
      image: "/assets/jeans.jpg"
    },
    {
      id: 3,
      name: "Stylish Shoes",
      price: 1499,
      image: "/assets/shoes.jpg"
    }, 
    {
      id: 4,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 5,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 6,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 7,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 8,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 9,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 10,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 11,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 12,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 13,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 14,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },
    {
      id: 15,
      name: "Trendy T-Shirt",
      price: 499,
      image: "/assets/tshirt.jpg"
    },

  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Trending Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 shadow rounded">
            <img src={product.image} alt={product.name} className="w-full h-48 object-contain" />
            <h2 className="text-xl font-semibold mt-4">{product.name}</h2>
            <p className="text-gray-600">₹{product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

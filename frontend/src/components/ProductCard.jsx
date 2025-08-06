import React from 'react';

const ProductCard = ({ name, price, image }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
        <p className="text-pink-600 font-bold">{price}</p>
        <button className="mt-4 w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700 transition-colors">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;

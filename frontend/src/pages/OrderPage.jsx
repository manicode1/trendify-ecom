// frontend/pages/OrderPage.jsx
import React from "react";
import axios from "axios";

const OrderPage = ({ cartItems, clearCart }) => {
  const total = cartItems.reduce((acc, item) => acc + parseInt(item.price.replace("₹", "")), 0);

  const placeOrder = async () => {
    try {
      const userId = "user123"; // Replace with real user ID from auth
      const response = await axios.post("http://localhost:5000/api/orders/place", {
        userId,
        items: cartItems,
        totalAmount: total,
      });

      alert("Order placed successfully!");
      clearCart();
    } catch (err) {
      alert("Order failed");
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-8 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Review Your Order</h2>
      {cartItems.map((item, i) => (
        <div key={i} className="flex justify-between py-2 border-b">
          <span>{item.name}</span>
          <span>{item.price}</span>
        </div>
      ))}
      <div className="flex justify-between mt-4 font-semibold">
        <span>Total:</span>
        <span>₹{total}</span>
      </div>
      <button
        className="mt-6 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700"
        onClick={placeOrder}
      >
        Place Order
      </button>
    </div>
  );
};

export default OrderPage;

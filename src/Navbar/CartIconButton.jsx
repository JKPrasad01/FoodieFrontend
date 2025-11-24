import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function CartIconButton({ onClick }) {
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      onClick={onClick}
      className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
    >
      <FiShoppingCart size={22} className="text-gray-700 dark:text-gray-300" />

      {cartCount > 0 && (
        <span
          className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-semibold px-1.5 rounded-full"
        >
          {cartCount}
        </span>
      )}
    </button>
  );
}

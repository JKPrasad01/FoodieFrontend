import React from "react";
import { useCart } from "../context/CartContext";
import { FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function CartDropdown() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const navigate = useNavigate();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="absolute right-0 top-full mt-2 w-72 bg-white shadow-xl rounded-xl border p-3 z-50">

      <h3 className="text-lg font-semibold mb-2 flex justify-between">
        Cart
        {cartCount > 0 && (
          <span className="text-sm text-gray-500">({cartCount})</span>
        )}
      </h3>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-4">
          Your cart is empty
        </p>
      ) : (
        <>
          <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
            {cart.map((item) => (
              <div key={item.menuId} className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">{item.menuName}</p>
                  <p className="text-xs text-gray-500">
                    ₹{item.price} x {item.quantity}
                  </p>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => decreaseQty(item.menuId)}
                    className="px-2 rounded bg-gray-200 hover:bg-gray-300 text-sm"
                  >
                    -
                  </button>

                  <span className="text-sm">{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.menuId)}
                    className="px-2 rounded bg-gray-200 hover:bg-gray-300 text-sm"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.menuId)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-3 mt-3">
            <div className="flex justify-between font-semibold text-sm">
              <span>Total:</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

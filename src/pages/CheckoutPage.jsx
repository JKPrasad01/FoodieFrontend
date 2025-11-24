import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import apiClient from "../api/apiClient";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || "");
  const [contactNumber, setContactNumber] = useState(user?.contactNumber || "");
  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const validate = () => {
    if (!deliveryAddress.trim()) return "Delivery address is required";
    if (!/^\d{10}$/.test(contactNumber)) return "Contact number must be 10 digits";
    if (cart.length === 0) return "Cart is empty";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) return setError(validationError);

    setIsLoading(true);

    const orderData = {
      userId: user.userId,
      orderItemList: cart.map((item) => ({
        menuId: item.menuId,
        quantity: item.quantity,
      })),
      deliveryAddress,
      contactNumber,
      paymentStatus: paymentMethod === "credit-card" ? "PENDING" : "COMPLETED",
    };

    try {
      const response = await apiClient.post("/orders/create", orderData);

      clearCart();
      navigate("/success/payment", { state: { orderNumber: response.data.orderNumber } });
    } catch (err) {
      setError("Order failed. Try again.");
      navigate("/failed/payment");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Checkout</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <p>Total: ₹{cartTotal.toFixed(2)}</p>

          <input
            placeholder="Address"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
          />

          <input
            placeholder="Contact"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
          />

          <button disabled={isLoading}>
            {isLoading ? "Processing..." : "Confirm Payment"}
          </button>
        </form>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import SearchBar from "./SearchBar";
import CartIconButton from "./CartIconButton";
import ProfileMenu from "./ProfileMenu";
import { useAuth } from "../context/AuthContext";
import CartDropdown from "../pages/CartDropdown";
import Restaurant from "../pages/Restaurant";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const cartRef = useRef();

  // Close cart when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (cartRef.current && !cartRef.current.contains(e.target)) {
        setCartOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto h-16 flex items-center justify-between px-4 gap-4">
        <div
          className="border-none px-3 py-2 cursor-pointer hover:text-orange-500 hover:bg-gray-100 rounded-md"
          onClick={() => navigate("/restaurant")}
        >
          <span>Restaurants</span>
        </div>

        {/* CENTER - Search */}
        <div className="flex-1 flex justify-center">
          <SearchBar />
        </div>

        {/* CART */}
        <div className="relative" ref={cartRef}>
          <CartIconButton onClick={() => setCartOpen((prev) => !prev)} />
          {cartOpen && <CartDropdown />}
        </div>

        {/* PROFILE */}
        <ProfileMenu />
      </nav>
    </header>
  );
}

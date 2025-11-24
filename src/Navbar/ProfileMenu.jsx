import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PROFILE_MENU_ITEMS } from "./profileMenuConfig";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  const handleLogout = () => {
    logout();
  };

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="px-3 py-1 border rounded-full"
      >
        {user.username}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border shadow-lg rounded-lg">
          <button
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            onClick={() => handleNavigate(`/orderhistory/${user.userId}`)}
          >
            Order History
          </button>
          <button
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            onClick={() => handleNavigate("/user/profile")}
          >
            Profile
          </button>
          {user.roles.some((r) => r.role === "ADMIN") && (
            <button
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              onClick={() => handleNavigate("/restaurant/add")}
            >
              Add Restaurant
            </button>
          )}
          <hr />

          <button
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

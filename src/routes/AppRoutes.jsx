import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Home from "../pages/Home";
import Restaurant from "../pages/Restaurant";
import CheckoutPage from "../pages/CheckoutPage";
import SuccessPage from "../pages/SuccessPage";
import FailedPage from "../pages/FailedPage";
import UserPage from "../pages/UserPage";
import UserDetails from "../components/userDetails/UserDetails";
import Menu from "../pages/Menu";
import OrderHistory from "../pages/OrderHistory";
import ProtectedRoutes from "./ProtectedRoutes";
import AddRestaurant from "../pages/AddRestaurant";
import UserDashboard from "../pages/user/UserDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      {/* public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Signup />} />

      {/* prtected routes */}

      <Route
        path="/admin"
        element={
          <ProtectedRoutes role="ADMIN">
            <AdminDashboard />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoutes role="USER">
            <UserDashboard />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/restaurant"
        element={
          <ProtectedRoutes>
            <Restaurant />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/restaurant/add"
        element={
          <ProtectedRoutes role="ADMIN">
            <AddRestaurant />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/menu/:id"
        element={
          <ProtectedRoutes>
            <Menu />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/checkout"
        element={
          <ProtectedRoutes>
            <CheckoutPage />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/success/payment"
        element={
          <ProtectedRoutes>
            <SuccessPage />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/failed/payment"
        element={
          <ProtectedRoutes>
            <FailedPage />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/user/profile"
        element={
          <ProtectedRoutes>
            <UserPage />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/user/update"
        element={
          <ProtectedRoutes>
            <UserDetails />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/orderhistory/:id"
        element={
          <ProtectedRoutes>
            <OrderHistory />
          </ProtectedRoutes>
        }
      />
    </Routes>
  );
}

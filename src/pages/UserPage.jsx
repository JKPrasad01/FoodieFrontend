import React, { useEffect, useState } from "react";

import UserDetails from "../components/userDetails/UserDetails";
import apiClient from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

export default function UserPage({}) {
  
 const { user, updateUser } = useAuth();

  const handleUpdate = async (updatedUser) => {
    try {
      const res =await apiClient.put(
        `/user/update/${user.username}`,
        updatedUser
      );

      updateUser(res.data);
      alert("User updated!");
    } catch (e) {
      alert("failed to update user");
    }
  };
  if(!user) return <p>loading...</p>

  return <UserDetails user={user} onUpdate={handleUpdate} />;
}

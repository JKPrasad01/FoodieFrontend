
import React from "react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold text-red-600 mb-3">Access Denied</h1>
      <p className="text-gray-700 mb-5">
        You do not have permission to view this page.
      </p>
      <Link
        to="/"
        className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
      >
        Go Home
      </Link>
    </div>
  );
}

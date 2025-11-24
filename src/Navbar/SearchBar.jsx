import React, { useEffect, useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (onSearch) onSearch(query);
    }, 300);

    return () => clearTimeout(timeout);
  }, [query, onSearch]);

  const handleSearch = (e) => {
    setQuery(e.target.value);
  };
  return (
    <div className="w-full  max-w-sm relative">
      <input
        value={query}
        type="text"
        onChange={handleSearch}
        placeholder="search restaurants..."
        className="w-full border rounded-full px-4 py-2 text-sm outline-non focus:ring-2 focus:ring-orange-500"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
        🔍
      </span>
    </div>
  );
}

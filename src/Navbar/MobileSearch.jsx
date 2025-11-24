import { FiX, FiSearch } from "react-icons/fi";

export default function MobileSearch({ searchOpen, setSearchOpen, searchRef, searchQuery, setSearchQuery, onSubmit }) {
  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 md:hidden">
      <div ref={searchRef} className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-md p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Search</h3>
          <button onClick={() => setSearchOpen(false)} className="p-1">
            <FiX size={24} className="text-gray-700 dark:text-gray-300" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="flex">
          <input
            type="text"
            placeholder="Search restaurants, dishes..."
            className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-l-lg px-4 py-3 text-gray-900 dark:text-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-r-lg"
          >
            <FiSearch size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}

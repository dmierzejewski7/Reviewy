import { Link, useLocation } from "react-router-dom";

function Header({ query, setQuery }) {
    const location = useLocation();

  return (
    <div className="bg-indigo-900 w-full h-26 flex items-center rounded-t-2xl px-2 mb-6">
      <img
        src="/reviewy.png"
        alt="reviewy"
        className="h-24 w-32 object-contain m-2"
      />

      <Link
        className="bg-blue-600 border border-gray-300 border-t-2 rounded-xl p-3 text-gray-50 font-semibold m-2"
        to={"/"}
      >
        <button>Home</button>
      </Link>

      <Link
        className="bg-blue-600 border border-gray-300 border-t-2 rounded-xl p-3 text-gray-50 font-semibold m-2"
        to={"/AddReview"}
      >
        <button>Add</button>
      </Link>

      {/* pushes search bar to the right */}
      <div className="flex-1" />

      {/* Search bar (game title only) */}
      {location.pathname == "/" && <input
        type="text"
        placeholder="Search review by game title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="bg-blue-100/80 rounded-xl p-2 m-2 w-64 outline-none text-black"
      />}
    </div>
  );
}

export default Header;

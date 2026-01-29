import { Link } from "react-router-dom"

function Header() {
  return (
    <>
        <div className="bg-indigo-900 w-full h-26 flex items-center rounded-t-2xl">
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
        </div>
        
        
    </>
  );
}

export default Header;

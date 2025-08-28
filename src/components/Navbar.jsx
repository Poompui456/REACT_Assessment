import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-end bg-blue-200 p-4">
      <ul className="flex gap-6">
        <li>
          <Link to="/">
            <button className="px-4 py-2 bg-white shadow-md rounded">
              Home
            </button>
          </Link>
        </li>
        <li>
          <Link to="/owner">
            <button className="px-4 py-2 bg-white shadow-md rounded me-4">
              Owner
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

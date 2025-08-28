import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-20 text-white text-center">
        Generation Thailand <br /> React - Assessment
      </h1>
      <div className="flex gap-10">
        <Link to="/User">
          <button className="px-4 py-2 bg-white shadow-md rounded">User</button>
        </Link>
        <Link to="/Admin">
          <button className="px-4 py-2 bg-white shadow-md rounded">
            Admin
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;

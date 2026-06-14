import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-green-800 text-white px-6 py-4 flex items-center justify-between shadow-md">
      <Link to="/" className="text-2xl font-bold text-yellow-400">
        PropSpace
      </Link>

      <div className="flex items-center gap-4">
        <Link to="/" className="hover:text-yellow-400 transition">
          Browse
        </Link>

        {user ? (
          <>
            <Link to="/my-listings" className="hover:text-yellow-400 transition">
              My Listings
            </Link>
            <Link to="/dashboard/new" className="hover:text-yellow-400 transition">
              Add Property
            </Link>
            <Link to="/profile" className="hover:text-yellow-400 transition">
              Profile
            </Link>
            <button
              onClick={handleLogout}
              className="bg-yellow-400 text-green-900 px-4 py-1.5 rounded-md font-semibold hover:bg-yellow-300 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-400 transition">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-yellow-400 text-green-900 px-4 py-1.5 rounded-md font-semibold hover:bg-yellow-300 transition"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
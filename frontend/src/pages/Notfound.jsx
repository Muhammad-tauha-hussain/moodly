// src/pages/NotFound.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NotFound = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-6">
        <div className="text-8xl font-bold text-purple-500 mb-4">404</div>
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Page not found
        </h1>
        <p className="text-gray-500 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to={isAuthenticated ? "/dashboard" : "/"}
          className="inline-block bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors font-medium"
        >
          {isAuthenticated ? "Back to Dashboard" : "Back to Home"}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
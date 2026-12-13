import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function Dashboard() {

  const { user } = useAuth();

  const totalProducts = 8;
  const totalOrders = 12;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back, Admin!
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-gray-500">
              Total Products
            </h2>

            <p className="text-3xl font-bold text-blue-600 mt-3">
              {totalProducts}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-gray-500">
              Total Orders
            </h2>

            <p className="text-3xl font-bold text-green-600 mt-3">
              {totalOrders}
            </p>
          </div>

        </div>

        {/* Account Information */}
        <div className="bg-white p-6 rounded-xl shadow-sm mt-6">

          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Account Information
          </h2>

          <p className="text-gray-600">
            Name: Admin User
          </p>

          <p className="text-gray-600 mt-2">
            Email: {user?.email}
          </p>

          <p className="text-green-600 mt-2">
            Account Status: Active
          </p>

        </div>

        {/* Products Button */}
        <div className="bg-blue-600 p-6 rounded-xl mt-6 text-white">

          <h2 className="text-xl font-bold">
            Explore Products
          </h2>

          <p className="mt-2 text-blue-100">
            Discover our latest products.
          </p>

          <Link
            to="/products"
            className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg mt-5 font-semibold hover:bg-gray-100 transition"
          >
            View Products
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
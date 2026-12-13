import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          My Profile
        </h1>

        <div className="bg-white rounded-xl shadow-md p-8">

          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
              {user?.email?.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Admin User
              </h2>

              <p className="text-gray-500">
                {user?.email}
              </p>
            </div>
          </div>

          <div className="border-t pt-6 space-y-4">

            <div>
              <p className="text-gray-500 text-sm">Email Address</p>
              <p className="font-medium">{user?.email}</p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Account Type</p>
              <p className="font-medium">Administrator</p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Account Status</p>
              <p className="text-green-600 font-medium">Active</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
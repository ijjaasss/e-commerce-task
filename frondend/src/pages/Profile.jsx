import React from "react";
import { useSelector } from "react-redux";
import { User, Mail, Shield } from "lucide-react";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-lg text-gray-500">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-blue-600 text-white p-8 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-white text-blue-600 flex items-center justify-center text-4xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <h2 className="mt-4 text-2xl font-bold">{user.name}</h2>
          <p className="text-blue-100">{user.email}</p>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <User className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-semibold">{user.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Mail className="text-green-600" />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-semibold">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Shield className="text-purple-600" />
            <div>
              <p className="text-sm text-gray-500">Role</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  user.role === "admin"
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {user.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
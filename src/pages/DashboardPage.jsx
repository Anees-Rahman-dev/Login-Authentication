

import { useAuth } from "../contexts/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-emerald-400 via-cyan-400 to-blue-600">


  <div className="flex flex-col items-center justify-center flex-1">
    <h1 className="text-white text-3xl font-bold mb-4">
      WELCOME TO DASHBOARD {user.username.toUpperCase()}
    </h1>

    <img
      src={user.avatar}
      alt=""
      className="w-32 h-32 rounded-full object-cover"
    />
  </div>


  <div className="flex justify-center pb-6">
    <button
      onClick={logout}
      className="px-6 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold shadow-md hover:from-red-600 hover:to-pink-600 transition-all duration-300"
    >
      Logout
    </button>
  </div>

</div>
  );
}

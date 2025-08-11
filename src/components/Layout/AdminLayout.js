import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

const AdminLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#001f2e] text-white">
      {/* Sidebar */}
      <aside className="w-52 bg-[#0f2a35] p-6 flex flex-col justify-between fixed top-0 left-0 h-full shadow-lg z-20">
        <div>
          {/* Admin Profile */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-2xl font-bold text-white shadow-md">
              TV
            </div>
            <h2 className="mt-3 text-lg font-semibold">Techvaseegrah</h2>
            <p className="text-sm text-gray-400">Admin</p>
          </div>

          {/* Navigation */}
          <nav className="space-y-3">
            <button
              className="w-full text-left px-3 py-2 rounded hover:bg-[#17414f] transition"
              onClick={() => navigate("/dashboard")}
            >
              🏠 Dashboard
            </button>
            <button
              className="w-full text-left px-3 py-2 rounded hover:bg-[#17414f] transition"
              onClick={() => navigate("/internship")}
            >
              🎓Applicants
            </button>
            <button
  className="w-full text-left px-3 py-2 rounded hover:bg-[#17414f] transition"
  onClick={() => navigate("/interns")}
>
  🎓InternShip
</button>
             
             <button
  className="w-full text-left px-3 py-2 rounded hover:bg-[#17414f] transition"
  onClick={() => navigate("/inhouse")}
>
  Inhouse Application
</button>
          </nav>
        </div>

        <button
          className="mt-8 px-4 py-2 bg-red-600 hover:bg-red-700 rounded"
          onClick={() => navigate("/")}
        >
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-52 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

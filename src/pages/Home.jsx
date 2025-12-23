import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "../utils";
import Feature from "../components/Feature";

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");

    if (!storedUser) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(storedUser));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("token");

    handleSuccess("Logged out successfully");
    setTimeout(() => navigate("/login"), 500);
  };

  if (!user) return null;

  return (
    <>
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");
        body {
          font-family: "Poppins", sans-serif;
        }
      `}</style>

      <section className="min-h-screen w-full bg-black px-6 py-10 relative">
        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 pointer-events-none size-140 bg-green-500/20 rounded-full blur-[220px]" />

        {/* Header */}
        <header className="max-w-6xl mx-auto flex items-center justify-between mb-10">
          <h1 className="text-white text-xl md:text-2xl font-medium">
            Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-600/20 cursor-pointer hover:bg-red-600/40 text-red-400 px-5 py-2 rounded-full text-sm transition"
          >
            Logout
          </button>
        </header>

        {/* Welcome Card */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-[#00A63E]/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h2 className="text-white text-2xl font-medium mb-2">
              Welcome back, {user.name || "User"} 👋
            </h2>
            <p className="text-white/60">
              You’re successfully logged in. This is your personal dashboard.
            </p>
          </div>

          {/* Profile Card */}
          <div className="bg-[#00A63E]/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-white font-medium mb-4">Profile</h3>

            <div className="space-y-3 text-sm">
              <p className="text-white/70">
                <span className="text-white">Name:</span>{" "}
                {user.name || "—"}
              </p>
              <p className="text-white/70">
                <span className="text-white">Email:</span>{" "}
                {user.email}
              </p>
            </div>
          </div>
        </div>

        {/* Placeholder Content */}
        <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#00A63E]/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h4 className="text-white font-medium mb-2">Getting Started</h4>
            <p className="text-white/60 text-sm">
              Connect your backend services and start building features.
            </p>
          </div>

          <div className="bg-[#00A63E]/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h4 className="text-white font-medium mb-2">Security</h4>
            <p className="text-white/60 text-sm">
              Your account is protected with secure authentication.
            </p>
          </div>

          <div className="bg-[#00A63E]/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h4 className="text-white font-medium mb-2">Next Steps</h4>
            <p className="text-white/60 text-sm">
              Add roles, permissions, and real data here.
            </p>
          </div>


          
          
          
        </div>
         <div className="py-20">
            <Feature />
     </div>
      </section>

     
    </>
  );
};

export default Home;

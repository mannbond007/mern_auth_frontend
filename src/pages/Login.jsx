import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../utils";

const Login = () => {
  const navigate = useNavigate();

  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });

  // ✅ FIXED
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const { email, password } = loginInfo;

    if (!email || !password) {
      handleError("Email and password are required");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginInfo),
      });

      const result = await response.json();
      const { success, message, user, token } = result;

      if (success) {
        handleSuccess(message || "Login successful");

        // 🔑 store user & token
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        localStorage.setItem("token", token);

        setTimeout(() => navigate("/home"), 1000);
      } else {
        handleError(
          message ||
            result?.error?.message ||
            "Invalid email or password"
        );
      }
    } catch (error) {
      handleError(error.message || "Network error");
    }
  };

  return (
    <>
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");
        body {
          font-family: "Poppins", sans-serif;
        }
      `}</style>

      <section className="min-h-screen w-full bg-black flex items-center justify-center px-4">
        {/* Glow */}
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none size-140 bg-green-500/30 rounded-full blur-[200px]" />

        {/* Card */}
        <div className="w-full max-w-md bg-[#00A63E]/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
          <h2 className="text-white text-2xl font-medium text-center mb-6">
            Welcome Back
          </h2>

          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Email */}
            <div>
              <label className="block text-white text-sm mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={loginInfo.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-[#00A63E]/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-600 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-white text-sm mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={loginInfo.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-[#00A63E]/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-600 transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-linear-to-r from-green-950 to-green-600 hover:from-green-600 hover:to-green-950 text-white text-sm py-3 rounded-full transition duration-300"
            >
              Login
            </button>
          </form>

          {/* Signup link */}
          <p className="text-center text-sm text-white/60 mt-6">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-green-400 hover:text-green-300"
            >
              Sign up
            </Link>
          </p>
        </div>
      </section>
    </>
  );
};

export default Login;

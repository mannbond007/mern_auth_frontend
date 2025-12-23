import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../utils";

const Signup = () => {
  const navigate = useNavigate();
  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    const { name, email, password } = signupInfo;

    if (!name || !email || !password) {
      handleError("All fields are required");
      return;
    }

    try {
      const url = "http://localhost:8080/auth/signup";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupInfo),
      });

      const result = await response.json();
      const { success, message, error } = result;

      if (success) {
        handleSuccess(message);
        setTimeout(() => navigate("/login"), 1000);
      } else if (!success && error) {
        handleError(
          error?.response?.data?.message ||
            error?.details?.[0]?.message ||
            error?.message ||
            "Unexpected error occurred"
        );
      } else {
        handleError(message);
      }
    } catch (error) {
      handleError(error.message);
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
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none size-140 bg-green-500/30 rounded-full blur-[200px]" />

        <div className="w-full max-w-md bg-[#00A63E]/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
          <h2 className="text-white text-2xl font-medium text-center mb-6">
            Create an Account
          </h2>

          <form className="space-y-5" onSubmit={handleSignup}>
            <div>
              <label className="block text-white text-sm mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={signupInfo.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-[#00A63E]/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-600 transition"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={signupInfo.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-[#00A63E]/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-600 transition"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={signupInfo.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-[#00A63E]/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-600 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-green-950 to-green-600 hover:from-green-600 hover:to-green-950 text-white text-sm py-3 rounded-full transition duration-300"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-sm text-white/60 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-green-400 hover:text-green-300">
              Login
            </Link>
          </p>
        </div>
      </section>
    </>
  );
};

export default Signup;

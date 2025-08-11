import React, { useState } from "react";
import{ useNavigate } from "react-router-dom";
import "../index.css";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
        formData.username === "Techvaseegrah" && 
        formData.password === "tech1234"
    ) {
    //   alert("✅ Login successful");
      navigate("/Dashboard")
    } else {
      alert("❌ Invalid credentials");
    }
  };

  return (
    <div className="flex h-screen text-white bg-[#001f2e]">

      {/* Left Side..... */}
      <div className="w-1/2 flex flex-col items-center justify-center border-r border-gray-700">
        <img
          src="/assets/images/tech-vaseegrah-logo.png"
          alt="Tech Vaseegrah"
          className="w-[150px] mb-4"
        />
        <h1 className="text-3xl font-bold text-green-300 text-center leading-10">
          TECH <br /> VASEEGRAH
        </h1>
      </div>

{/* Right Side..... */}
      <div className="w-1/2 flex flex-col items-center justify-center px-8">
        <h2 className="text-3xl font-semibold mb-2">Welcome</h2>
        <p className="text-gray-400 mb-6">Please login to Admin Dashboard</p>

        <form onSubmit={handleSubmit} className="w-full max-w-sm px-8">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 rounded bg-white text-black outline-none"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-2 rounded bg-white text-black outline-none"
            required
          />
          <button
            type="submit"
            className="w-full py-2 bg-orange-500 hover:bg-orange-600 rounded text-white"
          >
            LOGIN
          </button>
        </form>

        {/* <p className="mt-4 text-sm text-gray-400 hover:underline cursor-pointer">
          Forgotten your password?
        </p> */}
      </div>
    </div>
  );
}

export default Login;

import { Link } from "react-router-dom";

import { useState } from "react";

import { FaEye, FaEyeSlash } from "react-icons/fa";

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "firebase/auth";

import { auth } from "../firebase";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful");
} catch (error) {

  if (error.code === "auth/invalid-credential") {

    alert("Invalid email or password");

  } else if (error.code === "auth/invalid-email") {

    alert("Invalid email format");

  } else {

    alert(error.message);

  }
}
  };

  const handleForgotPassword = async () => {

    if (!email) {
      return alert("Enter your email first");
    }

    try {

      await sendPasswordResetEmail(auth, email);

      alert("Password reset link has been sent to your email.");

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-300 flex items-center justify-center px-4">

      <div className="bg-blue-100 w-full max-w-md p-8 rounded-2xl shadow-lg outline-1 outline-black">

        <h1 className="text-3xl font-bold text-center">
          Login Your Account
        </h1>

        <p className="text-gray-500 text-center mt-2 text-sm">
          Hi, Enter your email address and password
        </p>

        {/* Email */}
        <div className="mt-8">

          <label className="block mb-2 font-medium">
            Email Address <span className="text-red-500">*</span>
          </label>

          <input
            type="email"
            placeholder="Enter Your Email"
            required
            className="w-full border border-gray-500 rounded-full px-4 py-3 outline-none focus:border-black"
            onChange={(e) => setEmail(e.target.value.trim())}
          />

        </div>

        {/* Password */}
       <div className="mt-5">

       <label className="block mb-2 font-medium">
        Password <span className="text-red-500">*</span>
       </label>

       <div className="relative">

       <input
      type={showPassword ? "text" : "password"}
      placeholder="Set Your Password"
      required
      className="w-full border border-gray-500 rounded-full px-4 py-3 outline-none focus:border-black"
      onChange={(e) => setPassword(e.target.value.trim())}
    />

    <span
      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? <FaEyeSlash /> : <FaEye />}
    </span>

  </div>

</div>

        {/* Forgot Password */}
        <div className="mt-2">

          <p
            onClick={handleForgotPassword}
            className="text-sm text-green-600 cursor-pointer"
          >
            Forgot Password
          </p>

        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="outline-1 outline-black w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-300 text-black py-3 rounded-full mt-6"
        >
          Login Now
        </button>

        {/* Additional Button with Link */}
        < a href="http://localhost:8502" target="_blank" rel="noreferrer">
          <button
            className="outline-1 outline-black w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-300 text-black py-3 rounded-full mt-6"
          >
            Open EDA Portal
          </button>
        </a>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">

          <hr className="flex-1" />

          <span className="text-gray-400 text-sm">
            OR
          </span>

          <hr className="flex-1" />

        </div>

        {/* Signup */}
        <p className="text-center text-sm mt-6">

          Don't have an account?{" "}

          <Link
            to="/signup"
            className="text-green-600"
          >
            Sign Up
          </Link>

        </p>

      </div>
    </div>
  );
}

export default Login;
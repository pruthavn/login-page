import { Link } from "react-router-dom";

import { useState } from "react";

import {
  createUserWithEmailAndPassword
} from "firebase/auth";

import { auth } from "../firebase";

import { FaEye, FaEyeSlash } from "react-icons/fa";

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Signup Successful");

    } catch (error) {
      if (error.code === "auth/email-already-in-use") {

  alert("Account already exists. Please login.");

} else if (error.code === "auth/weak-password") {

  alert("Password should be at least 6 characters.");

} else if (error.code === "auth/invalid-email") {

  alert("Invalid email format.");

} else {

  alert(error.message);

}
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-300 outline-1 outline-black min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-blue-100 p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center">
          Create Account
        </h1>

        <div className="mt-6">

          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full border rounded-full px-4 py-3 mb-4"
          />

          <input
            type="email"
            placeholder="Email"
            required
            className="w-full border rounded-full px-4 py-3 mb-4"
            onChange={(e) => setEmail(e.target.value.trim())}
          />

         <div className="relative">

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    required
    className="w-full border rounded-full px-4 py-3"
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

       <button
  onClick={handleSignup}
  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-300 w-full outline-1 outline-black text-black py-3 rounded-full mt-6"
>
  Sign Up
</button>

{/* Divider */}
<div className="flex items-center gap-3 my-6">

  <hr className="flex-1" />

  <span className="text-gray-400 text-sm">
    OR
  </span>

  <hr className="flex-1" />

</div>

{/* Login */}
<p className="text-center text-sm">

  Already have an account?{" "}

  <Link
    to="/"
    className="text-green-600"
  >
    Login
  </Link>

</p>

</div>
    </div>
  );
}

export default Signup;
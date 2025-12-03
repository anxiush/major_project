import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");

  // ✅ force light mode background same as login
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    document.body.style.background = "#f5f7ff";
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const userCred = await signup(email, password);

      await setDoc(doc(db, "users", userCred.user.uid), {
        email,
        role,
      });

      if (role === "teacher") navigate("/");
      else navigate("/student");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f5f7ff] p-6">

      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-10 border border-gray-100 transition-all duration-300 hover:shadow-indigo-300/50">

        <h2 className="text-3xl font-extrabold text-gray-900 mb-4 text-center">
          Create Account 
          <p className="text-center text-gray-500 mb-6">
            Join <strong className="text-indigo-600">Sahayak AI</strong> today
          </p>
        </h2>

        {error && (
          <p className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl border border-red-300 text-sm font-medium">
            {error}
          </p>
        )}

        {/* ✅ ADDED padding so inputs are inset like login */}
        <form onSubmit={handleSignup} className="space-y-6 px-4">

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-4 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
            required
          />

          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-4 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
            required
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full pl-4 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
          >
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>

          {/* ✅ ADDED border to button just like login */}
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-black rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/50 transition duration-300 ease-in-out transform hover:scale-[1.01] hover:shadow-xl active:scale-95 border border-gray-200"
          >
            Signup
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-bold hover:text-indigo-800">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;

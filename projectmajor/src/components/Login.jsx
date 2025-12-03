import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Mail, Lock, MonitorSpeaker } from "lucide-react";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    document.body.style.background = "#f5f7ff";
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setError("");
      const userCred = await login(email, password);
      const userDoc = await getDoc(doc(db, "users", userCred.user.uid));

      if (userDoc.exists()) {
        const role = userDoc.data().role;
        role === "teacher" ? navigate("/") : navigate("/student");
      } else {
        setError("No user role found in database.");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f5f7ff] p-6">

      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-10 border border-gray-100 transition-all duration-300 hover:shadow-indigo-300/50">

        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-xl bg-indigo-50 shadow-inner">
            <MonitorSpeaker className="w-6 h-6 text-indigo-600" />
          </div>
        </div>

        <h2 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
          Welcome Back 👋
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Sign in to continue to <strong className="text-indigo-600">TeacherAssist</strong>
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl border border-red-300 text-sm font-medium animate-pulse">
            {error}
          </div>
        )}

        {/* ✅ ADDED PADDING TO FIX SIDES */}
        <form onSubmit={handleLogin} className="space-y-6 px-4">

          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm transition duration-150 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 shadow-sm transition duration-150 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
              required
            />
          </div>

          <div className="flex justify-end">
            <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition duration-150">
              Forgot password?
            </a>
          </div>

          <button
  type="submit"
  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-black rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/50 transition duration-300 ease-in-out transform hover:scale-[1.01] hover:shadow-xl active:scale-95 border border-gray-200"
>
  Sign In
</button>


        </form>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-indigo-600 font-bold hover:text-indigo-800 transition duration-150"
          >
            Create one
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;

import React, { useState, useEffect } from "react";
import { Sparkles, ArrowLeft, Eye, EyeOff } from "lucide-react";


export default function SignIn({ onSignInSuccess, onBackToHome }) {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

const API_URL = import.meta.env.VITE_API_URL;

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData && onSignInSuccess) {
      try {
        const user = JSON.parse(userData);
        console.log("Already logged in, redirecting to chat...");
        onSignInSuccess(user);
      } catch (e) {
        console.error("Error parsing user data", e);
      }
    }
  }, [onSignInSuccess]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccessMessage("");

    const endpoint = isLogin ? "login" : "signup";
    
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      console.log(`Sending request to: ${API_URL}/${endpoint}`);
      
      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token and user data
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        console.log("Authentication successful!", data.user);
        setSuccessMessage(isLogin ? "Login successful! Redirecting..." : "Account created! Redirecting...");
        
        // Call the success callback with user data
        setTimeout(() => {
          if (onSignInSuccess) {
            console.log("Calling onSignInSuccess with user:", data.user);
            onSignInSuccess(data.user);
          } else {
            console.error("onSignInSuccess callback is undefined!");
          }
        }, 1000);
      } else {
        setError(data.detail || data.message || "Authentication failed");
      }
    } catch (err) {
      console.error("Auth error details:", err);
      setError(`Cannot connect to backend. Please ensure backend is running on ${API_URL}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-[#05030F] text-white flex items-center justify-center p-4 relative">
      {/* Back button */}
      <button
        onClick={onBackToHome}
        className="absolute top-8 left-8 p-2 hover:bg-white/10 rounded-xl transition-all flex items-center gap-2 z-10"
      >
        <ArrowLeft size={20} />
        <span>Back to Home</span>
      </button>

      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 w-[400px] border border-white/10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#9B5DE5] to-[#00D4FF] flex items-center justify-center mx-auto mb-4">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] bg-clip-text text-transparent">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-white/50 mt-2">
            {isLogin 
              ? "Continue your dating journey with DateMentor" 
              : "Start your journey to better dating"}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/50 text-green-400 text-sm">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              className="w-full p-3 rounded-xl bg-black/50 border border-white/10 focus:border-[#9B5DE5] outline-none transition-all"
              onChange={handleChange}
              required={!isLogin}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            className="w-full p-3 rounded-xl bg-black/50 border border-white/10 focus:border-[#9B5DE5] outline-none transition-all"
            onChange={handleChange}
            required
          />

          {/* Password field with eye icon */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              className="w-full p-3 rounded-xl bg-black/50 border border-white/10 focus:border-[#9B5DE5] outline-none transition-all pr-12"
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-white/10 transition-all text-white/60 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-[#9B5DE5] to-[#00D4FF] hover:opacity-90 p-3 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Processing..." : (isLogin ? "Login" : "Sign Up")}
          </button>
        </form>

        <p className="text-center mt-6 text-white/60">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setSuccessMessage("");
              setFormData({ name: "", email: "", password: "" });
            }}
            className="text-[#9B5DE5] hover:underline"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>

        {/* Demo credentials for testing */}
        <div className="mt-6 p-3 rounded-lg bg-white/5 border border-white/10">
          <p className="text-xs text-white/40 text-center">
            Demo credentials:
          </p>
          <p className="text-xs text-white/30 text-center mt-1">
            Email: demo@example.com<br />
            Password: demo123
          </p>
          <p className="text-xs text-white/20 text-center mt-2">
            *Create an account or use demo
          </p>
        </div>
      </div>
    </div>
  );
}
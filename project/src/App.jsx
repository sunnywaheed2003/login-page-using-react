import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


 function App() {
  const [isSignup, setIsSignup] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullname, setFullName] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Dummy Correct Login
  const CORRECT_EMAIL = "test@gmail.com";
  const CORRECT_PASSWORD = "123456";

  // Email format check
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = () => {
    setError("");
    setSuccess("");

    if (!validateEmail(email)) {
      setError("❌ Invalid email format");
      return;
    }

    if (password.length < 6) {
      setError("❌ Password must be at least 6 characters");
      return;
    }

    if (isSignup) {
      if (fullname.length < 3) {
        setError("❌ Full name must be at least 3 characters");
        return;
      }
      setSuccess("🎉 Account Created Successfully!");
    } else {
      if (email === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
        setSuccess("✅ Login Successful!");
      } else {
        setError("❌ Incorrect Email or Password");
      }
    }
  };
  return (
    
    // <div className="min-h-screen flex items-center justify-center bg-gray-600 w-max">
      <div className="min-h-screen flex items-center justify-center bg-gray-600">

      <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-4 text-black" >
          {isSignup ? "Create Account" : "Welcome Back"}
        </h2>

        {/* Error Message */}
        {error && (
          <p className="text-red-600 text-sm mb-3 text-center">{error}</p>
        )}

        {/* Success Message */}
        {success && (
          <p className="text-green-600 text-sm mb-3 text-center">{success}</p>
        )}

        {/* SIGNUP FORM */}
        {isSignup && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              value={fullname}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black"
            />
          </>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none text-black"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none text-black"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-900 text-white py-2 rounded-lg  "
        >
          {isSignup ? "Sign Up" : "Sign In"}
        </button>

        {/* Toggle */}
        <p className="text-center text-sm text-gray-600 mt-4">
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <button
            className="text-blue-600 font-semibold ml-2 hover:underline"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
              setSuccess("");
              setEmail("");
              setPassword("");
              setFullName("");
            }}
          >
            {isSignup ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}
  

export default App;

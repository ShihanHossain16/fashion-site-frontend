import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Register = () => {
      const [username, setUsername] = useState("");
      const [message, setMessage] = useState("");
      const [email, setEmail] = useState(""); 
      const [password, setPassword] = useState(""); 
    
      const handleRegister = async (e) => {
        e.preventDefault(); 
        const data = {
          username,
          email,
          password,
        };
        console.log(data);
        
      };
  return (
     <section className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Register
        </h2>
        <form onSubmit={handleRegister} className="space-y-5">
          <input
            className="w-full bg-gray-100 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            type="name"
            name="name"
            id="name"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="w-full bg-gray-100 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            type="email"
            name="email"
            id="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            
            className="w-full bg-gray-100 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            type="password"
            name="password"
            id="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
          />
          {message && (
            <p className="text-red-500 text-sm text-center">{message}</p> // ✅ Fixed typo from <P>
          )}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700 transition-colors"
          >
            Register
          </button>
        </form>
        <p className="mt-6 text-sm text-center text-gray-600">
          Already have an account? Please {" "}
          <Link
            className=" text-red-600 underline"
            to="/login"
          >
            Login
          </Link>
          
        </p>
      </div>
    </section>
  )
}

export default Register
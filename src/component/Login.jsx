import React from 'react';
import { useState } from 'react';
import { login } from '../Api/User';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const[form,setForm]=useState({
      email:"",
      password:""
    })

    const navigate=useNavigate()

    const handlechange=(e)=>{
      setForm({...form,[e.target.name]:e.target.value})
    }

    const handleSubmit=async(e)=>{
       e.preventDefault();
       try {
        const res=await login(form)
        localStorage.setItem("userToken", res.data.token);
      
      // CRITICAL: Notify Navbar that storage changed
         window.dispatchEvent(new Event('authChange'));
        toast.success(res.data.message)
        navigate("/")
       } catch (error) {
         console.log(error)
         toast.error(error.response.data.message)
       }
    }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8">
        <h2 className="text-3xl font-bold text-white text-center mb-2">Welcome Back</h2>
        <p className="text-gray-400 text-center mb-8">Login to analyze your code efficiency.</p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="email@example.com"
              required
              name='email'
              value={form.email}
              onChange={handlechange}
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-gray-300 text-sm font-medium">Password</label>
              <a href="#" className="text-sm text-blue-400 hover:underline">Forgot?</a>
            </div>
            <input 
              type="password" 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="••••••••"
              required
              name='password'
              value={form.password}
              onChange={handlechange}
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-[1.02]">
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-8">
          Don't have an account? <a href="/signup" className="text-blue-400 hover:underline">Create one</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
import React from 'react';
import { useState } from 'react';
import { toast } from "react-toastify";
import { signup } from '../Api/User';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const[form,setForm]=useState({
    name:"",
    email:"",
    password:""
  })

  const navigate=useNavigate();

  const handlechange=(e)=>{
    
     setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();
    try {
      const res=await signup(form);
      localStorage.setItem("userToken", res.data.token);
      
      // Notify Navbar
      window.dispatchEvent(new Event('authChange'));
      toast.success(res.data.message)
      navigate("/")
    } catch (error) {
       console.log(error)
      toast.error(error.response?.data?.message ||"server error")
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8">
        <h2 className="text-3xl font-bold text-white text-center mb-2">Join Us</h2>
        <p className="text-gray-400 text-center mb-8">Start optimizing your algorithms today.</p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
            <input 
              type="text" 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="Full Name"
              required
              name='name'
              value={form.name}
              onChange={handlechange}
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="email@example.com"
              required
              name='email'
              value={form.email}
              onChange={handlechange}
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
            <input 
              type="password" 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="Create a strong password"
              required 
              name='password'
              value={form.password}
              onChange={handlechange}
            />
          </div>

          <div className="flex items-center">
            <input type="checkbox" className="h-4 w-4 rounded border-gray-700 bg-gray-900 text-green-500 focus:ring-offset-gray-900" required />
            <label className="ml-2 text-sm text-gray-400">I agree to the Terms & Conditions</label>
          </div>

          <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-[1.02]">
            Create Account
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-8">
          Already a member? <a href="/login" className="text-green-400 hover:underline">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
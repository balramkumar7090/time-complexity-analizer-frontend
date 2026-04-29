import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
 const navigate = useNavigate();

  const analyzeCode = async () => {
    if (!code.trim()) {
      toast.success("Please enter code first")
    }

    try {
      setLoading(true);

      
      const res = await axios.post("http://localhost:5000/code/analizer", {
        code,
      });

      setResult(res.data.result);
      toast.success(res.data.message)
    } catch (error) {
      console.log(error);
      setResult("Error analyzing code");
      toast.error(error.response?.data?.message ||"server error")
    } finally {
      setLoading(false);
    }
  };

  const Optimized=()=>{
      navigate("/optimize")
  }
  const SpaceComplexity=()=>{
      navigate("/spaceComplexity")
  }
  const graph=()=>{
    navigate("/graph")
  }

  const Algo=()=>{
      navigate("/algo")
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Time Complexity Analyzer 🚀
      </h1>

      {/* Main Box */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">

        {/* Code Input */}
        <textarea
          className="w-full h-64 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 font-mono"
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        ></textarea>

        {/* Button */}
        <button
          onClick={analyzeCode}
          className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        >
          {loading ? "Analyzing..." : "Analyze Complexity"}
        </button>
        <button  onClick={Optimized} className="mt-4 ml-4 bg-blue-500 text-white py-2 px-2 rounded-lg hover:bg-blue-600">Code Optimized 📤</button>
        <button  onClick={SpaceComplexity} className="mt-4 ml-4 bg-blue-500 text-white py-2 px-2 rounded-lg hover:bg-blue-600">Space Complexity 📤</button>
        <button  onClick={graph} className="mt-4 ml-4 bg-blue-500 text-white py-2 px-2 rounded-lg hover:bg-blue-600">Decision Graph 📤</button>
        <button  onClick={Algo} className="mt-4 ml-4 bg-blue-500 text-white py-2 px-2 rounded-lg hover:bg-blue-600">Algorithm 📤</button>

        {/* Result */}
        {result && (
          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <h2 className="text-xl font-semibold">Result:</h2>
            <p className="mt-2 text-green-600 font-bold">{result}</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;
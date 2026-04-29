import React, { useState } from 'react';
import axios from 'axios';

const SpaceComplexity = () => {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!code) return alert("Pehle code paste karein!");
    setLoading(true);
    try {
      // Backend URL change karein agar zaroorat ho
      const res = await axios.post('http://localhost:5000/spacecomplexity', { code });
      setResult(res.data);
    } catch (err) {
      console.error("Analysis failed", err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-500 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gray-800 p-4">
          <h1 className="text-white text-xl font-bold text-center">
            Multi-Language Space Analyzer
          </h1>
        </div>

        <div className="p-6">
          {/* Input Area */}
          <label className="block text-gray-700 font-semibold mb-2">Paste Your Code:</label>
          <textarea
            className="w-full h-64 p-4 font-mono text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="e.g. int arr[n][n]; or vector<int> v;"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          {/* Action Button */}
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className={`w-full mt-4 py-3 rounded-lg font-bold text-white transition-all ${
              loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? 'Analyzing Complexity...' : 'Find Space Complexity'}
          </button>

          {/* Result Display */}
          {result && (
            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-bold uppercase">Result:</span>
                <span className="text-2xl font-black text-blue-700">{result.complexity}</span>
              </div>
              <p className="text-gray-600 mt-2 text-sm italic">
                <strong>Why?</strong> {result.reason}
              </p>
            </div>
          )}
        </div>
        
        <div className="bg-gray-100 p-3 text-center text-xs text-gray-500">
          MERN Stack Complexity Tool v1.0
        </div>
      </div>
    </div>
  );
};

export default SpaceComplexity;
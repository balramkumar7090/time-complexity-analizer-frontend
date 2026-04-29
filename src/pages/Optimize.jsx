import { useState } from "react";
import { analyzeCode } from "../Api/User";

export default function Optimize() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setResult("");
    try {
      const res = await analyzeCode(code);
      setResult(res.data.result); // res.data.result use karein
    } catch (err) {
      setResult("Optimization failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: "40px", 
      backgroundColor: "#2c2c2c", // Solid Grey Background
      minHeight: "100vh", 
      color: "white",
      fontFamily: "sans-serif"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ color: "#61dafb" }}>AI Code Optimizer 🚀</h2>

        <textarea
          rows="12"
          style={{
            width: "100%",
            backgroundColor: "#1e1e1e",
            color: "#d4d4d4",
            padding: "15px",
            borderRadius: "8px",
            border: "1px solid #444",
            fontSize: "16px",
            fontFamily: "monospace"
          }}
          placeholder="Paste your code here..."
          onChange={(e) => setCode(e.target.value)}
        />

        <br /><br />

        <button 
          onClick={handleAnalyze}
          disabled={loading}
          style={{
            padding: "10px 25px",
            backgroundColor: loading ? "#555" : "#61dafb",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
            color: "#000"
          }}
        >
          {loading ? "Optimizing..." : "Optimize Code"}
        </button>

        {result && (
          <div style={{ marginTop: "20px" }}>
            <h3>Result:</h3>
            <pre style={{ 
              background: "#111", 
              color: "#0f0", 
              padding: "20px", 
              borderRadius: "8px",
              whiteSpace: "pre-wrap", // Text wrap handle karne ke liye
              border: "1px solid #333"
            }}>
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
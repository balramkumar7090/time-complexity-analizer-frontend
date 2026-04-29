import React, { useState } from "react";

const Analizer = () => {
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");

  const analyzeCode = () => {
    let lines = code.split("\n");

    let nestedLoop = 0;
    let currentDepth = 0;

    lines.forEach((line) => {
      let trimmed = line.trim();

      // Detect loops
      if (trimmed.includes("for") || trimmed.includes("while")) {
        currentDepth++;
        nestedLoop = Math.max(nestedLoop, currentDepth);
      }

      // Detect block end
      if (trimmed.includes("}")) {
        currentDepth = Math.max(0, currentDepth - 1);
      }
    });

    // Detect recursion
    const functionMatch = code.match(/function\s+(\w+)/);
    let isRecursive = false;

    if (functionMatch) {
      const fname = functionMatch[1];
      if (code.includes(fname + "(")) {
        isRecursive = true;
      }
    }

    // Complexity result
    let complexity = "O(1)";

    if (nestedLoop === 1) complexity = "O(n)";
    else if (nestedLoop === 2) complexity = "O(n²)";
    else if (nestedLoop >= 3) complexity = "O(n³)";

    if (isRecursive) {
      complexity = "O(2^n) (Recursion)";
    }

    setResult(complexity);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        background:"#020617",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center" }}>
        🚀 Time Complexity Analyzer<span className="text-blue-700 mr-1">Demo</span>
      </h2>

      <textarea
        rows="12"
        placeholder="Paste your code (Java, Python, JS, C++)..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
        style={{
          width: "100%",
          marginTop: "20px",
          backgroundColor: "#1e293b",
          color: "#fff",
          border: "1px solid #334155",
          padding: "12px",
          borderRadius: "10px",
          fontSize: "14px",
        }}
      />

      <button
        onClick={analyzeCode}
        style={{
          marginTop: "15px",
          backgroundColor: "#22c55e",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Analyze
      </button>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#020617",
          borderRadius: "10px",
        }}
      >
        <h3>Result:</h3>
        <p style={{ fontSize: "20px", color: "#38bdf8" }}>
          {result || "No analysis yet"}
        </p>
      </div>
    </div>
  );
};

export default Analizer;
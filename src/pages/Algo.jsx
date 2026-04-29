import React, { useState } from 'react';
import axios from 'axios';

const Algo = () => {
    const [code, setCode] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/algo', { code });
            setResult(response.data);
        } catch (err) {
            alert("Error analyzing code");
        }
        setLoading(false);
    };

    return (
        <div style={{
            backgroundColor: '#020617', // ✅ slate-950
            minHeight: '100vh',
            padding: '20px',
            color: 'white',
            fontFamily: 'Arial'
        }}>
            <div style={{ maxWidth: '800px', margin: 'auto' }}>
                <h2 style={{ marginBottom: '10px' }}>Algorithm & Complexity Analyzer</h2>

                <textarea 
                    rows="10" 
                    style={{ 
                        width: '100%', 
                        fontFamily: 'monospace',
                        padding: '10px',
                        borderRadius: '5px',
                        marginBottom: '10px'
                    }} 
                    placeholder="Paste your code here..."
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                />

                <button 
                    onClick={handleAnalyze} 
                    disabled={loading}
                    style={{
                        padding: '10px 15px',
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    {loading ? 'Analyzing...' : 'Analyze Code'}
                </button>

                {result && (
                    <div style={{ 
                        marginTop: '20px', 
                        backgroundColor: '#1e293b', // slate-800 card
                        padding: '15px',
                        borderRadius: '10px'
                    }}>
                        <h3>Result:</h3>
                        <p><strong>Algorithm:</strong> {result.algoName}</p>
                        <p><strong>Time Complexity:</strong> {result.complexity}</p>
                        <p><strong>Brief Explanation:</strong> {result.explanation}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Algo;
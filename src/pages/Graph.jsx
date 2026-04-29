import React, { useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Graph = () => {
    const [code, setCode] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/graph', { code });
            setResult(response.data);
        } catch (error) {
            console.error("Analysis failed", error);
        }
        setLoading(false);
    };

    return (
        <div style={{
            backgroundColor: '#1f2937', // ✅ gray-800
            minHeight: '100vh',
            padding: '20px',
            fontFamily: 'Arial',
            color: 'white'
        }}>
            <h2 style={{ marginBottom: '10px' }}>Code Complexity Visualizer</h2>

            <textarea 
                rows="10" 
                style={{ 
                    width: '100%', 
                    marginBottom: '10px', 
                    fontFamily: 'monospace',
                    padding: '10px',
                    borderRadius: '5px'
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
                {loading ? 'Analyzing...' : 'Analyze & Plot'}
            </button>

            {result && (
                <div style={{ marginTop: '30px' }}>
                    <h3>Time Complexity: {result.complexity}</h3>

                    <div style={{ 
                        width: '100%', 
                        height: 300, 
                        backgroundColor: 'white', 
                        borderRadius: '10px',
                        padding: '10px'
                    }}>
                        <ResponsiveContainer>
                            <LineChart data={result.chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="n" />
                                <YAxis />
                                <Tooltip />
                                <Line 
                                    type="monotone" 
                                    dataKey="operations" 
                                    stroke="#8884d8" 
                                    strokeWidth={2} 
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Graph;
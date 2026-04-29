import React, { useState } from 'react';
import { Editor as MonacoEditor } from '@monaco-editor/react';
import axios from 'axios';

const Editor = () => {
    const [code, setCode] = useState('// Select language and write code...');
    const [lang, setLang] = useState('javascript');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        setLoading(true);
        setResults(null);
        try {
            // Explicitly sending current 'lang' state
            const response = await axios.post('http://localhost:5000/editor', { 
                code: code, 
                language: lang 
            });
            setResults(response.data);
        } catch (err) {
            alert("Error: Make sure your backend is running and compilers are installed.");
        }
        setLoading(false);
    };

    return (
        <div style={{ padding: '30px', backgroundColor: '#f5f6fa', minHeight: '100vh' }}>
            <div style={{ maxWidth: '1100px', margin: 'auto', backgroundColor: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                    <h3>🚀Code Analyzer</h3>
                    <select 
                        value={lang} 
                        onChange={(e) => setLang(e.target.value)} 
                        style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
                    >
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python</option>
                        <option value="java">Java</option>
                        <option value="c">C</option>
                        <option value="cpp">C++</option>
                    </select>
                </div>

                <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #ddd' }}>
                    <MonacoEditor 
                        height="400px" 
                        language={lang === 'cpp' ? 'cpp' : lang}
                        theme="vs-dark" 
                        value={code} 
                        onChange={(v) => setCode(v)} 
                    />
                </div>

                <button 
                    onClick={handleAnalyze} 
                    disabled={loading}
                    style={{ width: '100%', padding: '15px', marginTop: '15px', backgroundColor: '#27ae60', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                    {loading ? "Running & Analyzing..." : "Run & Analyze"}
                </button>

                {results && (
                    <div style={{ marginTop: '25px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div style={{ background: '#2f3640', color: '#fbc531', padding: '15px', borderRadius: '8px' }}>
                            <h4 style={{ color: '#fff' }}>Terminal Output ({results.executionTime})</h4>
                            <pre style={{ whiteSpace: 'pre-wrap' }}>{results.output}</pre>
                        </div>
                        <div style={{ background: '#fff', padding: '15px', borderRadius: '8px', border: '1px solid #eee' }}>
                            <h4>Complexity Analysis (Groq AI)</h4>
                            <div style={{ display: 'flex', justifyContent: 'space-between', textAlign: 'center' }}>
                                <div><h3 style={{ color: '#e84118' }}>{results.complexity.bigO}</h3><small>Worst (O)</small></div>
                                <div><h3 style={{ color: '#0097e6' }}>{results.complexity.bigTheta}</h3><small>Avg (Θ)</small></div>
                                <div><h3 style={{ color: '#44bd32' }}>{results.complexity.bigOmega}</h3><small>Best (Ω)</small></div>
                            </div>
                            <hr />
                            <p><strong>📦 Space:</strong> {results.complexity.space}</p>
                            <p><strong>💻 Language:</strong> {results.language.toUpperCase()}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Editor;
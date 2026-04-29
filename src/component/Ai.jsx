import React, { useState } from 'react';

const Ai = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const askAI = async () => {
        if (!input) return;
        
        const newMessages = [...messages, { role: 'user', text: input }];
        setMessages(newMessages);
        setLoading(true);
        setInput('');

        try {
            const res = await fetch('http://localhost:5000/ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: input })
            });
            const data = await res.json();
            
            setMessages([...newMessages, { role: 'ai', text: data.response }]);
        } catch (error) {
            console.error("AI Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ 
            maxWidth: '600px', 
            margin: '50px auto', 
            padding: '20px', 
            borderRadius: '10px', 
            backgroundColor: '#1f2937', // ✅ gray-800
            color: 'white'
        }}>
            <h2 style={{ textAlign: 'center' }}>My Personal AI</h2>

            <div style={{ 
                height: '400px', 
                overflowY: 'auto', 
                marginBottom: '20px', 
                padding: '10px', 
                background: '#9ca3af', // ✅ gray-400
                borderRadius: '10px'
            }}>
                {messages.map((msg, index) => (
                    <div 
                        key={index} 
                        style={{ 
                            marginBottom: '10px', 
                            textAlign: msg.role === 'user' ? 'right' : 'left' 
                        }}
                    >
                        <span style={{ 
                            padding: '8px 12px', 
                            borderRadius: '10px', 
                            backgroundColor: msg.role === 'user' ? '#2563eb' : '#e5e7eb',
                            color: msg.role === 'user' ? '#fff' : '#000',
                            display: 'inline-block'
                        }}>
                            {msg.text}
                        </span>
                    </div>
                ))}

                {loading && <p style={{ color: '#000' }}>AI is thinking...</p>}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                    type="text" 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && askAI()}
                    placeholder="Type something..."
                    style={{ 
                        flex: 1, 
                        padding: '10px', 
                        borderRadius: '5px', 
                        border: 'none'
                    }}
                />

                <button 
                    onClick={askAI} 
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: '#22c55e', 
                        color: '#fff', 
                        border: 'none', 
                        borderRadius: '5px', 
                        cursor: 'pointer' 
                    }}
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default Ai;
import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 p-8"> {/* Full page grey background */}
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-4 text-gray-800 border-b pb-4">
          About Analyzer
        </h1>
        
        <p className="text-gray-600 leading-relaxed mb-6">
          Hamara Time Complexity Analyzer algorithms ko simplify karta hai taaki aap 
          code ki efficiency ko real-time mein samajh sakein.
        </p>

        <div className="bg-gray-200 p-4 rounded-lg"> {/* Slightly darker grey for contrast */}
          <h2 className="font-semibold text-gray-700">Theoretical Foundation</h2>
          <p className="text-sm text-gray-500">Based on Big O Notation Analysis.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
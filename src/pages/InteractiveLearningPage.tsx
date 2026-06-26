import React from "react";
import { useState } from "react";

const InteractiveLearningPage: React.FC = () => {
  return (
    <section className="py-12 px-4 text-center bg-dark-bg">
      <h1 className="text-4xl font-bold mb-4 text-white">Interactive Learning</h1>
      <p className="text-lg mb-8 max-w-2xl mx-auto text-gray-300">
        Enhance your cybersecurity knowledge through interactive learning experiences and hands-on practice.
      </p>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-dark-card rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-3 text-white">Coming Soon</h2>
            <p className="mb-4 text-gray-300 text-sm">
              More interactive learning modules are being developed to help you master cybersecurity concepts.
            </p>
            <div className="w-full bg-gray-700 text-gray-400 px-4 py-2 rounded text-lg font-medium">
              Stay Tuned
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveLearningPage; 
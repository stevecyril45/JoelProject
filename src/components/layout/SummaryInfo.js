import React from 'react';

const SummaryInfo = () => {
  return (
    <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
      <h3 className="text-xl font-bold mb-3 text-center">Summary of Results</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h4 className="font-bold text-blue-700 mb-2">Example 1: Linear</h4>
          <p className="text-sm">k = |λ|/8</p>
          <p className="text-sm">Condition: |λ| {'<'} 8</p>
          <p className="text-sm text-green-600">✓ Fast convergence</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h4 className="font-bold text-green-700 mb-2">Example 2: Nonlinear</h4>
          <p className="text-sm">k = εR/4</p>
          <p className="text-sm">Local existence</p>
          <p className="text-sm text-yellow-600">⚠ Requires bounded domain</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h4 className="font-bold text-purple-700 mb-2">Example 3: Physical</h4>
          <p className="text-sm">k = L_g/8</p>
          <p className="text-sm">Condition: L_g {'<'} 8</p>
          <p className="text-sm text-blue-600">➜ Physical stability</p>
        </div>
      </div>
    </div>
  );
};

export default SummaryInfo;
import React from 'react';
import { AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const FeasibleRegionChart = () => {
  const generateFeasibleData = () => {
    const epsilon = 0.5;
    const data = [];
    for (let R = 0; R <= 10; R += 0.1) {
      const k = (epsilon * R) / 4;
      const invariance = epsilon * R * R - 8 * R + 1;
      const contractionLimit = 4 / epsilon;
      
      data.push({
        R: R.toFixed(1),
        k: k,
        limit: 1,
        invariance: invariance,
        valid: (k < 1 && invariance <= 0) ? 0.5 : null,
        contractionLimit: R < contractionLimit ? k : null
      });
    }
    return data;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Example 2: Feasible Region (ε = 0.5)</h2>
      <p className="text-center mb-4 text-gray-700">
        Contraction condition: k = εR/4 {'<'} 1 (R {'<'} 4/ε = 8)
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={generateFeasibleData()}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="R" label={{ value: 'Radius R', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'k', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Area type="monotone" dataKey="contractionLimit" fill="#82ca9d" stroke="#82ca9d" name="Valid R (contraction)" />
          <Line type="monotone" dataKey="k" stroke="#8884d8" strokeWidth={3} name="k = εR/4" />
          <Line type="monotone" dataKey="limit" stroke="#ff0000" strokeWidth={2} strokeDasharray="5 5" name="k = 1" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 p-4 bg-yellow-50 rounded">
        <p className="font-semibold">Nonlinear Problem Conditions:</p>
        <p>1. Contraction: R {'<'} 4/ε</p>
        <p>2. Invariance: εR² - 8R + 1 ≤ 0</p>
        <p className="mt-2 text-sm">Both conditions must be satisfied for unique solution in ball S</p>
      </div>
    </div>
  );
};

export default FeasibleRegionChart;
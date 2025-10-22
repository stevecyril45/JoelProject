import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const HeatGenerationChart = () => {
  const generateHeatData = () => {
    const data = [];
    for (let u = 0; u <= 3; u += 0.05) {
      data.push({
        u: u.toFixed(2),
        'γ=0.5': 1 + 0.5 * u,
        'γ=1.0': 1 + 1.0 * u,
        'γ=2.0': 1 + 2.0 * u,
        limit: 8
      });
    }
    return data;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Example 3: Heat Generation Functions</h2>
      <p className="text-center mb-4 text-gray-700">
        g(u) = 1 + γu for different γ values
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={generateHeatData()}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="u" label={{ value: 'Temperature u', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'g(u)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="γ=0.5" stroke="#8884d8" strokeWidth={3} name="γ=0.5, L_g=0.5" />
          <Line type="monotone" dataKey="γ=1.0" stroke="#82ca9d" strokeWidth={3} name="γ=1.0, L_g=1.0" />
          <Line type="monotone" dataKey="γ=2.0" stroke="#ff7300" strokeWidth={3} name="γ=2.0, L_g=2.0" />
          <Line type="monotone" dataKey="limit" stroke="#ff0000" strokeWidth={2} strokeDasharray="5 5" name="L_g = 8 limit" />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-4 p-4 bg-blue-50 rounded">
        <p className="font-semibold">Analysis:</p>
        <p>For linear g(u) = 1 + γu, the Lipschitz constant is L_g = γ</p>
        <p className="mt-2">All shown cases (γ ≤ 2) satisfy L_g {'<'} 8, guaranteeing convergence</p>
        <p className="mt-2">Steeper heat generation (larger γ) leads to slower convergence</p>
      </div>
    </div>
  );
};

export default HeatGenerationChart;
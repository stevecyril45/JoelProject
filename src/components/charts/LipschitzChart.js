import React from 'react';
import { AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const LipschitzChart = () => {
  const generateLipschitzData = () => {
    const data = [];
    for (let gamma = 0; gamma <= 10; gamma += 0.2) {
      data.push({
        gamma: gamma.toFixed(1),
        Lg: gamma,
        limit: 8,
        valid: gamma < 8 ? gamma : null
      });
    }
    return data;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Example 3: Lipschitz Constant L_g</h2>
      <p className="text-center mb-4 text-gray-700">
        Contraction condition: L_g = max|g'(u)| {'<'} 8
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={generateLipschitzData()}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="gamma" label={{ value: 'Parameter γ', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'L_g', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Area type="monotone" dataKey="valid" fill="#82ca9d" stroke="#82ca9d" name="Contraction Region" />
          <Line type="monotone" dataKey="Lg" stroke="#8884d8" strokeWidth={3} name="L_g = γ" />
          <Line type="monotone" dataKey="limit" stroke="#ff0000" strokeWidth={2} strokeDasharray="5 5" name="L_g = 8 limit" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 p-4 bg-green-50 rounded">
        <p className="font-semibold">Physical Interpretation:</p>
        <p>L_g represents sensitivity of heat generation to temperature</p>
        <p className="mt-2">L_g {'<'} 8 ensures stable, unique steady-state temperature profile</p>
        <p className="mt-2">L_g ≥ 8 may indicate thermal runaway (no steady state)</p>
      </div>
    </div>
  );
};

export default LipschitzChart;
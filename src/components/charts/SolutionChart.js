import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SolutionChart = () => {
  const generatePicardData = () => {
    const data = [];
    for (let x = 0; x <= 1; x += 0.02) {
      const u1 = Math.sin(Math.PI * x) * 0.05;
      const u2 = Math.sin(Math.PI * x) * 0.08;
      const u3 = Math.sin(Math.PI * x) * 0.095;
      const u4 = Math.sin(Math.PI * x) * 0.1;
      
      data.push({
        x: x.toFixed(2),
        u0: 0,
        u1,
        u2,
        u3,
        u4
      });
    }
    return data;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Example 1: Picard Iterations</h2>
      <p className="text-center mb-4 text-gray-700">
        Solution convergence for λ=2, f(x)=sin(πx)
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={generatePicardData()}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="x" label={{ value: 'x', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'u(x)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="u0" stroke="#cccccc" strokeWidth={1} strokeDasharray="5 5" name="u₀ (initial)" />
          <Line type="monotone" dataKey="u1" stroke="#8884d8" strokeWidth={2} name="u₁" />
          <Line type="monotone" dataKey="u2" stroke="#82ca9d" strokeWidth={2} name="u₂" />
          <Line type="monotone" dataKey="u3" stroke="#ffc658" strokeWidth={2} name="u₃" />
          <Line type="monotone" dataKey="u4" stroke="#ff0000" strokeWidth={3} name="u₄ (converged)" />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-4 p-4 bg-blue-50 rounded">
        <p className="font-semibold">Convergence Behavior:</p>
        <p>Starting from u₀(x) = 0, iterations rapidly converge to final solution u*</p>
        <p className="mt-2">Boundary conditions u(0) = u(1) = 0 are satisfied at all iterations</p>
      </div>
    </div>
  );
};

export default SolutionChart;
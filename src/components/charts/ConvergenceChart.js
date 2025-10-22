import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ConvergenceChart = () => {
  const generateConvergenceData = () => {
    const data = [];
    const lambdas = [1, 2, 4, 6];
    for (let n = 0; n <= 10; n++) {
      const point = { iteration: n };
      lambdas.forEach(lambda => {
        const k = lambda / 8;
        point[`λ=${lambda}`] = Math.pow(k, n);
      });
      data.push(point);
    }
    return data;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Example 1: Convergence Rate</h2>
      <p className="text-center mb-4 text-gray-700">
        Error vs Iteration for different λ values (k = |λ|/8)
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={generateConvergenceData()}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="iteration" label={{ value: 'Iteration n', position: 'insideBottom', offset: -5 }} />
          <YAxis 
            scale="log" 
            domain={[0.001, 1]}
            label={{ value: 'Relative Error', angle: -90, position: 'insideLeft' }} 
          />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="λ=1" stroke="#8884d8" strokeWidth={3} />
          <Line type="monotone" dataKey="λ=2" stroke="#82ca9d" strokeWidth={3} />
          <Line type="monotone" dataKey="λ=4" stroke="#ffc658" strokeWidth={3} />
          <Line type="monotone" dataKey="λ=6" stroke="#ff7300" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-4 p-4 bg-blue-50 rounded">
        <p className="font-semibold">Key Observation:</p>
        <p>Smaller λ → smaller k → faster convergence (exponential decay)</p>
      </div>
    </div>
  );
};

export default ConvergenceChart;
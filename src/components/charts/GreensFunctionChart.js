import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const GreensFunctionChart = () => {
  const generateGreensData = () => {
    const data = [];
    for (let x = 0; x <= 1; x += 0.05) {
      const point = { x: x.toFixed(2) };
      for (let t = 0; t <= 1; t += 0.2) {
        const G = t <= x ? t * (1 - x) : x * (1 - t);
        point[`t=${t.toFixed(1)}`] = G;
      }
      data.push(point);
    }
    return data;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Green's Function G(x,t)</h2>
      <p className="text-center mb-4 text-gray-700">
        G(x,t) = {'{'}t(1-x) if t≤x; x(1-t) if x≤t{'}'}
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={generateGreensData()}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="x" label={{ value: 'x', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'G(x,t)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="t=0.0" stroke="#8884d8" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="t=0.2" stroke="#82ca9d" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="t=0.4" stroke="#ffc658" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="t=0.6" stroke="#ff7300" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="t=0.8" stroke="#ff0000" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="t=1.0" stroke="#a4de6c" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
      <p className="text-sm text-gray-600 mt-4 text-center">
        Maximum value: G(1/2, 1/2) = 1/8
      </p>
    </div>
  );
};

export default GreensFunctionChart;
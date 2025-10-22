import React from 'react';
import { AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ContractionChart = () => {
  const generateContractionData = () => {
    const data = [];
    for (let lambda = 0; lambda <= 10; lambda += 0.2) {
      data.push({
        lambda: lambda.toFixed(1),
        k: lambda / 8,
        limit: 1,
        valid: lambda < 8 ? lambda / 8 : null
      });
    }
    return data;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">Example 1: Contraction Constant k = |λ|/8</h2>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={generateContractionData()}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="lambda" label={{ value: 'λ', position: 'insideBottom', offset: -5 }} />
          <YAxis label={{ value: 'k', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Area type="monotone" dataKey="valid" fill="#82ca9d" stroke="#82ca9d" name="Contraction Region (k<1)" />
          <Line type="monotone" dataKey="k" stroke="#8884d8" strokeWidth={3} name="k = λ/8" />
          <Line type="monotone" dataKey="limit" stroke="#ff0000" strokeWidth={2} strokeDasharray="5 5" name="k = 1 limit" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 p-4 bg-green-50 rounded">
        <p className="font-semibold">Contraction Condition:</p>
        <p>Operator T is a contraction if and only if |λ| {'<'} 8</p>
        <p className="mt-2">Green region shows valid λ values where method works</p>
      </div>
    </div>
  );
};

export default ContractionChart;
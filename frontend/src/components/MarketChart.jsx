import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const MarketChart = ({ data }) => {
  const formatted = data.map(d => ({
    time: new Date(d.timestamp).toLocaleTimeString(),
    price: d.price
  }));

  return (
    <div className="bg-gray-900 rounded-2xl p-4 shadow-lg border border-green-700/30">
      <h2 className="text-lg mb-2 font-semibold text-green-400">📈 AAPL Live Price</h2>
      <LineChart width={500} height={300} data={formatted}>
        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
        <XAxis dataKey="time" stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip />
        <Line type="monotone" dataKey="price" stroke="#22c55e" dot={false} strokeWidth={2} />
      </LineChart>
    </div>
  );
};

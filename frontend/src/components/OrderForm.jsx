import React, { useState } from 'react';
import axios from 'axios';

export const OrderForm = () => {
  const [symbol, setSymbol] = useState('AAPL');
  const [side, setSide] = useState('BUY');
  const [qty, setQty] = useState(1);

  async function placeOrder() {
    await axios.post('http://localhost:8080/api/orders', { symbol, side, quantity: qty });
    alert(`✅ ${side} order for ${qty} ${symbol} placed`);
  }

  return (
    <div className="bg-gray-900 rounded-2xl p-6 shadow-lg border border-green-700/30">
      <h2 className="text-lg mb-4 font-semibold text-green-400">🧾 Place an Order</h2>
      <div className="flex flex-col gap-3">
        <input className="bg-gray-800 rounded p-2" value={symbol} onChange={e => setSymbol(e.target.value)} />
        <select className="bg-gray-800 rounded p-2" value={side} onChange={e => setSide(e.target.value)}>
          <option>BUY</option>
          <option>SELL</option>
        </select>
        <input
          type="number"
          className="bg-gray-800 rounded p-2"
          value={qty}
          onChange={e => setQty(e.target.value)}
        />
        <button
          onClick={placeOrder}
          className="bg-gradient-to-r from-green-500 to-emerald-700 hover:opacity-90 rounded p-2 font-bold transition"
        >
          Submit Order
        </button>
      </div>
    </div>
  );
};

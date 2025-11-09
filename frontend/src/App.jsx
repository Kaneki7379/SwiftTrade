import React, { useState, useEffect } from 'react';
import { MarketChart } from './components/MarketChart';
import { OrderForm } from './components/OrderForm';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useStomp } from './hooks/useStomp';

export default function App() {
  const [ticks, setTicks] = useState([]);
  const client = useStomp('/ws');

  useEffect(() => {
    if (!client) return;
    const sub = client.subscribe('/topic/market', msg => {
      setTicks(t => [...t.slice(-40), JSON.parse(msg.body)]);
    });
    return () => sub.unsubscribe();
  }, [client]);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MarketChart data={ticks} />
        <OrderForm />
      </main>
      <Footer />
    </div>
  );
}

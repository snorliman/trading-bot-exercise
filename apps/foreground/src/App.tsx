// packages/client/src/App.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Dodaj jakiś prosty CSS
import PerformanceDashboard from './components/PerformanceDashboard/PerformanceDashboard';
import TradesTable from './components/TradesTable/TradesTable';

interface Trade {
  price: number;
  quantity: number;
  timestamp: string;
}

const App: React.FC = () => {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/trades');
        setTrades(response.data);
      } catch (err) {
        setError('Nie udało się pobrać danych o transakcjach.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    // Pobieraj dane co 5 sekund
    const intervalId = setInterval(fetchTrades, 5000);

    // Wyczyść interwał przy odmontowaniu komponentu
    return () => clearInterval(intervalId);
  }, []);

  if (loading) return <div>Ładowanie danych...</div>;
  if (error) return <div>Błąd: {error}</div>;

  return (
    <div className="container">
      <h1>Trading Bot Dashboard</h1>
      <h2>Ostatnie Transakcje</h2>
      {loading ? <div>Ładowanie danych...</div> : error ? <div>Błąd: {error}</div> : <TradesTable trades={trades} />}
      <PerformanceDashboard/>
    </div>
  );
};

export default App;
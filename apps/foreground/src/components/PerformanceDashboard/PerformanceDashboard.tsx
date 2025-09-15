// packages/client/src/components/PerformanceDashboard.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface PerformanceData {
  totalTrades: number;
  latestPrice: number;
}

const PerformanceDashboard: React.FC = () => {
  const [performance, setPerformance] = useState<PerformanceData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/performance');
        setPerformance(response.data);
      } catch (err) {
        setError('Nie udało się pobrać danych analitycznych.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    const intervalId = setInterval(fetchPerformance, 5000);
    
    return () => clearInterval(intervalId);
  }, []);

  if (loading) return <div>Ładowanie danych analitycznych...</div>;
  if (error) return <div>Błąd: {error}</div>;

  return (
    <div className="performance-dashboard">
      <h2>Panel Wydajności Bota</h2>
      {performance && (
        <div className="performance-metrics">
          <div className="metric-card">
            <h3>Najnowsza cena</h3>
            <p className="value">{performance.latestPrice ? `$${performance.latestPrice.toFixed(2)}` : 'N/A'}</p>
          </div>
          <div className="metric-card">
            <h3>Liczba transakcji</h3>
            <p className="value">{performance.totalTrades}</p>
          </div>
          {/* Tu możesz dodać kolejne metryki */}
        </div>
      )}
    </div>
  );
};

export default PerformanceDashboard;
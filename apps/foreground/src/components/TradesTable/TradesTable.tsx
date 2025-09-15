// packages/client/src/components/TradesTable.tsx
import React from 'react';

interface Trade {
  price: number;
  quantity: number;
  timestamp: string;
}

interface TradesTableProps {
  trades: Trade[];
}

const TradesTable: React.FC<TradesTableProps> = ({ trades }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Cena</th>
          <th>Ilość</th>
          <th>Czas</th>
        </tr>
      </thead>
      <tbody>
        {trades.map((trade, index) => (
          <tr key={index}>
            <td>{trade.price}</td>
            <td>{trade.quantity}</td>
            <td>{new Date(trade.timestamp).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TradesTable;
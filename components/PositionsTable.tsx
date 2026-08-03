
import React from 'react';
import { Position } from '../types';
import Card from './Card';
import { ChartBarIcon } from './icons/ChartBarIcon';

interface PositionsTableProps {
  positions: Position[];
}

const PositionsTable: React.FC<PositionsTableProps> = ({ positions }) => {
  return (
    <Card title="Current Positions" icon={<ChartBarIcon className="w-6 h-6 text-cyan-400" />}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-300">
          <thead className="text-xs text-slate-400 uppercase bg-slate-700/50">
            <tr>
              <th scope="col" className="px-4 py-3">Symbol</th>
              <th scope="col" className="px-4 py-3">Type</th>
              <th scope="col" className="px-4 py-3">Entry Price</th>
              <th scope="col" className="px-4 py-3">Current Price</th>
              <th scope="col" className="px-4 py-3">Stop Loss</th>
              <th scope="col" className="px-4 py-3">Take Profit</th>
              <th scope="col" className="px-4 py-3">Size</th>
              <th scope="col" className="px-4 py-3">P/L ($)</th>
            </tr>
          </thead>
          <tbody>
            {positions.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-6 text-slate-500">No open positions.</td>
              </tr>
            ) : (
              positions.map((pos) => (
                <tr key={pos.id} className="border-b border-slate-700 hover:bg-slate-700/30">
                  <td className="px-4 py-3 font-medium text-slate-100">{pos.symbol}</td>
                  <td className={`px-4 py-3 font-semibold ${pos.type === 'LONG' ? 'text-green-400' : 'text-red-400'}`}>{pos.type}</td>
                  <td className="px-4 py-3">${pos.entryPrice.toFixed(2)}</td>
                  <td className="px-4 py-3">${pos.currentPrice.toFixed(2)}</td>
                  <td className="px-4 py-3 text-red-400">${pos.stopLoss.toFixed(2)}</td>
                  <td className="px-4 py-3 text-green-400">${pos.takeProfit.toFixed(2)}</td>
                  <td className="px-4 py-3">{pos.size.toFixed(4)}</td>
                  <td className={`px-4 py-3 font-semibold ${pos.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {pos.pnl.toFixed(2)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default PositionsTable;

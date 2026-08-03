
import React from 'react';
import { AIDecision } from '../types';
import Card from './Card';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface DecisionLogProps {
  decisions: AIDecision[];
}

const getActionColor = (action: string) => {
    switch (action) {
        case 'BUY': return 'text-green-400';
        case 'SELL': return 'text-red-400';
        case 'CLOSE': return 'text-yellow-400';
        case 'UPDATE_SL':
        case 'UPDATE_TP': return 'text-blue-400';
        default: return 'text-slate-400';
    }
}

const DecisionLog: React.FC<DecisionLogProps> = ({ decisions }) => {
  return (
    <Card title="AI Decision Log" icon={<CheckCircleIcon className="w-6 h-6 text-cyan-400" />}>
      <div className="space-y-3 h-96 overflow-y-auto pr-2">
        {decisions.length === 0 && <p className="text-slate-500 text-center py-4 text-sm">No decisions made yet...</p>}
        {decisions.map((decision, index) => (
          <div key={index} className="bg-slate-900/50 p-3 rounded-lg border border-slate-700 text-sm animate-fade-in">
            <div className="flex justify-between items-center mb-1">
              <span className={`font-bold ${getActionColor(decision.action)}`}>{decision.action}</span>
              <span className="font-semibold text-slate-200">{decision.symbol}</span>
            </div>
            <p className="text-slate-400 italic">"{decision.reasoning}"</p>
            {(decision.action === 'BUY' || decision.action === 'SELL') && (
                <div className="text-xs mt-2 text-slate-300 grid grid-cols-3 gap-1">
                    <span>Entry: ${decision.entryPrice}</span>
                    <span className="text-red-400">SL: ${decision.stopLoss}</span>
                    <span className="text-green-400">TP: ${decision.takeProfit}</span>
                </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};

export default DecisionLog;

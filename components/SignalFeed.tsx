
import React from 'react';
import { TradeSignal } from '../types';
import Card from './Card';
import { SignalIcon } from './icons/SignalIcon';

interface SignalFeedProps {
  signals: TradeSignal[];
}

const SignalFeed: React.FC<SignalFeedProps> = ({ signals }) => {
  return (
    <Card title="Incoming Signals" icon={<SignalIcon className="w-6 h-6 text-cyan-400" />}>
       <div className="space-y-3 h-96 overflow-y-auto pr-2">
        {signals.length === 0 && <p className="text-slate-500 text-center py-4 text-sm">Waiting for signals...</p>}
        {signals.map((signal) => (
          <div key={signal.id} className="bg-slate-900/50 p-3 rounded-lg border border-slate-700 text-sm animate-fade-in">
            <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
              <span>{signal.channel}</span>
              <span>by @{signal.author}</span>
            </div>
            <p className="text-slate-200">{signal.content}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SignalFeed;

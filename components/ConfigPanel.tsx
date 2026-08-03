
import React from 'react';
import Card from './Card';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';
import { LoaderIcon } from './icons/LoaderIcon';

interface ConfigPanelProps {
  philosophy: string;
  setPhilosophy: (value: string) => void;
  isProcessing: boolean;
}

const DEFAULT_PHILOSOPHY = `My Trading Philosophy:
1.  Strategy: I am a conservative trend-follower. I only take trades in the direction of the higher timeframe trend.
2.  Risk Management:
    -   Maximum risk per trade: 2% of my portfolio.
    -   Maximum concurrent trades: 3.
    -   Risk-to-Reward Ratio: Minimum 1:2.
3.  Entries: Enter on pullbacks to key support/resistance levels or moving averages. Avoid chasing pumps.
4.  Exits:
    -   Use a hard Stop Loss (SL) on all trades.
    -   Take partial profits (TP1) at 1R (1x risk amount) and move SL to breakeven.
    -   Let the rest run until the next major resistance or trend reversal signal.
5.  Assets: Focus on major cryptocurrencies like BTC and ETH. Be cautious with altcoins.
`;

const ConfigPanel: React.FC<ConfigPanelProps> = ({ philosophy, setPhilosophy, isProcessing }) => {
  
  const handleSetDefault = () => {
    setPhilosophy(DEFAULT_PHILOSOPHY);
  };

  return (
    <Card title="AI Trading Philosophy & Rules" icon={<BrainCircuitIcon className="w-6 h-6 text-cyan-400" />}>
      <div className="flex flex-col h-full">
        <p className="text-sm text-slate-400 mb-4">
          Provide your trading strategy, risk management, and rules here. The AI will use this as its core guidance for all decisions.
        </p>
        <textarea
          value={philosophy}
          onChange={(e) => setPhilosophy(e.target.value)}
          placeholder="Enter your trading philosophy here..."
          className="w-full flex-grow bg-slate-900 border border-slate-700 rounded-md p-3 text-sm text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 resize-none"
          rows={10}
        />
         <div className="mt-4 flex items-center justify-between">
            <button
                onClick={handleSetDefault}
                className="px-4 py-2 text-sm font-medium bg-slate-700 text-slate-300 rounded-md hover:bg-slate-600 transition-colors"
            >
                Load Default Rules
            </button>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
                {isProcessing && (
                    <>
                        <LoaderIcon className="w-5 h-5 animate-spin" />
                        <span>AI is thinking...</span>
                    </>
                )}
            </div>
        </div>
      </div>
    </Card>
  );
};

export default ConfigPanel;

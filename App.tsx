
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TradeSignal, AIDecision, Position, StatusLog, ActionType } from './types';
import { analyzeSignalWithGemini } from './services/geminiService';
import ConfigPanel from './components/ConfigPanel';
import SignalFeed from './components/SignalFeed';
import DecisionLog from './components/DecisionLog';
import PositionsTable from './components/PositionsTable';
import StatusLogPanel from './components/StatusLogPanel';
import Header from './components/Header';
import { MOCK_SIGNALS } from './constants';

const App: React.FC = () => {
  const [philosophy, setPhilosophy] = useState<string>('');
  const [signals, setSignals] = useState<TradeSignal[]>([]);
  const [decisions, setDecisions] = useState<AIDecision[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [statusLogs, setStatusLogs] = useState<StatusLog[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isBotActive, setIsBotActive] = useState<boolean>(false);

  const signalCounter = useRef(0);

  const addLog = useCallback((message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setStatusLogs(prev => [{ timestamp: new Date(), message, type }, ...prev]);
  }, []);

  const processSignal = useCallback(async (signal: TradeSignal) => {
    if (!philosophy.trim()) {
      addLog('Trading philosophy is not set. Ignoring signal.', 'warning');
      return;
    }
    setIsProcessing(true);
    addLog(`New signal received for ${signal.content.split(' ')[1]}. Analyzing with Gemini...`);

    try {
      const decision = await analyzeSignalWithGemini(signal.content, philosophy);
      setDecisions(prev => [decision, ...prev]);
      addLog(`AI Decision for ${decision.symbol}: ${decision.action}. Reason: ${decision.reasoning}`, 'info');
      
      // Execute trade based on decision
      const newPositions = [...positions];
      const existingPositionIndex = newPositions.findIndex(p => p.symbol === decision.symbol);

      switch(decision.action) {
        case ActionType.BUY:
        case ActionType.SELL:
          if (existingPositionIndex > -1) {
            addLog(`Position for ${decision.symbol} already exists. Ignoring ${decision.action} signal.`, 'warning');
          } else {
            const newPosition: Position = {
              id: Date.now(),
              symbol: decision.symbol,
              type: decision.action === ActionType.BUY ? 'LONG' : 'SHORT',
              entryPrice: decision.entryPrice,
              currentPrice: decision.entryPrice,
              stopLoss: decision.stopLoss,
              takeProfit: decision.takeProfit,
              size: 1000 / decision.entryPrice, // Example size
              pnl: 0,
            };
            setPositions(prev => [...prev, newPosition]);
            addLog(`Executed ${decision.action} for ${decision.symbol} at ${decision.entryPrice}.`, 'success');
          }
          break;
        case ActionType.CLOSE:
          if (existingPositionIndex > -1) {
            const closedPosition = newPositions.splice(existingPositionIndex, 1)[0];
            setPositions(newPositions);
            addLog(`Closed position for ${closedPosition.symbol}. P/L: $${closedPosition.pnl.toFixed(2)}`, 'success');
          } else {
            addLog(`No open position found for ${decision.symbol} to close.`, 'warning');
          }
          break;
        case ActionType.UPDATE_SL:
        case ActionType.UPDATE_TP:
           if (existingPositionIndex > -1) {
             const updatedPosition = {...newPositions[existingPositionIndex]};
             if(decision.action === ActionType.UPDATE_SL && decision.stopLoss) {
                updatedPosition.stopLoss = decision.stopLoss;
                addLog(`Updated Stop Loss for ${decision.symbol} to ${decision.stopLoss}.`, 'success');
             }
             if(decision.action === ActionType.UPDATE_TP && decision.takeProfit) {
                updatedPosition.takeProfit = decision.takeProfit;
                addLog(`Updated Take Profit for ${decision.symbol} to ${decision.takeProfit}.`, 'success');
             }
             newPositions[existingPositionIndex] = updatedPosition;
             setPositions(newPositions);
           } else {
            addLog(`No open position found for ${decision.symbol} to update.`, 'warning');
           }
           break;
        case ActionType.HOLD:
          addLog(`AI advises to HOLD position for ${decision.symbol}.`, 'info');
          break;
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      addLog(`Error processing signal: ${errorMessage}`, 'error');
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  }, [philosophy, addLog, positions]);

  // Simulate receiving new signals
  useEffect(() => {
    if (!isBotActive) return;

    addLog('Trading bot activated. Listening for signals...', 'success');
    const signalInterval = setInterval(() => {
      const newSignal = {
        id: Date.now(),
        channel: signalCounter.current % 2 === 0 ? '#btc-signals' : '#eth-signals',
        author: 'ProTraderX',
        content: MOCK_SIGNALS[signalCounter.current % MOCK_SIGNALS.length],
      };
      setSignals(prev => [newSignal, ...prev]);
      processSignal(newSignal);
      signalCounter.current++;
    }, 8000); // New signal every 8 seconds

    return () => {
      clearInterval(signalInterval);
      addLog('Trading bot deactivated.', 'warning');
    };
  }, [isBotActive, processSignal, addLog]);

  // Simulate market price updates and check SL/TP
  useEffect(() => {
    if (!isBotActive || positions.length === 0) return;

    const marketUpdateInterval = setInterval(() => {
      let changed = false;
      const updatedPositions = positions.map(p => {
        const priceChange = (Math.random() - 0.5) * (p.entryPrice * 0.005);
        const newPrice = p.currentPrice + priceChange;
        const pnl = (newPrice - p.entryPrice) * p.size * (p.type === 'LONG' ? 1 : -1);

        // Check SL/TP
        if (p.type === 'LONG' && newPrice <= p.stopLoss) {
          addLog(`Stop Loss triggered for ${p.symbol} at ${p.stopLoss}. Position closed.`, 'warning');
          changed = true;
          return null;
        }
        if (p.type === 'LONG' && newPrice >= p.takeProfit) {
          addLog(`Take Profit triggered for ${p.symbol} at ${p.takeProfit}. Position closed.`, 'success');
          changed = true;
          return null;
        }
        if (p.type === 'SHORT' && newPrice >= p.stopLoss) {
          addLog(`Stop Loss triggered for ${p.symbol} at ${p.stopLoss}. Position closed.`, 'warning');
          changed = true;
          return null;
        }
        if (p.type === 'SHORT' && newPrice <= p.takeProfit) {
          addLog(`Take Profit triggered for ${p.symbol} at ${p.takeProfit}. Position closed.`, 'success');
          changed = true;
          return null;
        }

        return { ...p, currentPrice: newPrice, pnl };
      }).filter((p): p is Position => p !== null);

      if (changed) {
        setPositions(updatedPositions);
      } else {
         setPositions(currentPositions => currentPositions.map(p => {
            const priceChange = (Math.random() - 0.5) * (p.entryPrice * 0.005);
            const newPrice = p.currentPrice + priceChange;
            const pnl = (newPrice - p.entryPrice) * p.size * (p.type === 'LONG' ? 1 : -1);
            return { ...p, currentPrice: newPrice, pnl };
        }));
      }

    }, 2000); // Update every 2 seconds

    return () => clearInterval(marketUpdateInterval);
  }, [isBotActive, positions, addLog]);


  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans p-4 md:p-6 lg:p-8">
      <Header isBotActive={isBotActive} onToggleBot={() => setIsBotActive(prev => !prev)} />

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-3">
            <ConfigPanel philosophy={philosophy} setPhilosophy={setPhilosophy} isProcessing={isProcessing} />
        </div>
        
        <div className="lg:col-span-3">
            <PositionsTable positions={positions} />
        </div>
        
        <div className="lg:col-span-1 space-y-6">
            <SignalFeed signals={signals} />
        </div>
        <div className="lg:col-span-1 space-y-6">
            <DecisionLog decisions={decisions} />
        </div>
        <div className="lg:col-span-1 space-y-6">
            <StatusLogPanel logs={statusLogs} />
        </div>
      </main>
    </div>
  );
};

export default App;

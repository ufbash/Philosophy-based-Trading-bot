
export enum ActionType {
    BUY = 'BUY',
    SELL = 'SELL',
    HOLD = 'HOLD',
    CLOSE = 'CLOSE',
    UPDATE_SL = 'UPDATE_SL',
    UPDATE_TP = 'UPDATE_TP',
}

export interface TradeSignal {
    id: number;
    channel: string;
    author: string;
    content: string;
}

export interface AIDecision {
    action: ActionType;
    symbol: string;
    reasoning: string;
    entryPrice: number;
    stopLoss: number;
    takeProfit: number;
    riskPercentage: number;
}

export interface Position {
    id: number;
    symbol: string;
    type: 'LONG' | 'SHORT';
    entryPrice: number;
    currentPrice: number;
    stopLoss: number;
    takeProfit: number;
    size: number;
    pnl: number;
}

export interface StatusLog {
    timestamp: Date;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
}

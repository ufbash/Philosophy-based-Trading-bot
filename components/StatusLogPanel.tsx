
import React from 'react';
import { StatusLog } from '../types';
import Card from './Card';
import { TerminalIcon } from './icons/TerminalIcon';
import { InfoIcon, CheckIcon, WarningIcon, ErrorIcon } from './icons/LogIcons';

interface StatusLogPanelProps {
  logs: StatusLog[];
}

const LogIcon: React.FC<{type: StatusLog['type']}> = ({ type }) => {
    switch (type) {
        case 'success': return <CheckIcon className="w-4 h-4 text-green-400" />;
        case 'warning': return <WarningIcon className="w-4 h-4 text-yellow-400" />;
        case 'error': return <ErrorIcon className="w-4 h-4 text-red-400" />;
        default: return <InfoIcon className="w-4 h-4 text-blue-400" />;
    }
}

const StatusLogPanel: React.FC<StatusLogPanelProps> = ({ logs }) => {
  return (
    <Card title="Bot Status & Logs" icon={<TerminalIcon className="w-6 h-6 text-cyan-400" />}>
      <div className="space-y-2 h-96 overflow-y-auto pr-2 text-sm">
         {logs.length === 0 && <p className="text-slate-500 text-center py-4 text-sm">Bot is idle. Activate to see logs.</p>}
        {logs.map((log) => (
          <div key={log.timestamp.toISOString() + Math.random()} className="flex items-start animate-fade-in">
            <span className="mr-2 mt-0.5 shrink-0"><LogIcon type={log.type} /></span>
            <span className="text-slate-500 mr-2 shrink-0">{log.timestamp.toLocaleTimeString()}</span>
            <p className="flex-grow">{log.message}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default StatusLogPanel;

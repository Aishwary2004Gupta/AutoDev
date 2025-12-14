import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import { Terminal as TerminalIcon, Activity } from 'lucide-react';

interface TerminalProps {
  logs: LogEntry[];
}

export const Terminal: React.FC<TerminalProps> = ({ logs }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-full flex flex-col glass-panel rounded-t-xl overflow-hidden border-b-0">
      {/* Header */}
      <div className="bg-slate-900/80 px-4 py-2 flex items-center justify-between border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-3">
           <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 border border-slate-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 border border-slate-500/50"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-slate-600/50 border border-slate-500/50"></div>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
             <TerminalIcon size={12} />
             <span>TERM_V2.0.0</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Activity size={12} className="text-emerald-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">System Online</span>
        </div>
      </div>
      
      {/* Logs Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1.5 bg-black/40 font-mono text-xs md:text-sm">
        {logs.length === 0 && (
          <div className="text-slate-600 italic pl-2 border-l-2 border-slate-700">
             > System initialized. Awaiting input...
          </div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 group hover:bg-white/5 p-1 rounded transition-colors -mx-1 px-2">
            <span className="text-slate-600 shrink-0 select-none w-20 text-right">
              {log.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}
            </span>
            <div className="flex gap-2 w-full">
                <span className={`font-bold shrink-0 w-16 text-xs uppercase tracking-tight py-0.5 px-1 rounded bg-opacity-10 text-center self-start ${
                  log.source === 'CLINE' ? 'bg-blue-500 text-blue-400' :
                  log.source === 'KESTRA' ? 'bg-purple-500 text-purple-400' :
                  log.source === 'OUMI' ? 'bg-orange-500 text-orange-400' :
                  log.source === 'VERCEL' ? 'bg-white text-slate-200' :
                  'bg-slate-500 text-slate-400'
                }`}>
                  {log.source}
                </span>
                <span className={`${
                  log.type === 'error' ? 'text-red-400' :
                  log.type === 'success' ? 'text-emerald-400' :
                  log.type === 'warning' ? 'text-amber-400' :
                  'text-slate-300'
                } break-all whitespace-pre-wrap leading-relaxed`}>
                  {log.message}
                </span>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
};
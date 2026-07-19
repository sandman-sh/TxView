import React from 'react';
import type { Match, TxLineSSEEvent } from '../types';
import { Radio, ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';

interface LiveTickerBarProps {
  matches: Match[];
  latestSSE: TxLineSSEEvent | null;
  onSelectMatch: (matchId: string) => void;
}

export const LiveTickerBar: React.FC<LiveTickerBarProps> = ({
  matches,
  latestSSE,
  onSelectMatch,
}) => {
  return (
    <div className="bg-black text-white border-b-4 border-black py-2.5 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        
        {/* Stream Live Alert Tag */}
        <div className="flex items-center space-x-2 shrink-0 bg-pitch text-black border-2 border-white px-2.5 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#FFFFFF]">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>TxLINE SSE FEED</span>
        </div>

        {/* Dynamic Latest Event Banner */}
        <div className="flex-1 overflow-hidden mx-2 w-full text-center sm:text-left">
          {latestSSE ? (
            <div className="inline-flex items-center space-x-2 text-xs font-mono animate-fade-in">
              <span className="bg-gold text-black font-black px-1.5 py-0.5 border border-white">
                {latestSSE.type}
              </span>
              <span className="font-bold text-gold">{latestSSE.matchTitle}:</span>
              <span className="text-gray-200">{latestSSE.message}</span>
              <span className="text-gray-400 text-[10px]">[{latestSSE.timestamp}]</span>
            </div>
          ) : (
            <div className="text-xs font-mono text-gray-300">
              Streaming live 2026 World Cup odds & score events via TxLINE SSE pipeline...
            </div>
          )}
        </div>

        {/* Active Match Cards Ticker */}
        <div className="hidden lg:flex items-center space-x-3 shrink-0">
          {matches.slice(0, 3).map((match) => (
            <button
              key={match.id}
              onClick={() => onSelectMatch(match.id)}
              className="flex items-center space-x-2 bg-gray-900 hover:bg-gray-800 border border-gray-700 px-2.5 py-1 text-xs font-mono text-white transition-colors"
            >
              <span className="font-bold text-pitch">{match.homeCode}</span>
              <span className="bg-white text-black font-black px-1 text-[11px]">
                {match.homeScore}-{match.awayScore}
              </span>
              <span className="font-bold text-pitch">{match.awayCode}</span>
              <span className="text-gold font-bold">@{match.homeOdds.toFixed(2)}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

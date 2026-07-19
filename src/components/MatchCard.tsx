import React from 'react';
import type { Match } from '../types';
import { Radio, ArrowUpRight, TrendingUp, DollarSign } from 'lucide-react';

interface MatchCardProps {
  match: Match;
  isSelected: boolean;
  onSelect: (matchId: string) => void;
  onTrade: (match: Match, outcome: 'HOME' | 'DRAW' | 'AWAY') => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  match,
  isSelected,
  onSelect,
  onTrade,
}) => {
  const isLive = match.status === 'LIVE';
  const isResolved = match.status === 'RESOLVED';

  return (
    <div
      className={`bg-white border-4 border-black p-5 transition-all ${
        isSelected
          ? 'shadow-[8px_8px_0px_#00A651] ring-4 ring-pitch translate-x-1 -translate-y-1'
          : 'shadow-[6px_6px_0px_#000000] hover:-translate-y-1 hover:shadow-[8px_8px_0px_#000000]'
      }`}
    >
      {/* Top Header: Stage & Status Badge */}
      <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
        <span className="font-mono text-xs font-black uppercase text-gray-800 tracking-wider">
          {match.stage}
        </span>

        {isLive ? (
          <span className="flex items-center space-x-1.5 bg-pitch text-white border-2 border-black px-2.5 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000] animate-pulse">
            <Radio className="w-3.5 h-3.5" />
            <span>LIVE {match.minute}</span>
          </span>
        ) : isResolved ? (
          <span className="bg-gray-200 text-black border-2 border-black px-2.5 py-0.5 font-mono text-xs font-black uppercase">
            RESOLVED ({match.minute})
          </span>
        ) : (
          <span className="bg-gold text-black border-2 border-black px-2.5 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
            {match.minute}
          </span>
        )}
      </div>

      {/* Teams Row & Score */}
      <div
        onClick={() => onSelect(match.id)}
        className="cursor-pointer group flex items-center justify-between py-2 mb-4 hover:bg-gray-50 p-2 border-2 border-transparent hover:border-black transition-all"
      >
        {/* Home Team */}
        <div className="flex items-center space-x-3 w-5/12">
          <img
            src={match.homeFlag}
            alt={match.homeTeam}
            className="w-9 h-7 object-cover border-2 border-black shadow-[2px_2px_0px_#000000] shrink-0"
          />
          <div className="overflow-hidden">
            <div className="font-black text-lg text-black uppercase leading-tight truncate">
              {match.homeTeam}
            </div>
            <div className="font-mono text-xs font-bold text-gray-600">
              {match.homeCode}
            </div>
          </div>
        </div>

        {/* Score Display */}
        <div className="flex flex-col items-center justify-center px-2">
          <div className="bg-black text-white px-3 py-1 font-mono font-black text-xl border-2 border-black shadow-[2px_2px_0px_#00A651]">
            {match.homeScore} - {match.awayScore}
          </div>
          <span className="font-mono text-[10px] font-bold text-gray-500 mt-1 uppercase">
            TxLINE FEED
          </span>
        </div>

        {/* Away Team */}
        <div className="flex items-center space-x-3 justify-end w-5/12 text-right">
          <div className="overflow-hidden">
            <div className="font-black text-lg text-black uppercase leading-tight truncate">
              {match.awayTeam}
            </div>
            <div className="font-mono text-xs font-bold text-gray-600">
              {match.awayCode}
            </div>
          </div>
          <img
            src={match.awayFlag}
            alt={match.awayTeam}
            className="w-9 h-7 object-cover border-2 border-black shadow-[2px_2px_0px_#000000] shrink-0"
          />
        </div>
      </div>

      {/* Implied Probabilities Bar */}
      <div className="mb-4">
        <div className="flex justify-between font-mono text-[11px] font-bold text-black mb-1">
          <span>IMPLIED PROBABILITY</span>
          <span>CONSENSUS</span>
        </div>
        <div className="h-3 w-full border-2 border-black flex overflow-hidden bg-gray-100">
          <div
            style={{ width: `${match.homeImplied}%` }}
            className="bg-pitch border-r border-black flex items-center justify-center font-mono text-[9px] font-black text-white"
            title={`Home ${match.homeImplied}%`}
          />
          <div
            style={{ width: `${match.drawImplied}%` }}
            className="bg-gold border-r border-black flex items-center justify-center font-mono text-[9px] font-black text-black"
            title={`Draw ${match.drawImplied}%`}
          />
          <div
            style={{ width: `${match.awayImplied}%` }}
            className="bg-red-500 flex items-center justify-center font-mono text-[9px] font-black text-white"
            title={`Away ${match.awayImplied}%`}
          />
        </div>
        <div className="flex justify-between font-mono text-[10px] text-gray-600 mt-1 font-bold">
          <span>{match.homeCode}: {match.homeImplied}%</span>
          <span>DRAW: {match.drawImplied}%</span>
          <span>{match.awayCode}: {match.awayImplied}%</span>
        </div>
      </div>

      {/* Odds Betting Buttons Grid */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t-2 border-black">
        {/* Home Odds */}
        <button
          onClick={() => onTrade(match, 'HOME')}
          className="flex flex-col items-center justify-center bg-white hover:bg-pitch hover:text-white border-3 border-black p-2 shadow-[3px_3px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 transition-all group"
        >
          <span className="font-mono text-[10px] font-bold uppercase text-gray-700 group-hover:text-white">
            1 ({match.homeCode})
          </span>
          <span className="font-mono font-black text-base text-pitch group-hover:text-white">
            @{match.homeOdds.toFixed(2)}
          </span>
        </button>

        {/* Draw Odds */}
        <button
          onClick={() => onTrade(match, 'DRAW')}
          className="flex flex-col items-center justify-center bg-white hover:bg-gold hover:text-black border-3 border-black p-2 shadow-[3px_3px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 transition-all group"
        >
          <span className="font-mono text-[10px] font-bold uppercase text-gray-700 group-hover:text-black">
            X (DRAW)
          </span>
          <span className="font-mono font-black text-base text-black group-hover:text-black">
            @{match.drawOdds.toFixed(2)}
          </span>
        </button>

        {/* Away Odds */}
        <button
          onClick={() => onTrade(match, 'AWAY')}
          className="flex flex-col items-center justify-center bg-white hover:bg-red-500 hover:text-white border-3 border-black p-2 shadow-[3px_3px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 transition-all group"
        >
          <span className="font-mono text-[10px] font-bold uppercase text-gray-700 group-hover:text-white">
            2 ({match.awayCode})
          </span>
          <span className="font-mono font-black text-base text-red-600 group-hover:text-white">
            @{match.awayOdds.toFixed(2)}
          </span>
        </button>
      </div>

      {/* Footer Details: Volume SOL */}
      <div className="flex items-center justify-between mt-3 pt-2 text-xs font-mono font-bold text-gray-600">
        <span className="flex items-center space-x-1">
          <DollarSign className="w-3.5 h-3.5 text-pitch" />
          <span>POOL: {match.volumeSol.toLocaleString()} SOL</span>
        </span>

        <button
          onClick={() => onSelect(match.id)}
          className="flex items-center space-x-1 text-black hover:text-pitch font-black underline uppercase"
        >
          <span>CHART VIEW</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

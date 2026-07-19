import React from 'react';
import type { Match } from '../types';
import { Layers, ArrowUpRight, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';

interface ImpliedHeatmapProps {
  matches: Match[];
  onSelectMatch: (matchId: string) => void;
  onTrade: (match: Match, outcome: 'HOME' | 'DRAW' | 'AWAY') => void;
}

export const ImpliedHeatmap: React.FC<ImpliedHeatmapProps> = ({
  matches,
  onSelectMatch,
  onTrade,
}) => {
  return (
    <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000000] flex flex-col space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b-4 border-black pb-4 gap-2">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="bg-pitch text-white border-2 border-black px-2 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
              ANALYTICS ENGINE
            </span>
            <span className="font-mono text-xs font-bold text-gray-700">
              TxLINE STREAM MATRIX
            </span>
          </div>
          <h2 className="text-3xl font-black text-black uppercase tracking-tight">
            IMPLIED PROBABILITY HEATMAP & DIVERGENCE MATRIX
          </h2>
        </div>

        <p className="text-xs font-mono font-bold text-gray-700 max-w-md">
          Comparing TxLINE institutional odds consensus against community prediction volume to identify EV+ arbitrage opportunities.
        </p>
      </div>

      {/* Heatmap Grid Table */}
      <div className="overflow-x-auto border-3 border-black">
        <table className="w-full text-left font-mono border-collapse">
          <thead>
            <tr className="bg-black text-white text-xs font-black uppercase border-b-3 border-black">
              <th className="p-3 border-r border-gray-700">MATCH / STAGE</th>
              <th className="p-3 border-r border-gray-700 text-center">TxLINE CONSENSUS (%)</th>
              <th className="p-3 border-r border-gray-700 text-center">COMMUNITY SENTIMENT (%)</th>
              <th className="p-3 border-r border-gray-700 text-center">DIVERGENCE (DELTA)</th>
              <th className="p-3 text-center">SOLANA LIQUIDITY</th>
              <th className="p-3 text-center">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-black text-xs font-bold text-black bg-white">
            {matches.map((m) => {
              const deltaHome = (m.communityHomeProb - m.homeImplied).toFixed(1);
              const isPositive = Number(deltaHome) > 0;

              return (
                <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                  
                  {/* Match Details */}
                  <td className="p-3 border-r-2 border-black">
                    <div className="flex items-center space-x-2">
                      <img src={m.homeFlag} alt={m.homeTeam} className="w-6 h-4 object-cover border border-black shadow-[1px_1px_0px_#000]" />
                      <span className="font-black text-sm uppercase">{m.homeCode}</span>
                      <span className="text-gray-500">vs</span>
                      <span className="font-black text-sm uppercase">{m.awayCode}</span>
                      <img src={m.awayFlag} alt={m.awayTeam} className="w-6 h-4 object-cover border border-black shadow-[1px_1px_0px_#000]" />
                    </div>
                    <span className="text-[10px] text-gray-600 block mt-0.5">{m.stage}</span>
                  </td>

                  {/* TxLINE Odds */}
                  <td className="p-3 border-r-2 border-black text-center">
                    <div className="flex items-center justify-center space-x-2 font-mono">
                      <span className="bg-pitch text-white px-2 py-0.5 border border-black text-[11px]">
                        {m.homeCode}: {m.homeImplied}%
                      </span>
                      <span className="bg-gold text-black px-1.5 py-0.5 border border-black text-[11px]">
                        X: {m.drawImplied}%
                      </span>
                      <span className="bg-red-500 text-white px-2 py-0.5 border border-black text-[11px]">
                        {m.awayCode}: {m.awayImplied}%
                      </span>
                    </div>
                  </td>

                  {/* Community Sentiment */}
                  <td className="p-3 border-r-2 border-black text-center font-mono">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="bg-gray-100 px-2 py-0.5 border border-black text-[11px]">
                        {m.homeCode}: {m.communityHomeProb}%
                      </span>
                      <span className="bg-gray-100 px-1.5 py-0.5 border border-black text-[11px]">
                        X: {m.communityDrawProb}%
                      </span>
                      <span className="bg-gray-100 px-2 py-0.5 border border-black text-[11px]">
                        {m.awayCode}: {m.communityAwayProb}%
                      </span>
                    </div>
                  </td>

                  {/* Divergence Delta */}
                  <td className="p-3 border-r-2 border-black text-center">
                    <span className={`inline-flex items-center px-2 py-1 border-2 border-black font-black text-xs shadow-[2px_2px_0px_#000000] ${
                      isPositive ? 'bg-pitch text-white' : 'bg-red-500 text-white'
                    }`}>
                      {isPositive ? `+${deltaHome}% Sentiment Premium` : `${deltaHome}% Disproportion`}
                    </span>
                  </td>

                  {/* Sol Liquidity */}
                  <td className="p-3 border-r-2 border-black text-center font-black">
                    {m.volumeSol.toLocaleString()} SOL
                  </td>

                  {/* Action */}
                  <td className="p-3 text-center">
                    <button
                      onClick={() => onTrade(m, 'HOME')}
                      className="bg-black hover:bg-pitch text-white font-black px-3 py-1.5 border-2 border-black shadow-[2px_2px_0px_#000000] uppercase transition-all"
                    >
                      TRADE MARKET
                    </button>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};

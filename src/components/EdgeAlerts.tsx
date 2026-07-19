import React from 'react';
import type { EdgeAlert, Match } from '../types';
import { Zap, AlertTriangle, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

interface EdgeAlertsProps {
  alerts: EdgeAlert[];
  matches: Match[];
  onTradeMatch: (match: Match, outcome: 'HOME' | 'DRAW' | 'AWAY') => void;
}

export const EdgeAlerts: React.FC<EdgeAlertsProps> = ({ alerts, matches, onTradeMatch }) => {
  return (
    <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000000] space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b-4 border-black pb-4 gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="bg-gold text-black border-2 border-black px-2.5 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
              AUTONOMOUS ANOMALY SCANNER
            </span>
            <span className="font-mono text-xs font-bold text-gray-700">
              TxLINE VALUE BET DETECTION
            </span>
          </div>
          <h2 className="text-3xl font-black text-black uppercase tracking-tight flex items-center space-x-2">
            <Zap className="w-8 h-8 text-gold fill-gold stroke-black stroke-[2]" />
            <span>EDGE AI VALUE BET ALERTS</span>
          </h2>
        </div>

        <p className="text-xs font-mono font-bold text-gray-700 max-w-md">
          Autonomous machine learning models monitoring sub-second TxLINE SSE stream events to capture +EV divergence before market adjustment.
        </p>
      </div>

      {/* Alert Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {alerts.map((alert) => {
          const match = matches.find((m) => m.id === alert.matchId) || matches[0];

          return (
            <div
              key={alert.id}
              className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000000] flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-transform"
            >
              <div>
                <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-3">
                  <span className="font-mono text-xs font-black uppercase bg-black text-white px-2 py-0.5">
                    {alert.matchTitle}
                  </span>
                  <span className="bg-pitch text-white border-2 border-black px-2 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
                    +{alert.evPercent}% EV
                  </span>
                </div>

                <h3 className="font-black text-lg text-black uppercase leading-tight mb-2">
                  {alert.title}
                </h3>

                <p className="text-xs font-mono font-bold text-gray-700 leading-relaxed mb-4">
                  {alert.summary}
                </p>

                <div className="bg-gray-100 border-2 border-black p-3 font-mono text-xs font-black text-black">
                  RECOMMENDED PICK:
                  <div className="text-pitch text-sm uppercase mt-0.5">
                    {alert.recommendedPick}
                  </div>
                </div>
              </div>

              <button
                onClick={() => onTradeMatch(match, 'HOME')}
                className="w-full bg-pitch hover:bg-pitch-light text-white font-black text-xs py-3 border-3 border-black shadow-[3px_3px_0px_#000000] uppercase active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center space-x-2"
              >
                <span>EXECUTE VALUE BET</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
};

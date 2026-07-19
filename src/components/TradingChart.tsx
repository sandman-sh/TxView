import React, { useState } from 'react';
import type { Match, OddsHistoryPoint } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, AreaChart, Area } from 'recharts';
import { TrendingUp, Percent, Activity, BarChart2 } from 'lucide-react';

interface TradingChartProps {
  match: Match;
  history: OddsHistoryPoint[];
  onTrade: (match: Match, outcome: 'HOME' | 'DRAW' | 'AWAY') => void;
}

export const TradingChart: React.FC<TradingChartProps> = ({ match, history, onTrade }) => {
  const [viewMode, setViewMode] = useState<'ODDS' | 'PROBABILITY' | 'COMMUNITY'>('PROBABILITY');

  return (
    <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000000] flex flex-col space-y-6">
      
      {/* Header: Match Info & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b-4 border-black pb-4 gap-4">
        
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="bg-gold border-2 border-black px-2 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
              {match.stage}
            </span>
            <span className="font-mono text-xs font-bold text-gray-700">
              ID: {match.id}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-black uppercase flex items-center space-x-3">
            <span>{match.homeTeam}</span>
            <span className="bg-black text-white px-2 py-0.5 font-mono text-xl">
              {match.homeScore}-{match.awayScore}
            </span>
            <span>{match.awayTeam}</span>
          </h2>
        </div>

        {/* View Switcher Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setViewMode('PROBABILITY')}
            className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-mono font-black uppercase border-3 border-black shadow-[3px_3px_0px_#000000] transition-all ${
              viewMode === 'PROBABILITY'
                ? 'bg-pitch text-white'
                : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            <Percent className="w-4 h-4" />
            <span>IMPLIED PROB (%)</span>
          </button>

          <button
            onClick={() => setViewMode('ODDS')}
            className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-mono font-black uppercase border-3 border-black shadow-[3px_3px_0px_#000000] transition-all ${
              viewMode === 'ODDS'
                ? 'bg-gold text-black'
                : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>DECIMAL ODDS</span>
          </button>

          <button
            onClick={() => setViewMode('COMMUNITY')}
            className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-mono font-black uppercase border-3 border-black shadow-[3px_3px_0px_#000000] transition-all ${
              viewMode === 'COMMUNITY'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            <span>COMMUNITY VS MARKET</span>
          </button>
        </div>

      </div>

      {/* Main Chart Canvas Container */}
      <div className="w-full h-[360px] bg-gray-50 border-3 border-black p-4 relative">
        <ResponsiveContainer width="100%" height="100%">
          {viewMode === 'PROBABILITY' ? (
            <AreaChart data={history} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#000000" tick={{ fontSize: 11, fontWeight: 'bold' }} />
              <YAxis stroke="#000000" domain={[0, 100]} tick={{ fontSize: 11, fontWeight: 'bold' }} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '3px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                  fontFamily: 'JetBrains Mono',
                  fontWeight: 'bold',
                }}
              />
              <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontWeight: 'bold', paddingTop: '10px' }} />
              <Area type="monotone" dataKey="homeProb" name={`${match.homeCode} Win %`} stroke="#00A651" fill="#00A651" fillOpacity={0.25} strokeWidth={3} />
              <Area type="monotone" dataKey="drawProb" name="Draw %" stroke="#FBBF24" fill="#FBBF24" fillOpacity={0.25} strokeWidth={3} />
              <Area type="monotone" dataKey="awayProb" name={`${match.awayCode} Win %`} stroke="#EF4444" fill="#EF4444" fillOpacity={0.25} strokeWidth={3} />
            </AreaChart>
          ) : viewMode === 'ODDS' ? (
            <LineChart data={history} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#000000" tick={{ fontSize: 11, fontWeight: 'bold' }} />
              <YAxis stroke="#000000" domain={['dataMin - 0.2', 'dataMax + 0.2']} tick={{ fontSize: 11, fontWeight: 'bold' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '3px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                  fontFamily: 'JetBrains Mono',
                  fontWeight: 'bold',
                }}
              />
              <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontWeight: 'bold', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="homeOdds" name={`${match.homeCode} Odds`} stroke="#00A651" strokeWidth={4} dot={{ r: 4, stroke: '#000000', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="drawOdds" name="Draw Odds" stroke="#FBBF24" strokeWidth={4} dot={{ r: 4, stroke: '#000000', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="awayOdds" name={`${match.awayCode} Odds`} stroke="#EF4444" strokeWidth={4} dot={{ r: 4, stroke: '#000000', strokeWidth: 2 }} />
            </LineChart>
          ) : (
            <LineChart data={history} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#000000" tick={{ fontSize: 11, fontWeight: 'bold' }} />
              <YAxis stroke="#000000" domain={[0, 100]} tick={{ fontSize: 11, fontWeight: 'bold' }} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '3px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                  fontFamily: 'JetBrains Mono',
                  fontWeight: 'bold',
                }}
              />
              <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontWeight: 'bold', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="homeProb" name="TxLINE Consensus (%)" stroke="#00A651" strokeWidth={4} />
              <Line type="monotone" dataKey="communityProb" name="Community Sentiment (%)" stroke="#000000" strokeWidth={4} strokeDasharray="5 5" />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Quick Execution Bar for Active Match */}
      <div className="bg-black text-white p-4 border-3 border-black flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[4px_4px_0px_#00A651]">
        
        <div>
          <span className="font-mono font-bold text-xs text-gold uppercase block">
            LIVE PREDICTION MARKET — SOLANA DEVNET
          </span>
          <span className="font-mono font-black text-sm text-white uppercase">
            Select outcome to place live test SOL stake:
          </span>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            onClick={() => onTrade(match, 'HOME')}
            className="flex-1 sm:flex-initial bg-pitch hover:bg-pitch-light text-white font-black text-xs px-4 py-2.5 border-2 border-white shadow-[2px_2px_0px_#FFFFFF] uppercase transition-all"
          >
            {match.homeCode} @ {match.homeOdds.toFixed(2)}
          </button>
          <button
            onClick={() => onTrade(match, 'DRAW')}
            className="flex-1 sm:flex-initial bg-gold text-black font-black text-xs px-4 py-2.5 border-2 border-white shadow-[2px_2px_0px_#FFFFFF] uppercase transition-all"
          >
            DRAW @ {match.drawOdds.toFixed(2)}
          </button>
          <button
            onClick={() => onTrade(match, 'AWAY')}
            className="flex-1 sm:flex-initial bg-red-500 hover:bg-red-600 text-white font-black text-xs px-4 py-2.5 border-2 border-white shadow-[2px_2px_0px_#FFFFFF] uppercase transition-all"
          >
            {match.awayCode} @ {match.awayOdds.toFixed(2)}
          </button>
        </div>

      </div>

    </div>
  );
};

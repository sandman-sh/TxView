import React from 'react';
import type { UserPredictionPosition } from '../types';
import { getSolanaExplorerUrl, formatWalletAddress } from '../services/solana';
import { Cpu, Users, TrendingUp, Award, ExternalLink, Activity, DollarSign } from 'lucide-react';

interface CommunityPulseProps {
  userPositions: UserPredictionPosition[];
  onOpenTrade: (matchId: string) => void;
}

export const CommunityPulse: React.FC<CommunityPulseProps> = ({
  userPositions,
  onOpenTrade,
}) => {
  const leaderBoard = [
    { rank: 1, handle: '7xK9...m2L1', wins: '14/16', pnlSol: '+42.50 SOL', winRate: '87.5%' },
    { rank: 2, handle: '3vB2...9xQ1', wins: '11/13', pnlSol: '+31.80 SOL', winRate: '84.6%' },
    { rank: 3, handle: '9aP4...5kF8', wins: '18/24', pnlSol: '+28.40 SOL', winRate: '75.0%' },
    { rank: 4, handle: '2mC1...8yD3', wins: '9/11', pnlSol: '+19.20 SOL', winRate: '81.8%' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* User Positions & Live Feed */}
      <div className="lg:col-span-2 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000000] space-y-6">
        
        <div className="flex items-center justify-between border-b-4 border-black pb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="bg-pitch text-white border-2 border-black px-2 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
                SOLANA ON-CHAIN POSITIONS
              </span>
            </div>
            <h2 className="text-3xl font-black text-black uppercase tracking-tight">
              MY POSITIONS & LIVE COMMUNITY FEED
            </h2>
          </div>

          <div className="bg-gold border-2 border-black px-3 py-1 font-mono text-xs font-black uppercase">
            ACTIVE SOLANA DEVNET ORDERS
          </div>
        </div>

        {/* User Positions Section */}
        <div>
          <h3 className="font-black text-lg text-black uppercase mb-3 flex items-center space-x-2">
            <Activity className="w-5 h-5 text-pitch" />
            <span>MY PREDICTION POSITIONS ({userPositions.length})</span>
          </h3>

          {userPositions.length === 0 ? (
            <div className="bg-gray-50 border-3 border-black p-6 text-center space-y-2 font-mono">
              <div className="font-black text-base text-gray-700 uppercase">NO ACTIVE POSITIONS YET</div>
              <div className="text-xs text-gray-500">Select any 2026 World Cup match from Live Markets to place your test SOL prediction bet.</div>
            </div>
          ) : (
            <div className="space-y-3">
              {userPositions.map((pos) => (
                <div
                  key={pos.id}
                  className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_#000000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-gray-600 block">{pos.matchTitle}</span>
                    <div className="font-black text-lg uppercase text-black">
                      PICK: <span className="text-pitch">{pos.teamName}</span> @ {pos.oddsAtEntry.toFixed(2)}
                    </div>
                    <span className="font-mono text-xs text-gray-500">{pos.timestamp}</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right font-mono">
                      <div className="text-xs text-gray-500 uppercase">STAKE / PAYOUT</div>
                      <div className="font-black text-sm text-black">
                        {pos.amountSol} SOL ➔ <span className="text-pitch">{pos.potentialPayoutSol} SOL</span>
                      </div>
                    </div>

                    <a
                      href={getSolanaExplorerUrl(pos.txSignature)}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-black text-white hover:bg-pitch p-2 border-2 border-black shadow-[2px_2px_0px_#000000]"
                      title="View on Solana Explorer"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Leaderboard Panel */}
      <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000000] space-y-6">
        
        <div className="border-b-4 border-black pb-4">
          <div className="flex items-center space-x-2 mb-1">
            <Award className="w-5 h-5 text-gold" />
            <span className="font-mono text-xs font-black uppercase text-gray-800">
              TOP PREDICTORS
            </span>
          </div>
          <h2 className="text-2xl font-black text-black uppercase">
            COMMUNITY LEADERBOARD
          </h2>
        </div>

        <div className="space-y-3 font-mono text-xs font-bold">
          {leaderBoard.map((user) => (
            <div
              key={user.rank}
              className="bg-gray-50 border-3 border-black p-3 shadow-[3px_3px_0px_#000000] flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <span className={`w-6 h-6 border-2 border-black flex items-center justify-center font-black text-xs ${
                  user.rank === 1 ? 'bg-gold text-black' : user.rank === 2 ? 'bg-gray-300 text-black' : 'bg-amber-600 text-white'
                }`}>
                  #{user.rank}
                </span>
                <div>
                  <div className="font-black text-sm text-black">{user.handle}</div>
                  <div className="text-gray-500 text-[10px] uppercase">WINS: {user.wins} ({user.winRate})</div>
                </div>
              </div>

              <div className="font-black text-pitch text-sm">
                {user.pnlSol}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-pitch text-white border-3 border-black p-4 text-center font-mono text-xs font-black shadow-[3px_3px_0px_#000000]">
          CONNECT WALLET & PLACE DEVNET BETS TO CLIMB THE RANKINGS!
        </div>

      </div>

    </div>
  );
};

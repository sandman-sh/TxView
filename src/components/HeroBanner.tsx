import React from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { TrendingUp, ShieldCheck, Zap, Layers, ArrowRight, Activity, Award } from 'lucide-react';

interface HeroBannerProps {
  onOpenTerminal: () => void;
  onOpenProofs: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onOpenTerminal, onOpenProofs }) => {
  const { connected } = useWallet();

  return (
    <div className="bg-white border-b-6 border-black py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* High-Contrast Decorative Grid Background */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Tag & Header */}
        <div className="flex flex-col items-start space-y-4">
          
          <div className="inline-flex items-center space-x-2 bg-gold border-3 border-black px-3.5 py-1.5 shadow-[4px_4px_0px_#000000]">
            <Zap className="w-4 h-4 text-black fill-black" />
            <span className="font-mono font-black text-xs uppercase tracking-wider text-black">
              FIFA WORLD CUP 2026 ANALYTICS & SOLANA PREDICTION TERMINAL
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-black tracking-tight leading-none uppercase max-w-5xl">
            TRADINGVIEW FOR THE <span className="bg-pitch text-white px-3 border-4 border-black inline-block shadow-[6px_6px_0px_#000000]">WORLD CUP</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 max-w-3xl leading-relaxed">
            Real-time SSE odds streaming, live implied probability matrix, and verifiable on-chain Merkle settlement proofs on Solana Devnet.
          </p>

          {/* Action Button Row */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            
            <button
              onClick={onOpenTerminal}
              className="flex items-center space-x-3 bg-pitch hover:bg-pitch-light text-white font-black text-base sm:text-lg uppercase px-6 py-3.5 border-4 border-black shadow-[6px_6px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              <span>LAUNCH TRADING TERMINAL</span>
              <ArrowRight className="w-5 h-5 stroke-[3]" />
            </button>

            <button
              onClick={onOpenProofs}
              className="flex items-center space-x-2 bg-white hover:bg-gray-100 text-black font-black text-base uppercase px-6 py-3.5 border-4 border-black shadow-[6px_6px_0px_#000000] active:translate-x-1 active:translate-y-1 transition-all"
            >
              <ShieldCheck className="w-5 h-5 text-pitch" />
              <span>EXPLORE MERKLE PROOFS</span>
            </button>

            {!connected && (
              <div className="hidden sm:inline-block">
                <WalletMultiButton />
              </div>
            )}

          </div>

        </div>

        {/* 4 High-Contrast Value Prop Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          
          <div className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000000] hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 bg-pitch border-3 border-black flex items-center justify-center font-bold text-white mb-4 shadow-[3px_3px_0px_#000000]">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="font-black text-lg text-black uppercase mb-1">TxLINE SSE Stream</h3>
            <p className="text-xs font-bold text-gray-700 leading-snug">
              Sub-second live scores, odds shifts, VAR rulings, and match event updates.
            </p>
            <div className="mt-3 font-mono font-bold text-xs text-pitch">
              LATENCY: ~14ms
            </div>
          </div>

          <div className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000000] hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 bg-gold border-3 border-black flex items-center justify-center font-bold text-black mb-4 shadow-[3px_3px_0px_#000000]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-black text-lg text-black uppercase mb-1">Odds Charts</h3>
            <p className="text-xs font-bold text-gray-700 leading-snug">
              Interactive TradingView-style candlestick and probability line charts.
            </p>
            <div className="mt-3 font-mono font-bold text-xs text-black">
              TIMEFRAME: REAL-TIME
            </div>
          </div>

          <div className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000000] hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 bg-white border-3 border-black flex items-center justify-center font-bold text-black mb-4 shadow-[3px_3px_0px_#000000]">
              <ShieldCheck className="w-6 h-6 text-pitch" />
            </div>
            <h3 className="font-black text-lg text-black uppercase mb-1">Merkle Settlements</h3>
            <p className="text-xs font-bold text-gray-700 leading-snug">
              On-chain verifiable SHA-256 state tree settlements recorded on Solana Devnet.
            </p>
            <div className="mt-3 font-mono font-bold text-xs text-pitch">
              VERIFIABILITY: 100%
            </div>
          </div>

          <div className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000000] hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 bg-black text-white border-3 border-black flex items-center justify-center font-bold mb-4 shadow-[3px_3px_0px_#00A651]">
              <Zap className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-black text-lg text-black uppercase mb-1">Edge AI Scanner</h3>
            <p className="text-xs font-bold text-gray-700 leading-snug">
              Autonomous value-bet detection comparing TxLINE odds vs market sentiment.
            </p>
            <div className="mt-3 font-mono font-bold text-xs text-gold-dark">
              ACCURACY INDEX: 94.2%
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

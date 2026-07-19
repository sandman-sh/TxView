import React from 'react';
import { ExternalLink, ShieldCheck, Zap, Code, Heart } from 'lucide-react';

interface FooterProps {
  onOpenFeedback: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenFeedback }) => {
  return (
    <footer className="bg-white border-t-6 border-black pt-12 pb-8 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Footer Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b-4 border-black pb-8 gap-6">
          
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-pitch border-3 border-black flex items-center justify-center text-xl text-white font-black shadow-[3px_3px_0px_#000000]">
                ⚽
              </div>
              <span className="font-black text-3xl tracking-tight text-black uppercase">
                Tx<span className="bg-pitch text-white px-1 ml-0.5 border-2 border-black">VIEW</span>
              </span>
            </div>
            <p className="font-mono text-xs font-bold text-gray-700 max-w-md">
              TradingView for 2026 World Cup Prediction Markets. Powered by real-time TxLINE SSE data streams and verifiable Solana Devnet settlements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenFeedback}
              className="bg-gold text-black font-black text-xs uppercase px-4 py-2.5 border-3 border-black shadow-[3px_3px_0px_#000000] hover:-translate-y-0.5 transition-all"
            >
              HACKATHON FEEDBACK
            </button>

            <a
              href="https://explorer.solana.com/?cluster=devnet"
              target="_blank"
              rel="noreferrer"
              className="bg-black text-white font-black text-xs uppercase px-4 py-2.5 border-3 border-black shadow-[3px_3px_0px_#00A651] hover:-translate-y-0.5 transition-all flex items-center space-x-1"
            >
              <span>SOLANA DEVNET</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs font-bold text-black">
          
          <div>
            <h4 className="font-black text-sm uppercase mb-3 text-pitch">CORE PIPELINE</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• TxLINE SSE Stream API</li>
              <li>• Real-Time Scores & Odds</li>
              <li>• Implied Probability Engine</li>
              <li>• Sub-second VAR Feeds</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase mb-3 text-black">SOLANA WEB3</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Phantom & Solflare Adapter</li>
              <li>• Devnet Prediction Vault</li>
              <li>• On-Chain SHA-256 Merkle Proofs</li>
              <li>• Instant Settlement Verification</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase mb-3 text-black">ANALYTICS & AI</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• Edge AI Anomaly Scanner</li>
              <li>• Divergence Heatmap Matrix</li>
              <li>• Community Sentiment Index</li>
              <li>• Sharp Money Volume Tracker</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-sm uppercase mb-3 text-black">HACKATHON NOTES</h4>
            <ul className="space-y-2 text-gray-700">
              <li>• 2026 FIFA World Cup Theme</li>
              <li>• Pure White High-Contrast Design</li>
              <li>• Zero Soft Shadows / Gradients</li>
              <li>• 100% Mobile & Desktop Responsive</li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="border-t-2 border-black pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono font-bold text-gray-600 gap-2">
          <div>
            © 2026 TxView. Built for FIFA World Cup Prediction Markets Hackathon.
          </div>
          <div className="flex items-center space-x-1">
            <span>POWERED BY</span>
            <span className="font-black text-black">TxLINE</span>
            <span>&</span>
            <span className="font-black text-pitch">SOLANA DEVNET</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

import React, { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { fetchSolBalance } from '../services/solana';
import { Activity, ShieldCheck, Cpu, MessageSquare, Zap, TrendingUp, Layers, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  sseConnected: boolean;
  eventCount: number;
  onOpenFeedback: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  sseConnected,
  eventCount,
  onOpenFeedback,
}) => {
  const { publicKey, connected } = useWallet();
  const [solBalance, setSolBalance] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (connected && publicKey) {
      fetchSolBalance(publicKey.toBase58()).then((bal) => setSolBalance(bal));
      const interval = setInterval(() => {
        fetchSolBalance(publicKey.toBase58()).then((bal) => setSolBalance(bal));
      }, 10000);
      return () => clearInterval(interval);
    } else {
      setSolBalance(null);
    }
  }, [connected, publicKey]);

  const navLinks = [
    { id: 'dashboard', label: 'LIVE MARKETS', icon: TrendingUp },
    { id: 'terminal', label: 'TERMINAL', icon: Activity },
    { id: 'proofs', label: 'PROOFS', icon: ShieldCheck },
    { id: 'heatmap', label: 'MATRIX', icon: Layers },
    { id: 'edge', label: 'EDGE AI', icon: Zap },
    { id: 'community', label: 'COMMUNITY', icon: Cpu },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-black">
      
      {/* === Row 1: Logo + SSE + Actions === */}
      <div className="w-full px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 min-w-0">
          
          {/* Left: Logo */}
          <button
            onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}
            className="flex items-center gap-2 group shrink-0 min-w-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-pitch border-3 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center text-lg sm:text-xl group-hover:-translate-y-0.5 transition-transform shrink-0">
              ⚽
            </div>
            <div className="hidden min-[420px]:block min-w-0">
              <div className="flex items-center gap-1">
                <span className="font-black text-lg sm:text-xl tracking-tight text-black uppercase leading-none">
                  Tx<span className="bg-pitch text-white px-0.5 border-2 border-black text-base sm:text-lg">VIEW</span>
                </span>
                <span className="hidden lg:inline-block bg-gold border-2 border-black px-1.5 py-0 text-[9px] font-black uppercase shadow-[2px_2px_0px_#000]">
                  2026
                </span>
              </div>
              <div className="text-[8px] sm:text-[9px] font-mono font-bold text-gray-600 tracking-wider leading-none truncate">
                PREDICTION MARKETS
              </div>
            </div>
          </button>

          {/* Center: SSE Badge (large desktop only) */}
          <div className="hidden xl:flex items-center gap-1.5 bg-white border-2 border-black px-2 py-1 text-[10px] font-mono font-bold shadow-[2px_2px_0px_#000] shrink-0">
            <span className={`w-2.5 h-2.5 rounded-full border-2 border-black ${sseConnected ? 'bg-pitch animate-pulse' : 'bg-red-500'}`} />
            <span className="uppercase">SSE: {sseConnected ? 'LIVE' : 'OFF'}</span>
            <span className="bg-black text-white px-1 text-[9px] font-mono">#{eventCount}</span>
          </div>

          {/* Right: Actions — MUST NOT OVERFLOW */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Devnet Badge */}
            <div className="hidden md:flex items-center gap-1 bg-gold border-2 border-black px-1.5 py-0.5 text-[9px] font-mono font-black shadow-[2px_2px_0px_#000]">
              <span className="w-1.5 h-1.5 rounded-full bg-black" />
              <span>DEVNET</span>
            </div>

            {/* Feedback (xl+) */}
            <button
              onClick={onOpenFeedback}
              className="hidden xl:flex items-center gap-1 bg-white hover:bg-gray-100 border-2 border-black px-2 py-1 text-[9px] font-bold uppercase shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
              title="Hackathon Feedback"
            >
              <MessageSquare className="w-3 h-3 text-pitch" />
              <span>FEEDBACK</span>
            </button>

            {/* SOL Balance (xl+ & connected) */}
            {connected && solBalance !== null && (
              <div className="hidden xl:flex flex-col items-end bg-gray-100 border-2 border-black px-2 py-0.5 text-[9px] font-mono font-black shadow-[2px_2px_0px_#000]">
                <span className="text-[8px] text-gray-500 uppercase leading-none">SOL</span>
                <span className="text-pitch leading-none">{solBalance.toFixed(3)}</span>
              </div>
            )}

            {/* Wallet Button */}
            <div className="shrink-0">
              <WalletMultiButton />
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden flex items-center justify-center w-9 h-9 bg-white border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* === Row 2: Navigation Tabs — always visible, scrollable === */}
      <nav className="border-t-2 border-black bg-white">
        <div className="w-full px-2 sm:px-3 lg:px-6">
          <div className="flex items-center gap-1 py-1 overflow-x-auto no-scrollbar">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => { setActiveTab(link.id); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-1 px-2.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase whitespace-nowrap border-2 transition-all shrink-0 ${
                    isActive
                      ? 'bg-pitch text-white border-black shadow-[2px_2px_0px_#000] -translate-y-0.5'
                      : 'bg-white text-black border-black hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* === Mobile Dropdown Panel (extra actions) === */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t-2 border-black bg-white shadow-[0_6px_0_#000] px-3 py-3 space-y-2">
          
          {/* SSE Status */}
          <div className="flex items-center gap-2 border-2 border-black px-3 py-2 text-xs font-mono font-bold">
            <span className={`w-3 h-3 rounded-full border-2 border-black ${sseConnected ? 'bg-pitch animate-pulse' : 'bg-red-500'}`} />
            <span className="uppercase">
              TxLINE SSE: {sseConnected ? 'CONNECTED' : 'DISCONNECTED'}
            </span>
            <span className="bg-black text-white px-1.5 text-[10px] font-mono ml-auto">
              #{eventCount}
            </span>
          </div>

          {/* SOL Balance (if connected) */}
          {connected && solBalance !== null && (
            <div className="flex items-center justify-between border-2 border-black px-3 py-2 text-xs font-mono font-bold bg-gray-50">
              <span className="text-gray-600 uppercase">SOL BALANCE</span>
              <span className="text-pitch font-black">{solBalance.toFixed(3)} SOL</span>
            </div>
          )}

          {/* Feedback */}
          <button
            onClick={() => { onOpenFeedback(); setMobileMenuOpen(false); }}
            className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-100 border-2 border-black px-3 py-2.5 text-xs font-bold uppercase shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
          >
            <MessageSquare className="w-4 h-4 text-pitch" />
            <span>HACKATHON FEEDBACK</span>
          </button>

        </div>
      )}

    </header>
  );
};

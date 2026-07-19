import React, { useState, useEffect } from 'react';
import type { Match, OddsHistoryPoint, TxLineSSEEvent, MerkleProofItem, UserPredictionPosition, EdgeAlert } from './types';
import { INITIAL_MATCHES, MOCK_ODDS_HISTORY, INITIAL_MERKLE_PROOFS, INITIAL_EDGE_ALERTS, INITIAL_USER_POSITIONS } from './data/mockData';
import { txLineSSEStream } from './services/sse';

import { Navbar } from './components/Navbar';
import { LiveTickerBar } from './components/LiveTickerBar';
import { HeroBanner } from './components/HeroBanner';
import { MatchCard } from './components/MatchCard';
import { TradingChart } from './components/TradingChart';
import { ImpliedHeatmap } from './components/ImpliedHeatmap';
import { ProofExplorer } from './components/ProofExplorer';
import { CommunityPulse } from './components/CommunityPulse';
import { EdgeAlerts } from './components/EdgeAlerts';
import { PredictionModal } from './components/PredictionModal';
import { FeedbackModal } from './components/FeedbackModal';
import { Footer } from './components/Footer';

import { Search, Filter, Radio, TrendingUp, ShieldCheck, Zap, Activity, RefreshCw } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [selectedMatchId, setSelectedMatchId] = useState<string>('wc2026-m1');
  const [oddsHistory, setOddsHistory] = useState<Record<string, OddsHistoryPoint[]>>(MOCK_ODDS_HISTORY);
  
  // Real-Time SSE Stream state
  const [sseConnected, setSseConnected] = useState<boolean>(true);
  const [eventCount, setEventCount] = useState<number>(14);
  const [latestSSE, setLatestSSE] = useState<TxLineSSEEvent | null>(null);

  // Prediction Trade Modal state
  const [tradeModalMatch, setTradeModalMatch] = useState<Match | null>(null);
  const [tradeModalOutcome, setTradeModalOutcome] = useState<'HOME' | 'DRAW' | 'AWAY'>('HOME');

  // User Positions & Data
  const [userPositions, setUserPositions] = useState<UserPredictionPosition[]>(INITIAL_USER_POSITIONS);
  const [proofs] = useState<MerkleProofItem[]>(INITIAL_MERKLE_PROOFS);
  const [edgeAlerts] = useState<EdgeAlert[]>(INITIAL_EDGE_ALERTS);

  // Feedback Modal
  const [feedbackOpen, setFeedbackOpen] = useState<boolean>(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'LIVE' | 'UPCOMING' | 'RESOLVED'>('ALL');

  // Subscribe to real-time TxLINE SSE stream
  useEffect(() => {
    const unsubscribe = txLineSSEStream.subscribe((event) => {
      setLatestSSE(event);
      setEventCount(txLineSSEStream.getEventCount());
      setSseConnected(txLineSSEStream.getStatus());

      // Dynamically update match odds/scores if event matches
      if (event.homeOdds || event.drawOdds || event.awayOdds || event.score) {
        setMatches((prevMatches) =>
          prevMatches.map((m) => {
            if (m.id === event.matchId) {
              const newHomeOdds = event.homeOdds || m.homeOdds;
              const newDrawOdds = event.drawOdds || m.drawOdds;
              const newAwayOdds = event.awayOdds || m.awayOdds;

              // Recalculate implied probabilities
              const totalMargin = (1 / newHomeOdds) + (1 / newDrawOdds) + (1 / newAwayOdds);
              const homeImplied = parseFloat(((1 / newHomeOdds / totalMargin) * 100).toFixed(1));
              const drawImplied = parseFloat(((1 / newDrawOdds / totalMargin) * 100).toFixed(1));
              const awayImplied = parseFloat(((1 / newAwayOdds / totalMargin) * 100).toFixed(1));

              return {
                ...m,
                homeOdds: newHomeOdds,
                drawOdds: newDrawOdds,
                awayOdds: newAwayOdds,
                homeImplied,
                drawImplied,
                awayImplied,
                homeScore: event.score ? parseInt(event.score.split('-')[0]) : m.homeScore,
                awayScore: event.score ? parseInt(event.score.split('-')[1]) : m.awayScore,
              };
            }
            return m;
          })
        );

        // Append to history for real-time chart rendering
        setOddsHistory((prev) => {
          const currentList = prev[event.matchId] || [];
          const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const newPoint: OddsHistoryPoint = {
            time: `${nowTime} (Live)`,
            homeOdds: event.homeOdds || currentList[currentList.length - 1]?.homeOdds || 2.15,
            drawOdds: event.drawOdds || currentList[currentList.length - 1]?.drawOdds || 3.30,
            awayOdds: event.awayOdds || currentList[currentList.length - 1]?.awayOdds || 3.40,
            homeProb: 47.5,
            drawProb: 28.5,
            awayProb: 30.0,
            communityProb: 58.2,
          };
          return {
            ...prev,
            [event.matchId]: [...currentList, newPoint],
          };
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const selectedMatch = matches.find((m) => m.id === selectedMatchId) || matches[0];
  const selectedHistory = oddsHistory[selectedMatchId] || MOCK_ODDS_HISTORY['wc2026-m1'];

  // Open Trade Modal handler
  const handleOpenTrade = (match: Match, outcome: 'HOME' | 'DRAW' | 'AWAY') => {
    setTradeModalMatch(match);
    setTradeModalOutcome(outcome);
  };

  const handlePositionCreated = (newPos: UserPredictionPosition) => {
    setUserPositions((prev) => [newPos, ...prev]);
  };

  // Filtered matches
  const filteredMatches = matches.filter((m) => {
    const matchesSearch =
      m.homeTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.awayTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.stage.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter === 'ALL') return matchesSearch;
    return matchesSearch && m.status === statusFilter;
  });

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-pitch selection:text-white flex flex-col">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sseConnected={sseConnected}
        eventCount={eventCount}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />

      {/* Live Ticker Bar */}
      <LiveTickerBar
        matches={matches}
        latestSSE={latestSSE}
        onSelectMatch={(id) => {
          setSelectedMatchId(id);
          setActiveTab('terminal');
        }}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        
        {/* Landing Hero View (Only on dashboard view) */}
        {activeTab === 'dashboard' && (
          <HeroBanner
            onOpenTerminal={() => setActiveTab('terminal')}
            onOpenProofs={() => setActiveTab('proofs')}
          />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          
          {/* Global Filter Bar */}
          <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_#000000] flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-black absolute left-3 top-3.5 stroke-[3]" />
              <input
                type="text"
                placeholder="Search team or stage (e.g. USA, Group A)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-3 border-black pl-9 pr-3 py-2 font-mono font-bold text-xs uppercase focus:outline-none focus:ring-2 focus:ring-pitch shadow-[2px_2px_0px_#000000]"
              />
            </div>

            {/* Status Filter Tabs */}
            <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto">
              {(['ALL', 'LIVE', 'UPCOMING', 'RESOLVED'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 font-mono text-xs font-black uppercase border-2 border-black transition-all ${
                    statusFilter === st
                      ? 'bg-pitch text-white shadow-[3px_3px_0px_#000000] -translate-y-0.5'
                      : 'bg-white text-black hover:bg-gray-100'
                  }`}
                >
                  {st === 'LIVE' ? '🔴 LIVE' : st}
                </button>
              ))}
            </div>

          </div>

          {/* TAB 1: LIVE MARKETS OVERVIEW GRID */}
          {(activeTab === 'dashboard' || activeTab === 'markets') && (
            <section className="space-y-6">
              
              <div className="flex items-center justify-between border-b-4 border-black pb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-pitch border-2 border-black text-white font-black flex items-center justify-center text-sm shadow-[2px_2px_0px_#000]">
                    ⚽
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-black uppercase tracking-tight">
                    2026 WORLD CUP MATCHES ({filteredMatches.length})
                  </h2>
                </div>

                <span className="font-mono text-xs font-bold text-gray-700 hidden sm:inline-block">
                  CLICK ANY CARD FOR TRADINGVIEW CHART
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMatches.map((match) => (
                  <MatchCard
                    key={match.id}
                    match={match}
                    isSelected={match.id === selectedMatchId}
                    onSelect={(id) => {
                      setSelectedMatchId(id);
                      setActiveTab('terminal');
                    }}
                    onTrade={handleOpenTrade}
                  />
                ))}
              </div>

            </section>
          )}

          {/* TAB 2: TRADING TERMINAL */}
          {activeTab === 'terminal' && (
            <section className="space-y-8">
              <TradingChart
                match={selectedMatch}
                history={selectedHistory}
                onTrade={handleOpenTrade}
              />

              {/* Match Selector Strip under chart */}
              <div className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000000]">
                <h3 className="font-black text-lg text-black uppercase mb-4 border-b-2 border-black pb-2">
                  SELECT MATCH FOR TERMINAL ANALYTICS:
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {matches.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMatchId(m.id)}
                      className={`p-2.5 border-3 border-black text-left font-mono transition-all ${
                        m.id === selectedMatchId
                          ? 'bg-pitch text-white shadow-[4px_4px_0px_#000000] -translate-y-0.5'
                          : 'bg-white text-black hover:bg-gray-100'
                      }`}
                    >
                      <div className="text-[10px] font-bold opacity-80">{m.stage.split('—')[0]}</div>
                      <div className="font-black text-xs uppercase">{m.homeCode} vs {m.awayCode}</div>
                      <div className="text-[11px] font-bold text-gold">@{m.homeOdds.toFixed(2)}</div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* TAB 3: PROOF EXPLORER */}
          {activeTab === 'proofs' && (
            <ProofExplorer proofs={proofs} />
          )}

          {/* TAB 4: PROBABILITY HEATMAP & MATRIX */}
          {activeTab === 'heatmap' && (
            <ImpliedHeatmap
              matches={matches}
              onSelectMatch={(id) => {
                setSelectedMatchId(id);
                setActiveTab('terminal');
              }}
              onTrade={handleOpenTrade}
            />
          )}

          {/* TAB 5: EDGE AI ALERTS */}
          {activeTab === 'edge' && (
            <EdgeAlerts
              alerts={edgeAlerts}
              matches={matches}
              onTradeMatch={handleOpenTrade}
            />
          )}

          {/* TAB 6: COMMUNITY PULSE */}
          {activeTab === 'community' && (
            <CommunityPulse
              userPositions={userPositions}
              onOpenTrade={(id) => {
                setSelectedMatchId(id);
                setActiveTab('terminal');
              }}
            />
          )}

        </div>

      </main>

      {/* Prediction Execution Modal */}
      {tradeModalMatch && (
        <PredictionModal
          match={tradeModalMatch}
          selectedOutcome={tradeModalOutcome}
          onClose={() => setTradeModalMatch(null)}
          onPositionCreated={handlePositionCreated}
        />
      )}

      {/* Hackathon Feedback Modal */}
      {feedbackOpen && (
        <FeedbackModal onClose={() => setFeedbackOpen(false)} />
      )}

      {/* Footer */}
      <Footer onOpenFeedback={() => setFeedbackOpen(true)} />

    </div>
  );
};

export default App;

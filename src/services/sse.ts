import type { TxLineSSEEvent, Match } from '../types';

type SSECallback = (event: TxLineSSEEvent) => void;

class TxLineSSEStreamManager {
  private listeners: Set<SSECallback> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private isConnected: boolean = false;
  private eventCount: number = 0;

  constructor() {
    this.startStreaming();
  }

  public subscribe(callback: SSECallback): () => void {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  public getStatus(): boolean {
    return this.isConnected;
  }

  public getEventCount(): number {
    return this.eventCount;
  }

  private startStreaming() {
    this.isConnected = true;
    
    // Simulate real-time SSE stream events coming from TxLINE high-frequency sports data feeds
    const eventTemplates = [
      {
        type: 'ODDS_SHIFT' as const,
        matchId: 'wc2026-m1',
        matchTitle: 'USA vs Mexico',
        message: 'TxLINE Odds Shift: USA Home Win implied prob +2.4%',
        detail: 'USA odds shifted 2.20 ➔ 2.15 following sustained attack.',
        homeOdds: 2.15,
        drawOdds: 3.30,
        awayOdds: 3.40,
      },
      {
        type: 'SHARP_ORDER' as const,
        matchId: 'wc2026-m2',
        matchTitle: 'Brazil vs Argentina',
        message: 'Sharp Money Alert: 250 SOL liquidity added to Draw pool',
        detail: 'Solana Devnet transaction signature verified: 4x9b...1c0d',
      },
      {
        type: 'SCORE_UPDATE' as const,
        matchId: 'wc2026-m1',
        matchTitle: 'USA vs Mexico',
        message: 'MATCH EVENT (78\'): USA 2 - 1 Mexico (Pulisic 74\')',
        detail: 'Key pass xG index increased to 2.14 for USA',
        score: '2 - 1',
      },
      {
        type: 'VAR_CHECK' as const,
        matchId: 'wc2026-m2',
        matchTitle: 'Brazil vs Argentina',
        message: 'VAR OVERRULED: Penalty Kick confirmed for Argentina (64\')',
        detail: 'TxLINE stream probability recalculation in progress...',
      },
      {
        type: 'ODDS_SHIFT' as const,
        matchId: 'wc2026-m3',
        matchTitle: 'France vs England',
        message: 'Pre-match Liquidity Surge: France Win odds 2.35 ➔ 2.30',
        detail: 'Volume spike: +450 SOL on France outcome',
        homeOdds: 2.30,
        drawOdds: 3.25,
        awayOdds: 3.00,
      },
      {
        type: 'RED_CARD' as const,
        matchId: 'wc2026-m2',
        matchTitle: 'Brazil vs Argentina',
        message: 'RED CARD (68\'): Brazil down to 10 men!',
        detail: 'Argentina implied win probability jumped to 35.7%',
        homeOdds: 2.45,
        drawOdds: 3.10,
        awayOdds: 2.80,
      },
      {
        type: 'MERKLE_SETTLEMENT' as const,
        matchId: 'wc2026-m5',
        matchTitle: 'Japan vs Netherlands',
        message: 'On-Chain Merkle Settlement Verified on Solana Devnet',
        detail: 'Root: 0x8f3a99bc...47a1 | Slot: 294810294',
      }
    ];

    let index = 0;
    this.intervalId = setInterval(() => {
      if (this.listeners.size === 0) return;

      const template = eventTemplates[index % eventTemplates.length];
      index++;
      this.eventCount++;

      const sseEvent: TxLineSSEEvent = {
        id: `sse-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        matchId: template.matchId,
        matchTitle: template.matchTitle,
        type: template.type,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        message: template.message,
        detail: template.detail,
        homeOdds: template.homeOdds,
        drawOdds: template.drawOdds,
        awayOdds: template.awayOdds,
        score: template.score,
      };

      this.listeners.forEach((cb) => cb(sseEvent));
    }, 4500); // Trigger every 4.5 seconds for active feel
  }

  public stopStreaming() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isConnected = false;
  }
}

export const txLineSSEStream = new TxLineSSEStreamManager();

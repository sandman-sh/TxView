export type MatchStatus = 'LIVE' | 'UPCOMING' | 'RESOLVED';

export interface Match {
  id: string;
  homeTeam: string;
  homeCode: string;
  homeFlag: string;
  awayTeam: string;
  awayCode: string;
  awayFlag: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  minute: string;
  stage: string;
  homeOdds: number;
  drawOdds: number;
  awayOdds: number;
  homeImplied: number;
  drawImplied: number;
  awayImplied: number;
  communityHomeProb: number;
  communityDrawProb: number;
  communityAwayProb: number;
  volumeSol: number;
  totalPositions: number;
}

export interface OddsHistoryPoint {
  time: string;
  homeOdds: number;
  drawOdds: number;
  awayOdds: number;
  homeProb: number;
  drawProb: number;
  awayProb: number;
  communityProb: number;
}

export interface TxLineSSEEvent {
  id: string;
  matchId: string;
  matchTitle: string;
  type: 'SCORE_UPDATE' | 'ODDS_SHIFT' | 'VAR_CHECK' | 'RED_CARD' | 'SHARP_ORDER' | 'MERKLE_SETTLEMENT';
  timestamp: string;
  message: string;
  detail?: string;
  homeOdds?: number;
  awayOdds?: number;
  drawOdds?: number;
  score?: string;
}

export interface MerkleProofItem {
  id: string;
  matchId: string;
  matchTitle: string;
  finalScore: string;
  winner: string;
  merkleRoot: string;
  leafHash: string;
  solanaTxSignature: string;
  slotNumber: number;
  settlementTime: string;
  verified: boolean;
  proofPath: string[];
}

export interface UserPredictionPosition {
  id: string;
  matchId: string;
  matchTitle: string;
  prediction: 'HOME' | 'DRAW' | 'AWAY';
  teamName: string;
  amountSol: number;
  oddsAtEntry: number;
  txSignature: string;
  status: 'ACTIVE' | 'WON' | 'LOST';
  timestamp: string;
  potentialPayoutSol: number;
}

export interface EdgeAlert {
  id: string;
  matchId: string;
  matchTitle: string;
  type: 'VALUE_BET' | 'SHARP_MONEY' | 'ODDS_DIVERGENCE';
  title: string;
  evPercent: number;
  confidence: 'HIGH' | 'MEDIUM' | 'EXTREME';
  summary: string;
  recommendedPick: string;
  timestamp: string;
}

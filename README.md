# TxView: High-Performance World Cup Prediction Market Terminal

![TxView Banner](./public/banner.png)

TxView is a real-time prediction market analytics dashboard and social trading terminal for the 2026 FIFA World Cup, powered by the TxLINE Server-Sent Events (SSE) data stream and the Solana blockchain.

Designed for high performance, reliability, and extreme usability, TxView offers traders, analysts, and Web3 enthusiasts a unified interface to track live implied probabilities, place verifiable prediction stakes, and explore on-chain cryptographic settlement proofs.

---

## 🚀 Key Features

*   **Real-time TxLINE SSE Feed**: Low-latency streaming of match minute markers, scores, event commentary, and odds shifts.
*   **TradingView-Inspired Charts**: Interactive charts using Recharts for decimal odds movement, implied probability percentages, and consensus vs. community sentiment.
*   **Solana Devnet Integration**: Connect wallets (Phantom, Solflare, etc.) to sign and execute prediction transactions using devnet SOL.
*   **Verifiable Merkle Settlements**: View recent settled matches and manually verify cryptographic SHA-256 Merkle proofs on-chain to check verifiability.
*   **Edge Value bet Scanner**: High Expected Value (EV) scanner and sharp money trackers showing prediction discrepancies.
*   **Community Pulse & Leaderboard**: Real-time ticker of community prediction placements and top predictor address rankings.

---

## 🛠️ Tech Stack

*   **Frontend**: React (TypeScript), Vite
*   **Styling**: CSS with Custom Variable Theme (Clean High-Contrast style with bold borders, pure white backgrounds, and gold/green accents)
*   **State & Async**: React Context, TxLINE Event Emitter
*   **Charts**: Recharts (Custom Area/Line canvas)
*   **Web3 Client**: `@solana/web3.js`, `@solana/wallet-adapter`

---

## ⚙️ Quick Start & Installation

To run this project locally, follow these simple steps:

### 1. Clone the Repository
```bash
git clone https://github.com/sandman-sh/TxView.git
cd TxView
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
The server will boot and run on `http://localhost:3000` (or `http://localhost:3001` if port 3000 is occupied).

### 4. Build for Production
```bash
npm run build
```

---

## 📂 Project Structure

```
├── public/
│   └── banner.png             # Project banner asset
├── src/
│   ├── components/            # UI components (Navbar, Chart, Modal, etc.)
│   ├── context/               # Solana wallet context providers
│   ├── data/                  # Mock data structures and initial states
│   ├── services/              # SSE stream engine, Solana Web3 transaction builders
│   ├── types/                 # TypeScript interfaces
│   ├── index.css              # Custom High-Contrast design system variables
│   ├── App.tsx                # Application shell and tab routing
│   └── main.tsx               # App entrypoint
├── index.html                 # Base HTML wrapper
└── tailwind.config.js         # Base configurations
```

---

## 🛡️ Verify Verification Engine

The Merkle proof verification operates client-side inside `src/services/solana.ts` using SHA-256 leaf and node hashes. To test:
1. Navigate to the **Proofs Explorer** tab.
2. Select any resolved match.
3. Click **Verify Merkle Proof** to cryptographically verify the integrity of the score and winner resolution.

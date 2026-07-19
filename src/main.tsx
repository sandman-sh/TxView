import React from 'react';
import ReactDOM from 'react-dom/client';
import { WalletContextProvider } from './context/WalletContextProvider';
import { App } from './App';
import '@solana/wallet-adapter-react-ui/styles.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WalletContextProvider>
      <App />
    </WalletContextProvider>
  </React.StrictMode>
);

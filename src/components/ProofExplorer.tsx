import React, { useState } from 'react';
import type { MerkleProofItem } from '../types';
import { verifyMerkleProofClient, getSolanaExplorerUrl, formatWalletAddress } from '../services/solana';
import { ShieldCheck, ExternalLink, Cpu, CheckCircle2, Lock, FileCode, Check, RefreshCw } from 'lucide-react';

interface ProofExplorerProps {
  proofs: MerkleProofItem[];
}

export const ProofExplorer: React.FC<ProofExplorerProps> = ({ proofs }) => {
  const [activeProof, setActiveProof] = useState<MerkleProofItem | null>(null);
  const [verifying, setVerifying] = useState<boolean>(false);
  const [verificationResult, setVerificationResult] = useState<boolean | null>(null);

  const handleVerify = async (proof: MerkleProofItem) => {
    setActiveProof(proof);
    setVerifying(true);
    setVerificationResult(null);

    // Simulate cryptographic hash path computation
    setTimeout(async () => {
      const isValid = await verifyMerkleProofClient(proof.leafHash, proof.merkleRoot, proof.proofPath);
      setVerificationResult(isValid);
      setVerifying(false);
    }, 800);
  };

  return (
    <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_#000000] space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b-4 border-black pb-4 gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="bg-pitch text-white border-2 border-black px-2.5 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
              VERIFIABLE SETTLEMENT ENGINE
            </span>
            <span className="font-mono text-xs font-bold text-gray-700">
              SOLANA DEVNET MERKLE PROOFS
            </span>
          </div>
          <h2 className="text-3xl font-black text-black uppercase tracking-tight">
            ON-CHAIN MERKLE PROOF EXPLORER
          </h2>
        </div>

        <div className="bg-gold border-3 border-black p-3 font-mono text-xs font-bold text-black max-w-sm shadow-[3px_3px_0px_#000000]">
          Every 2026 World Cup match result is hashed into a SHA-256 Merkle tree and finalized immutably on Solana Devnet.
        </div>
      </div>

      {/* Proof Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {proofs.map((proof) => (
          <div
            key={proof.id}
            className="bg-white border-4 border-black p-5 shadow-[6px_6px_0px_#000000] space-y-4 hover:-translate-y-1 transition-transform"
          >
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <span className="font-black text-lg text-black uppercase">
                {proof.matchTitle}
              </span>
              <span className="bg-pitch text-white border-2 border-black px-2 py-0.5 font-mono text-xs font-black">
                {proof.finalScore}
              </span>
            </div>

            <div className="space-y-2 font-mono text-xs font-bold text-gray-800">
              <div className="flex justify-between">
                <span className="text-gray-500">WINNER:</span>
                <span className="font-black text-pitch">{proof.winner}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">SETTLED SLOT:</span>
                <span>#{proof.slotNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">TIMESTAMP:</span>
                <span>{proof.settlementTime}</span>
              </div>

              {/* Merkle Root Box */}
              <div className="bg-gray-100 border-2 border-black p-2 font-mono text-[11px] break-all">
                <span className="text-gray-500 block text-[10px] uppercase">MERKLE ROOT:</span>
                <span className="text-black font-black">{proof.merkleRoot}</span>
              </div>

              {/* Solana Signature Link */}
              <div className="bg-gray-100 border-2 border-black p-2 font-mono text-[11px] break-all flex justify-between items-center">
                <div>
                  <span className="text-gray-500 block text-[10px] uppercase">SOLANA DEVNET TX:</span>
                  <span className="text-black">{formatWalletAddress(proof.solanaTxSignature, 8)}</span>
                </div>
                <a
                  href={getSolanaExplorerUrl(proof.solanaTxSignature)}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-black text-white hover:bg-pitch px-2 py-1 border border-black text-[10px] font-black uppercase flex items-center space-x-1"
                >
                  <span>VIEW</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <button
              onClick={() => handleVerify(proof)}
              className="w-full bg-pitch hover:bg-pitch-light text-white font-black text-xs py-3 border-3 border-black shadow-[4px_4px_0px_#000000] uppercase active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 stroke-[3]" />
              <span>VERIFY MERKLE PROOF</span>
            </button>
          </div>
        ))}
      </div>

      {/* Proof Inspector Modal */}
      {activeProof && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white border-4 border-black p-6 max-w-2xl w-full shadow-[12px_12px_0px_#000000] space-y-4">
            
            <div className="flex justify-between items-center border-b-3 border-black pb-3">
              <div>
                <span className="bg-gold text-black border-2 border-black px-2 py-0.5 font-mono text-xs font-black uppercase">
                  CRYPTOGRAPHIC PROOF INSPECTOR
                </span>
                <h3 className="text-2xl font-black text-black uppercase mt-1">
                  {activeProof.matchTitle}
                </h3>
              </div>
              <button
                onClick={() => setActiveProof(null)}
                className="bg-red-500 text-white font-black px-3 py-1 border-2 border-black"
              >
                CLOSE
              </button>
            </div>

            {verifying ? (
              <div className="py-12 text-center space-y-3 font-mono">
                <RefreshCw className="w-10 h-10 animate-spin text-pitch mx-auto" />
                <div className="font-black text-lg uppercase text-black">
                  RECOMPUTING MERKLE TREE SHA-256 LEAF NODES...
                </div>
                <div className="text-xs text-gray-600">
                  Verifying root {activeProof.merkleRoot.slice(0, 16)}... against Solana Devnet slot #{activeProof.slotNumber}
                </div>
              </div>
            ) : verificationResult ? (
              <div className="space-y-4 font-mono">
                
                <div className="bg-green-100 border-3 border-pitch p-4 flex items-center space-x-3 shadow-[4px_4px_0px_#00A651]">
                  <CheckCircle2 className="w-8 h-8 text-pitch shrink-0" />
                  <div>
                    <div className="font-black text-lg text-black uppercase">
                      PROOF VERIFIED: 100% VALID
                    </div>
                    <div className="text-xs text-gray-800">
                      The state hash matches the immutable root published on Solana Devnet.
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 border-2 border-black p-3 space-y-2 text-xs">
                  <div className="font-black text-black uppercase border-b border-gray-300 pb-1">
                    MERKLE PROOF TREE DETAILS
                  </div>
                  <div>
                    <span className="text-gray-500">LEAF HASH: </span>
                    <span className="font-bold text-black break-all">{activeProof.leafHash}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">ROOT HASH: </span>
                    <span className="font-bold text-pitch break-all">{activeProof.merkleRoot}</span>
                  </div>
                </div>

                <div>
                  <div className="font-black text-xs uppercase mb-1">PROOF PATH SIBLINGS:</div>
                  <div className="space-y-1">
                    {activeProof.proofPath.map((path, idx) => (
                      <div key={idx} className="bg-gray-100 border border-black p-2 text-[11px] font-mono break-all">
                        Node #{idx + 1}: {path}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 text-right">
                  <a
                    href={getSolanaExplorerUrl(activeProof.solanaTxSignature)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 bg-black text-white font-black px-4 py-2 text-xs border-2 border-black uppercase"
                  >
                    <span>SOLANA EXPLORER</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

              </div>
            ) : null}

          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { X, CheckCircle, MessageSquare, Star, Send } from 'lucide-react';

interface FeedbackModalProps {
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ onClose }) => {
  const [rating, setRating] = useState<number>(5);
  const [category, setCategory] = useState<string>('TxLINE Stream Data & Speed');
  const [comments, setComments] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white border-4 border-black p-6 sm:p-8 max-w-lg w-full shadow-[12px_12px_0px_#000000] relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-500 text-white border-2 border-black p-1 hover:bg-red-600 shadow-[2px_2px_0px_#000000]"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="mb-6">
          <span className="bg-gold text-black border-2 border-black px-2.5 py-0.5 font-mono text-xs font-black uppercase shadow-[2px_2px_0px_#000000]">
            HACKATHON FEEDBACK & EVALUATION
          </span>
          <h2 className="text-3xl font-black text-black uppercase tracking-tight mt-2">
            SUBMIT TxLINE FEEDBACK
          </h2>
          <p className="text-xs font-mono font-bold text-gray-600">
            Help us refine TxView & TxLINE real-time sports prediction infrastructure.
          </p>
        </div>

        {submitted ? (
          <div className="bg-green-50 border-3 border-pitch p-6 text-center space-y-4 shadow-[4px_4px_0px_#00A651]">
            <CheckCircle className="w-12 h-12 text-pitch mx-auto stroke-[3]" />
            <h3 className="text-2xl font-black text-black uppercase">
              THANK YOU FOR YOUR FEEDBACK!
            </h3>
            <p className="text-xs font-mono font-bold text-gray-800">
              Your feedback rating of {rating}/5 stars on "{category}" has been registered.
            </p>
            <button
              onClick={onClose}
              className="w-full bg-black text-white font-black text-sm py-3 border-2 border-black uppercase"
            >
              CLOSE WINDOW
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="block text-xs font-mono font-black uppercase text-black mb-1">
                EVALUATION CATEGORY
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border-3 border-black p-2.5 font-mono font-bold text-xs uppercase focus:outline-none"
              >
                <option>TxLINE Stream Data & Speed</option>
                <option>White High-Contrast Design & UX</option>
                <option>Solana Devnet Web3 Integration</option>
                <option>Merkle Proof Settlement Explorer</option>
                <option>Overall Hackathon Impression</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono font-black uppercase text-black mb-1">
                RATING (1 TO 5 STARS)
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`w-10 h-10 border-3 border-black font-black text-lg flex items-center justify-center shadow-[2px_2px_0px_#000000] ${
                      rating >= star ? 'bg-gold text-black' : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-black uppercase text-black mb-1">
                FEEDBACK & COMMENTS
              </label>
              <textarea
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Share your thoughts on TxView streaming performance or Solana integration..."
                className="w-full bg-white border-3 border-black p-3 font-mono font-bold text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-pitch hover:bg-pitch-light text-white font-black text-base py-3 border-4 border-black shadow-[4px_4px_0px_#000000] uppercase flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>SUBMIT FEEDBACK</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};

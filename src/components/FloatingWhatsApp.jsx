import React, { useState } from 'react';
import { MessageSquare, X, Send, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/companyData';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const defaultMsg = "Hello R.J.I ENGG WORKS,\n\nI am contacting you regarding tooling and manufacturing requirements.\n\nPlease connect with me.";

  const handleSend = (e) => {
    e.preventDefault();
    const textToSend = customMsg.trim() || defaultMsg;
    const url = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Quick WhatsApp Dispatch Popover */}
      {isOpen && (
        <div className="mb-3 w-80 bg-surface border border-border-active p-4 shadow-2xl animate-fadeIn crosshair-corner">
          <div className="flex justify-between items-center border-b border-border-subtle pb-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-none bg-[#22C55E] animate-pulse"></span>
              <span className="font-display text-sm font-semibold uppercase text-text-primary">
                R.J.I Tool Room WhatsApp
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-text-muted hover:text-text-primary p-1"
              aria-label="Close WhatsApp card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-text-muted mb-3 font-sans leading-relaxed">
            Connect directly with <strong className="text-text-primary">Anurag / Anil Kumar</strong> for immediate inquiries, CAD reviews, or tooling feasibility.
          </p>

          <form onSubmit={handleSend} className="space-y-2">
            <textarea
              rows={3}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="Type your tooling or moulding requirement..."
              className="w-full bg-surface-subtle border border-border-subtle p-2 text-xs text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none resize-none font-mono"
            />
            <button
              type="submit"
              className="w-full py-2 bg-[#22C55E] hover:bg-[#1ea750] text-black font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors font-bold"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send via WhatsApp</span>
            </button>
          </form>

          <div className="mt-2 text-[10px] font-mono text-text-dim text-center">
            DIRECT: +91 9821191970 &bull; +91 9818970039
          </div>
        </div>
      )}

      {/* Persistent Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 bg-surface-elevated border border-border-active hover:border-brand-red text-text-primary shadow-2xl transition-all duration-200 group chamfer-cut-sm"
        aria-label="Open WhatsApp Chat"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full bg-[#22C55E] opacity-75"></span>
          <span className="relative inline-flex h-3 w-3 bg-[#22C55E]"></span>
        </span>
        <div className="flex flex-col items-start font-mono text-left">
          <span className="text-[10px] text-text-dim tracking-wider uppercase leading-none">
            DIRECT DISPATCH
          </span>
          <span className="text-xs font-semibold text-text-primary group-hover:text-brand-red transition-colors mt-0.5 leading-none">
            WhatsApp Us
          </span>
        </div>
        <MessageSquare className="w-4 h-4 text-[#22C55E] ml-1" />
      </button>
    </div>
  );
}

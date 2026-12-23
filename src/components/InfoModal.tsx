import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { FooterInfoItem } from '../data/siteData';

interface InfoModalProps {
  item: FooterInfoItem | null;
  onClose: () => void;
}

export function InfoModal({ item, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#101010]/85 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg border border-[#F3F0E8]/20 bg-[#101010] p-7 text-[#F3F0E8] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F3F0E8]/15 pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#D5FF3F]">
              {item.label}
            </p>
            <h3 id="info-modal-title" className="mt-2 font-display text-2xl font-bold">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F3F0E8]/20 text-[#F3F0E8] transition-colors hover:border-[#D5FF3F] hover:text-[#D5FF3F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#F3F0E8]/80 sm:text-base">
          {item.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] bg-[#D5FF3F] px-6 py-2 font-mono text-xs font-medium uppercase tracking-widest text-[#101010] transition-opacity hover:opacity-90"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

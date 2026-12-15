import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LegalPageContent } from '../types/editorial';

interface LegalModalProps {
  page: LegalPageContent | null;
  onClose: () => void;
}

export function LegalModal({ page, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!page) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [page, onClose]);

  if (!page) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#FBF9F5] dark:bg-[#1A1917] text-[#181715] dark:text-[#F4F1EA] border border-[#E4DFD5] dark:border-[#2C2A27] p-6 sm:p-10 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E4DFD5] dark:border-[#2C2A27]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#6E6A63] dark:text-[#9C968C]">
              Meridian Press · Updated {page.updatedAt}
            </p>
            <h2
              id="legal-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold mt-2 text-[#181715] dark:text-[#F4F1EA]"
            >
              {page.title}
            </h2>
            <p className="text-sm text-[#6E6A63] dark:text-[#9C968C] mt-2 leading-relaxed">
              {page.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 text-[#6E6A63] hover:text-[#181715] dark:text-[#9C968C] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-5 text-[15px] leading-relaxed text-[#2C2A27] dark:text-[#DDD8CE]">
          {page.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-5 border-t border-[#E4DFD5] dark:border-[#2C2A27] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110] hover:opacity-90 transition-opacity cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

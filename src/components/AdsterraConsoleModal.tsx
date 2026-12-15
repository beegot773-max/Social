import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import { AdSlotId, AdsterraSettings } from '../types/editorial';

interface AdsterraConsoleModalProps {
  isOpen: boolean;
  initialFocusSlot?: AdSlotId | null;
  settings: AdsterraSettings;
  onUpdate: (next: AdsterraSettings) => void;
  onReset: () => void;
  onClose: () => void;
}

const SLOT_ORDER: AdSlotId[] = [
  'header_leaderboard',
  'sidebar_rectangle',
  'in_article_native',
  'in_feed_banner',
  'sidebar_skyscraper',
  'global_social_bar'
];

export function AdsterraConsoleModal({
  isOpen,
  initialFocusSlot,
  settings,
  onUpdate,
  onReset,
  onClose
}: AdsterraConsoleModalProps) {
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const exportSnippet = useMemo(() => {
    const activeSlots = SLOT_ORDER.map((id) => settings.slots[id]).filter((s) => s.enabled);
    const metaLine = settings.verificationMetaTag.trim()
      ? `<!-- Adsterra Domain Verification -->\n<meta name="adsterra-site-verification" content="${settings.verificationMetaTag.trim()}" />\n\n`
      : '';

    const zoneLines = activeSlots
      .map((slot) => {
        const keyPart = slot.adsterraKey.trim() || 'YOUR_ADSTERRA_ZONE_KEY';
        const urlPart =
          slot.customScriptUrl.trim() ||
          `https://www.highperformanceformat.com/${keyPart}/invoke.js`;
        return `<!-- ${slot.name} (${slot.dimensions}) -->\n<script src="${urlPart}"></script>`;
      })
      .join('\n\n');

    return `${metaLine}${zoneLines}`;
  }, [settings]);

  if (!isOpen) return null;

  const updateSlot = (
    slotId: AdSlotId,
    patch: Partial<AdsterraSettings['slots'][AdSlotId]>
  ) => {
    onUpdate({
      ...settings,
      slots: {
        ...settings.slots,
        [slotId]: {
          ...settings.slots[slotId],
          ...patch
        }
      }
    });
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(exportSnippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    } catch {
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adsterra-console-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#FBF9F5] dark:bg-[#1A1917] text-[#181715] dark:text-[#F4F1EA] border border-[#E4DFD5] dark:border-[#2C2A27] p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4DFD5] dark:border-[#2C2A27]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#B91C1C] dark:text-[#F87171] font-semibold">
              Publisher Monetization
            </p>
            <h2
              id="adsterra-console-title"
              className="font-serif text-2xl sm:text-3xl font-semibold mt-1"
            >
              Adsterra Zone & Verification Setup
            </h2>
            <p className="text-sm text-[#6E6A63] dark:text-[#9C968C] mt-1.5">
              Connect your Adsterra domain verification tag and zone keys. Changes apply live across all editorial pages and persist in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Adsterra setup"
            className="p-2 text-[#6E6A63] hover:text-[#181715] dark:text-[#9C968C] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="publisher-domain"
                className="block text-xs font-medium text-[#4A4742] dark:text-[#C4BEB4] mb-1.5"
              >
                Publisher Domain
              </label>
              <input
                id="publisher-domain"
                type="text"
                placeholder="e.g. meridianpress.com"
                value={settings.publisherDomain}
                onChange={(e) =>
                  onUpdate({ ...settings, publisherDomain: e.target.value })
                }
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#111110] border border-[#D3CBC0] dark:border-[#2C2A27] focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#EF4444]"
              />
            </div>

            <div>
              <label
                htmlFor="verification-meta"
                className="block text-xs font-medium text-[#4A4742] dark:text-[#C4BEB4] mb-1.5"
              >
                Adsterra Verification Content Token
              </label>
              <input
                id="verification-meta"
                type="text"
                placeholder="Paste verification meta content hash"
                value={settings.verificationMetaTag}
                onChange={(e) =>
                  onUpdate({ ...settings, verificationMetaTag: e.target.value })
                }
                className="w-full px-3 py-2 text-sm font-mono bg-white dark:bg-[#111110] border border-[#D3CBC0] dark:border-[#2C2A27] focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#EF4444]"
              />
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-[#F3EFE8] dark:bg-[#111110] border border-[#E4DFD5] dark:border-[#2C2A27]">
            <div>
              <p className="text-sm font-medium">Show Slot Blueprint Frames</p>
              <p className="text-xs text-[#6E6A63] dark:text-[#9C968C]">
                Displays labeled IAB placement guides when a zone does not yet have a live Adsterra key.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.showBlueprintGuides}
              onClick={() =>
                onUpdate({
                  ...settings,
                  showBlueprintGuides: !settings.showBlueprintGuides
                })
              }
              className={`px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                settings.showBlueprintGuides
                  ? 'bg-[#B91C1C] text-white dark:bg-[#EF4444]'
                  : 'bg-[#E4DFD5] text-[#4A4742] dark:bg-[#2C2A27] dark:text-[#C4BEB4]'
              }`}
            >
              {settings.showBlueprintGuides ? 'Visible' : 'Hidden'}
            </button>
          </div>

          <section className="space-y-4">
            <h3 className="font-serif text-lg font-semibold">
              Ad Placements (6 Zones)
            </h3>

            <div className="divide-y divide-[#E4DFD5] dark:divide-[#2C2A27] border border-[#E4DFD5] dark:border-[#2C2A27]">
              {SLOT_ORDER.map((slotId) => {
                const slot = settings.slots[slotId];
                const isFocused = initialFocusSlot === slotId;

                return (
                  <div
                    key={slotId}
                    className={`p-4 space-y-3 ${
                      isFocused ? 'bg-[#B91C1C]/[0.04] dark:bg-[#EF4444]/[0.06]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <span>{slot.name}</span>
                          <span className="text-xs font-mono font-normal text-[#6E6A63] dark:text-[#9C968C]">
                            {slot.dimensions}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E6A63] dark:text-[#9C968C] mt-0.5">
                          {slot.placementNote}
                        </p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={slot.enabled}
                        onClick={() => updateSlot(slotId, { enabled: !slot.enabled })}
                        className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          slot.enabled
                            ? 'bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110]'
                            : 'bg-[#E4DFD5] text-[#6E6A63] dark:bg-[#2C2A27] dark:text-[#9C968C]'
                        }`}
                      >
                        {slot.enabled ? 'Enabled' : 'Paused'}
                      </button>
                    </div>

                    {slot.enabled && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div>
                          <label className="block text-[11px] font-medium text-[#6E6A63] dark:text-[#9C968C] mb-1">
                            Adsterra atOptions Key
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. 9f3c2d8a1b4e..."
                            value={slot.adsterraKey}
                            onChange={(e) =>
                              updateSlot(slotId, { adsterraKey: e.target.value })
                            }
                            className="w-full px-3 py-1.5 text-xs font-mono bg-white dark:bg-[#111110] border border-[#D3CBC0] dark:border-[#2C2A27] focus:outline-none focus:border-[#B91C1C]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-[#6E6A63] dark:text-[#9C968C] mb-1">
                            Invoke Script URL (Optional Override)
                          </label>
                          <input
                            type="url"
                            placeholder="https://www.highperformanceformat.com/.../invoke.js"
                            value={slot.customScriptUrl}
                            onChange={(e) =>
                              updateSlot(slotId, { customScriptUrl: e.target.value })
                            }
                            className="w-full px-3 py-1.5 text-xs font-mono bg-white dark:bg-[#111110] border border-[#D3CBC0] dark:border-[#2C2A27] focus:outline-none focus:border-[#B91C1C]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-[#4A4742] dark:text-[#C4BEB4]">
                Generated Adsterra Embed Reference
              </p>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B91C1C] dark:text-[#F87171] hover:underline cursor-pointer"
              >
                {copiedSnippet ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSnippet ? 'Copied HTML' : 'Copy HTML Snippet'}</span>
              </button>
            </div>
            <pre className="p-3 text-[11px] font-mono overflow-x-auto bg-[#F3EFE8] dark:bg-[#111110] border border-[#E4DFD5] dark:border-[#2C2A27] text-[#4A4742] dark:text-[#C4BEB4]">
              {exportSnippet}
            </pre>
          </section>
        </div>

        <div className="pt-5 border-t border-[#E4DFD5] dark:border-[#2C2A27] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#6E6A63] dark:text-[#9C968C] hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110] hover:opacity-90 transition-opacity cursor-pointer"
          >
            Save & Return
          </button>
        </div>
      </div>
    </div>
  );
}

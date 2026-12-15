import { useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { AdSlotConfig, AdSlotId } from '../types/editorial';

interface AdSlotProps {
  slot: AdSlotConfig;
  showBlueprintGuides: boolean;
  onConfigureSlot: (slotId: AdSlotId) => void;
  className?: string;
}

function getSlotDimensions(slotId: AdSlotId): { width: number; height: number; containerClass: string } {
  switch (slotId) {
    case 'header_leaderboard':
    case 'in_feed_banner':
      return {
        width: 728,
        height: 90,
        containerClass: 'w-full max-w-[728px] min-h-[90px]'
      };
    case 'sidebar_rectangle':
      return {
        width: 300,
        height: 250,
        containerClass: 'w-full max-w-[300px] min-h-[250px]'
      };
    case 'sidebar_skyscraper':
      return {
        width: 300,
        height: 600,
        containerClass: 'w-full max-w-[300px] min-h-[600px]'
      };
    case 'in_article_native':
      return {
        width: 680,
        height: 160,
        containerClass: 'w-full min-h-[160px]'
      };
    default:
      return {
        width: 300,
        height: 250,
        containerClass: 'w-full max-w-[300px] min-h-[250px]'
      };
  }
}

function isSafeHttpsUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function sanitizeKey(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

export function AdSlot({
  slot,
  showBlueprintGuides,
  onConfigureSlot,
  className = ''
}: AdSlotProps) {
  const dims = getSlotDimensions(slot.id);
  const cleanKey = sanitizeKey(slot.adsterraKey);
  const hasValidScript = isSafeHttpsUrl(slot.customScriptUrl);
  const isLiveConfigured = Boolean(cleanKey || hasValidScript);

  const iframeSrcDoc = useMemo(() => {
    if (!isLiveConfigured) return '';
    const scriptSrc = hasValidScript
      ? slot.customScriptUrl.trim()
      : `https://www.highperformanceformat.com/${cleanKey}/invoke.js`;

    const atOptionsBlock = cleanKey
      ? `<script type="text/javascript">
          atOptions = {
            'key': '${cleanKey}',
            'format': 'iframe',
            'height': ${dims.height},
            'width': ${dims.width},
            'params': {}
          };
        </script>`
      : '';

    return `<!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            html, body { margin: 0; padding: 0; display: flex; align-items: center; justify-content: center; background: transparent; overflow: hidden; }
          </style>
        </head>
        <body>
          ${atOptionsBlock}
          <script type="text/javascript" src="${scriptSrc}"></script>
        </body>
      </html>`;
  }, [isLiveConfigured, hasValidScript, slot.customScriptUrl, cleanKey, dims.height, dims.width]);

  if (!slot.enabled) {
    return null;
  }

  if (!isLiveConfigured && !showBlueprintGuides) {
    return null;
  }

  return (
    <aside
      aria-label={`Advertisement: ${slot.name}`}
      className={`mx-auto flex flex-col items-center ${className}`}
    >
      <div className={`flex flex-col items-center ${dims.containerClass}`}>
        <div className="w-full flex items-center justify-between mb-1.5 text-[11px] tracking-wider uppercase text-[#6E6A63] dark:text-[#9C968C]">
          <span>Advertisement</span>
          <span className="font-mono tabular-nums">{slot.dimensions}</span>
        </div>

        {isLiveConfigured ? (
          <div className="w-full overflow-hidden border border-[#E4DFD5] dark:border-[#2C2A27] bg-[#F3EFE8] dark:bg-[#1A1917] flex items-center justify-center">
            <iframe
              title={`Adsterra ${slot.name}`}
              srcDoc={iframeSrcDoc}
              width={dims.width}
              height={dims.height}
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"
              className="border-0 max-w-full"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="w-full flex-1 border border-dashed border-[#D3CBC0] dark:border-[#3A3732] bg-[#F3EFE8]/70 dark:bg-[#1A1917]/70 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#181715] dark:text-[#F4F1EA]">
                Adsterra {slot.name}
              </p>
              <p className="text-xs text-[#6E6A63] dark:text-[#9C968C] mt-0.5">
                {slot.formatLabel} · {slot.placementNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onConfigureSlot(slot.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Attach Zone</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

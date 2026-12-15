import { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, Check, Share2 } from 'lucide-react';
import { AdSlotId, AdsterraSettings, Article } from '../types/editorial';
import { AdSlot } from './AdSlot';
import { EditorialImage } from './EditorialPlate';

interface ArticleReaderProps {
  article: Article;
  relatedArticles: Article[];
  isSaved: boolean;
  adSettings: AdsterraSettings;
  onBack: () => void;
  onOpenArticle: (article: Article) => void;
  onToggleSave: (articleId: string) => void;
  onConfigureAdSlot: (slotId: AdSlotId) => void;
}

export function ArticleReader({
  article,
  relatedArticles,
  isSaved,
  adSettings,
  onBack,
  onOpenArticle,
  onToggleSave,
  onConfigureAdSlot
}: ArticleReaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [article.id]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/#article=${article.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="relative">
      <div
        className="fixed top-0 left-0 right-0 h-[3px] z-40 origin-left bg-[#B91C1C] dark:bg-[#EF4444] pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E4DFD5] dark:border-[#2C2A27]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#4A4742] dark:text-[#C4BEB4] hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Front Page</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E4DFD5] dark:border-[#2C2A27] transition-colors cursor-pointer ${
                isSaved
                  ? 'text-[#B91C1C] dark:text-[#F87171] bg-[#B91C1C]/5 dark:bg-[#EF4444]/10'
                  : 'text-[#4A4742] dark:text-[#C4BEB4] hover:text-[#181715] dark:hover:text-[#F4F1EA]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E4DFD5] dark:border-[#2C2A27] text-[#4A4742] dark:text-[#C4BEB4] hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        <header className="max-w-4xl pt-8 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6A63] dark:text-[#9C968C]">
            <span className="font-semibold text-[#B91C1C] dark:text-[#F87171]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.readTimeMinutes} min read</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12] tracking-tight text-[#181715] dark:text-[#F4F1EA] mt-3">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A4742] dark:text-[#C4BEB4] max-w-3xl">
            {article.deck}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E4DFD5] dark:border-[#2C2A27] flex items-center gap-3 text-xs text-[#6E6A63] dark:text-[#9C968C]">
            <span className="font-semibold text-[#181715] dark:text-[#F4F1EA]">
              By {article.author}
            </span>
            <span aria-hidden="true">/</span>
            <span>{article.authorRole}</span>
          </div>
        </header>

        {article.imageUrl && (
          <figure className="mb-10">
            <EditorialImage
              src={article.imageUrl}
              alt={article.imageAlt}
              category={article.category}
              title={article.title}
              aspectClass="aspect-[16/9]"
            />
            {article.imageCaption && (
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#6E6A63] dark:text-[#9C968C]">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8">
            <div className="max-w-prose space-y-6 text-[16px] leading-[1.78] text-[#24221F] dark:text-[#E2DDD3]">
              {article.sections.map((section, sectionIdx) => (
                <div key={sectionIdx} className="space-y-5">
                  {section.heading && (
                    <h2 className="font-serif text-2xl font-semibold text-[#181715] dark:text-[#F4F1EA] pt-4">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className={sectionIdx === 0 && pIdx === 0 ? 'editorial-drop-cap' : ''}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {sectionIdx === 0 && article.pullQuote && (
                    <blockquote className="my-8 py-6 border-y border-[#E4DFD5] dark:border-[#2C2A27] font-serif italic text-xl sm:text-2xl leading-snug text-[#181715] dark:text-[#F4F1EA]">
                      “{article.pullQuote}”
                    </blockquote>
                  )}

                  {sectionIdx === 0 && (
                    <div className="py-4">
                      <AdSlot
                        slot={adSettings.slots.in_article_native}
                        showBlueprintGuides={adSettings.showBlueprintGuides}
                        onConfigureSlot={onConfigureAdSlot}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {relatedArticles.length > 0 && (
              <section className="mt-14 pt-8 border-t border-[#E4DFD5] dark:border-[#2C2A27]">
                <h3 className="font-serif text-xl font-semibold text-[#181715] dark:text-[#F4F1EA] mb-4">
                  Further Reading
                </h3>
                <div className="divide-y divide-[#E4DFD5] dark:divide-[#2C2A27]">
                  {relatedArticles.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenArticle(item)}
                      className="w-full py-4 text-left group cursor-pointer block"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#6E6A63] dark:text-[#9C968C]">
                        <span className="font-semibold text-[#B91C1C] dark:text-[#F87171]">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.readTimeMinutes} min read</span>
                      </div>
                      <p className="font-serif text-lg font-medium text-[#181715] dark:text-[#F4F1EA] group-hover:text-[#B91C1C] dark:group-hover:text-[#F87171] transition-colors mt-1">
                        {item.title}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            {article.marginNote && (
              <div className="p-5 bg-[#F3EFE8] dark:bg-[#1A1917] border border-[#E4DFD5] dark:border-[#2C2A27]">
                <p className="text-xs tracking-widest uppercase text-[#6E6A63] dark:text-[#9C968C]">
                  Editorial Note
                </p>
                <h3 className="font-serif text-lg font-semibold text-[#181715] dark:text-[#F4F1EA] mt-1.5">
                  {article.marginNote.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A4742] dark:text-[#C4BEB4] mt-2">
                  {article.marginNote.body}
                </p>
              </div>
            )}

            {article.dataTable && (
              <div className="p-5 border border-[#E4DFD5] dark:border-[#2C2A27]">
                <p className="text-xs tracking-widest uppercase text-[#6E6A63] dark:text-[#9C968C] mb-3">
                  {article.dataTable.caption}
                </p>
                <dl className="divide-y divide-[#E4DFD5] dark:divide-[#2C2A27]">
                  {article.dataTable.rows.map((row) => (
                    <div key={row.label} className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-xs text-[#4A4742] dark:text-[#C4BEB4]">{row.label}</dt>
                      <dd className="text-right font-mono tabular-nums">
                        <span className="text-sm font-medium text-[#181715] dark:text-[#F4F1EA]">
                          {row.value}
                        </span>
                        {row.delta && (
                          <span className="block text-[11px] text-[#6E6A63] dark:text-[#9C968C]">
                            {row.delta}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <AdSlot
              slot={adSettings.slots.sidebar_rectangle}
              showBlueprintGuides={adSettings.showBlueprintGuides}
              onConfigureSlot={onConfigureAdSlot}
            />

            <AdSlot
              slot={adSettings.slots.sidebar_skyscraper}
              showBlueprintGuides={adSettings.showBlueprintGuides}
              onConfigureSlot={onConfigureAdSlot}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}

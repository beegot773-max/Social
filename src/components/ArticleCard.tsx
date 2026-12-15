import { ArrowRight, Bookmark } from 'lucide-react';
import { Article } from '../types/editorial';
import { EditorialImage } from './EditorialPlate';

interface ArticleCardProps {
  article: Article;
  variant: 'lead' | 'feature' | 'dispatch';
  isSaved: boolean;
  onOpen: (article: Article) => void;
  onToggleSave: (articleId: string) => void;
}

export function ArticleCard({
  article,
  variant,
  isSaved,
  onOpen,
  onToggleSave
}: ArticleCardProps) {
  if (variant === 'lead') {
    return (
      <article className="group border-b border-[#E4DFD5] dark:border-[#2C2A27] pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <button
            type="button"
            onClick={() => onOpen(article)}
            className="lg:col-span-7 block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
          >
            <EditorialImage
              src={article.imageUrl}
              alt={article.imageAlt}
              category={article.category}
              title={article.title}
              aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[380px]"
            />
          </button>

          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6E6A63] dark:text-[#9C968C]">
                <span className="font-semibold text-[#B91C1C] dark:text-[#F87171]">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>Lead Story</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{article.readTimeMinutes} min read</span>
              </div>

              <button
                type="button"
                onClick={() => onOpen(article)}
                className="text-left mt-3 block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
              >
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.12] tracking-tight text-[#181715] dark:text-[#F4F1EA] group-hover:text-[#B91C1C] dark:group-hover:text-[#F87171] transition-colors duration-150">
                  {article.title}
                </h1>
              </button>

              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4A4742] dark:text-[#C4BEB4]">
                {article.deck}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E4DFD5] dark:border-[#2C2A27] flex items-center justify-between gap-4">
              <div className="text-xs text-[#6E6A63] dark:text-[#9C968C] min-w-0">
                <p className="font-medium text-[#181715] dark:text-[#F4F1EA] truncate">
                  {article.author}
                </p>
                <p className="truncate">{article.publishedAt}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSave(article.id)}
                  aria-label={isSaved ? 'Remove from saved articles' : 'Save article'}
                  className={`p-2.5 border border-[#E4DFD5] dark:border-[#2C2A27] transition-colors cursor-pointer ${
                    isSaved
                      ? 'text-[#B91C1C] dark:text-[#F87171] bg-[#B91C1C]/5 dark:bg-[#EF4444]/10'
                      : 'text-[#6E6A63] dark:text-[#9C968C] hover:text-[#181715] dark:hover:text-[#F4F1EA]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  onClick={() => onOpen(article)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Read Feature</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'feature') {
    return (
      <article className="group flex flex-col justify-between pb-6 border-b border-[#E4DFD5] dark:border-[#2C2A27]">
        <div>
          <button
            type="button"
            onClick={() => onOpen(article)}
            className="w-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
          >
            <EditorialImage
              src={article.imageUrl}
              alt={article.imageAlt}
              category={article.category}
              title={article.title}
              aspectClass="aspect-[4/3]"
            />
          </button>

          <div className="flex items-center gap-2 text-xs text-[#6E6A63] dark:text-[#9C968C] mt-4">
            <span className="font-semibold text-[#B91C1C] dark:text-[#F87171]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.readTimeMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpen(article)}
            className="text-left mt-2 block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
          >
            <h2 className="font-serif text-xl sm:text-2xl font-semibold leading-snug text-[#181715] dark:text-[#F4F1EA] group-hover:text-[#B91C1C] dark:group-hover:text-[#F87171] transition-colors duration-150">
              {article.title}
            </h2>
          </button>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4A4742] dark:text-[#C4BEB4] line-clamp-3">
            {article.deck}
          </p>
        </div>

        <div className="mt-4 pt-3 flex items-center justify-between gap-3">
          <span className="text-xs text-[#6E6A63] dark:text-[#9C968C] truncate">
            By {article.author}
          </span>
          <button
            type="button"
            onClick={() => onToggleSave(article.id)}
            aria-label={isSaved ? 'Remove from saved articles' : 'Save article'}
            className={`p-2 transition-colors cursor-pointer ${
              isSaved
                ? 'text-[#B91C1C] dark:text-[#F87171]'
                : 'text-[#6E6A63] dark:text-[#9C968C] hover:text-[#181715] dark:hover:text-[#F4F1EA]'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group py-5 border-b border-[#E4DFD5] dark:border-[#2C2A27] flex items-start justify-between gap-6">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6A63] dark:text-[#9C968C]">
          <span className="font-semibold text-[#B91C1C] dark:text-[#F87171]">
            {article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{article.readTimeMinutes} min read</span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(article)}
          className="text-left mt-1.5 block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
        >
          <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug text-[#181715] dark:text-[#F4F1EA] group-hover:text-[#B91C1C] dark:group-hover:text-[#F87171] transition-colors duration-150">
            {article.title}
          </h3>
        </button>

        <p className="mt-1.5 text-sm leading-relaxed text-[#4A4742] dark:text-[#C4BEB4] line-clamp-2 max-w-3xl">
          {article.deck}
        </p>

        <p className="mt-2 text-xs text-[#6E6A63] dark:text-[#9C968C]">
          {article.author} · {article.authorRole}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onToggleSave(article.id)}
        aria-label={isSaved ? 'Remove from saved articles' : 'Save article'}
        className={`p-2 shrink-0 transition-colors cursor-pointer ${
          isSaved
            ? 'text-[#B91C1C] dark:text-[#F87171]'
            : 'text-[#6E6A63] dark:text-[#9C968C] hover:text-[#181715] dark:hover:text-[#F4F1EA]'
        }`}
      >
        <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
      </button>
    </article>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { AdsterraConsoleModal } from './components/AdsterraConsoleModal';
import { ArticleCard } from './components/ArticleCard';
import { ArticleReader } from './components/ArticleReader';
import { LegalModal } from './components/LegalModal';
import { ARTICLES } from './data/articles';
import { DEFAULT_ADSTERRA_SETTINGS, LEGAL_PAGES } from './data/legalPages';
import {
  AdSlotId,
  AdsterraSettings,
  Article,
  ArticleCategory,
  LegalPageId
} from './types/editorial';

const CATEGORIES: ArticleCategory[] = [
  'Streaming',
  'Entertainment',
  'News',
  'Sports',
  'Gaming'
];

const STORAGE_KEYS = {
  theme: 'meridian_theme',
  saved: 'meridian_saved_articles',
  adSettings: 'meridian_adsterra_settings'
};

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.theme);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function loadSavedArticleIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.saved);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function loadAdSettings(): AdsterraSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.adSettings);
    if (!raw) return DEFAULT_ADSTERRA_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AdsterraSettings>;
    return {
      publisherDomain: parsed.publisherDomain ?? DEFAULT_ADSTERRA_SETTINGS.publisherDomain,
      verificationMetaTag:
        parsed.verificationMetaTag ?? DEFAULT_ADSTERRA_SETTINGS.verificationMetaTag,
      showBlueprintGuides:
        parsed.showBlueprintGuides ?? DEFAULT_ADSTERRA_SETTINGS.showBlueprintGuides,
      slots: {
        ...DEFAULT_ADSTERRA_SETTINGS.slots,
        ...(parsed.slots ?? {})
      }
    };
  } catch {
    return DEFAULT_ADSTERRA_SETTINGS;
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'All'>('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedArticleIds);
  const [adSettings, setAdSettings] = useState<AdsterraSettings>(loadAdSettings);
  const [isAdConsoleOpen, setIsAdConsoleOpen] = useState(false);
  const [focusAdSlot, setFocusAdSlot] = useState<AdSlotId | null>(null);
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Persist saved bookmarks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  // Persist Adsterra settings
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.adSettings, JSON.stringify(adSettings));
    } catch {
      // ignore storage errors
    }
  }, [adSettings]);

  // Sync Adsterra domain verification <meta> tag in document head
  useEffect(() => {
    const token = adSettings.verificationMetaTag.trim();
    const existing = document.querySelector('meta[name="adsterra-site-verification"]');
    if (!token) {
      if (existing) existing.remove();
      return;
    }
    if (existing) {
      existing.setAttribute('content', token);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'adsterra-site-verification';
      meta.content = token;
      document.head.appendChild(meta);
    }
  }, [adSettings.verificationMetaTag]);

  // Optional global Adsterra Social Bar / Popunder script injector
  useEffect(() => {
    const socialSlot = adSettings.slots.global_social_bar;
    const url = socialSlot.customScriptUrl.trim();
    if (!socialSlot.enabled || !url.startsWith('https://')) return;

    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    script.dataset.adsterraSocial = 'true';
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [adSettings.slots.global_social_bar]);

  // Sync URL hash to active article so shared links work cleanly
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#article=')) {
        const slug = hash.replace('#article=', '');
        const match = ARTICLES.find((a) => a.slug === slug);
        if (match) {
          setActiveArticle(match);
        }
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const handleOpenArticle = (article: Article) => {
    setActiveArticle(article);
    window.history.replaceState(null, '', `#article=${article.slug}`);
  };

  const handleReturnHome = (category: ArticleCategory | 'All' = 'All') => {
    setActiveArticle(null);
    setSelectedCategory(category);
    setShowSavedOnly(false);
    setMobileMenuOpen(false);
    window.history.replaceState(null, '', '#');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  };

  const handleOpenAdConsole = (slotId: AdSlotId | null = null) => {
    setFocusAdSlot(slotId);
    setIsAdConsoleOpen(true);
  };

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      if (selectedCategory !== 'All' && article.category !== selectedCategory) {
        return false;
      }
      if (showSavedOnly && !savedIds.includes(article.id)) {
        return false;
      }
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.deck.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, showSavedOnly, searchQuery, savedIds]);

  const leadArticle = filteredArticles[0] ?? null;
  const featureArticles = filteredArticles.slice(1, 5);
  const dispatchArticles = filteredArticles.slice(5);
  const mostReadArticles = useMemo(() => ARTICLES.slice(0, 5), []);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameCategory = ARTICLES.filter(
      (a) => a.id !== activeArticle.id && a.category === activeArticle.category
    );
    const others = ARTICLES.filter(
      (a) => a.id !== activeArticle.id && a.category !== activeArticle.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [activeArticle]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#181715] dark:bg-[#111110] dark:text-[#F4F1EA]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 dark:bg-[#111110]/95 backdrop-blur-sm border-b border-[#E4DFD5] dark:border-[#2C2A27]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleReturnHome('All')}
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#181715] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Meridian Press
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A4742] dark:text-[#C4BEB4]"
          >
            {CATEGORIES.map((category) => {
              const isActive = !activeArticle && selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleReturnHome(category)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#B91C1C] text-[#181715] dark:border-[#EF4444] dark:text-[#F4F1EA]'
                      : 'border-transparent hover:text-[#181715] dark:hover:text-[#F4F1EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleOpenAdConsole(null)}
              className="px-4 py-2 text-xs font-semibold bg-[#B91C1C] text-white dark:bg-[#EF4444] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Adsterra Setup
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close section menu' : 'Open section menu'}
              className="md:hidden p-2 text-[#4A4742] dark:text-[#C4BEB4] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Section Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Sections"
            className="md:hidden border-t border-[#E4DFD5] dark:border-[#2C2A27] bg-[#FBF9F5] dark:bg-[#111110] px-4 py-3 flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => handleReturnHome('All')}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                selectedCategory === 'All' && !activeArticle
                  ? 'bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110]'
                  : 'text-[#4A4742] dark:text-[#C4BEB4]'
              }`}
            >
              Front Page
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleReturnHome(category)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  selectedCategory === category && !activeArticle
                    ? 'bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110]'
                    : 'text-[#4A4742] dark:text-[#C4BEB4]'
                }`}
              >
                {category}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Editorial Utility Strip below header */}
      {!activeArticle && (
        <div className="border-b border-[#E4DFD5] dark:border-[#2C2A27] bg-[#F3EFE8]/60 dark:bg-[#1A1917]/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setShowSavedOnly(false);
                }}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'All' && !showSavedOnly
                    ? 'bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110]'
                    : 'text-[#4A4742] dark:text-[#C4BEB4] hover:text-[#181715] dark:hover:text-[#F4F1EA]'
                }`}
              >
                All Desks
              </button>
              <button
                type="button"
                onClick={() => setShowSavedOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showSavedOnly
                    ? 'bg-[#B91C1C] text-white dark:bg-[#EF4444]'
                    : 'text-[#4A4742] dark:text-[#C4BEB4] hover:text-[#181715] dark:hover:text-[#F4F1EA]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span className="font-mono tabular-nums">Saved ({savedIds.length})</span>
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#6E6A63] dark:text-[#9C968C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search movies, sports, gaming..."
                  aria-label="Search articles"
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FBF9F5] dark:bg-[#111110] border border-[#D3CBC0] dark:border-[#2C2A27] text-[#181715] dark:text-[#F4F1EA] placeholder:text-[#6E6A63] dark:placeholder:text-[#9C968C] focus:outline-none focus:border-[#B91C1C] dark:focus:border-[#EF4444]"
                />
              </div>

              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
                aria-label={theme === 'light' ? 'Switch to dark reading mode' : 'Switch to light reading mode'}
                className="p-2 border border-[#D3CBC0] dark:border-[#2C2A27] bg-[#FBF9F5] dark:bg-[#111110] text-[#4A4742] dark:text-[#C4BEB4] hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors shrink-0 cursor-pointer"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {activeArticle ? (
          <>
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <AdSlot
                slot={adSettings.slots.header_leaderboard}
                showBlueprintGuides={adSettings.showBlueprintGuides}
                onConfigureSlot={handleOpenAdConsole}
              />
            </div>
            <ArticleReader
              article={activeArticle}
              relatedArticles={relatedArticles}
              isSaved={savedIds.includes(activeArticle.id)}
              adSettings={adSettings}
              onBack={() => handleReturnHome(selectedCategory)}
              onOpenArticle={handleOpenArticle}
              onToggleSave={handleToggleSave}
              onConfigureAdSlot={handleOpenAdConsole}
            />
          </>
        ) : (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
            {/* Masthead Leaderboard Ad Placement */}
            <AdSlot
              slot={adSettings.slots.header_leaderboard}
              showBlueprintGuides={adSettings.showBlueprintGuides}
              onConfigureSlot={handleOpenAdConsole}
            />

            {/* Edition Header */}
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#181715] dark:border-[#F4F1EA]">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#6E6A63] dark:text-[#9C968C]">
                  {selectedCategory === 'All'
                    ? 'Daily Broadsheet · Vol. IV'
                    : `${selectedCategory} Desk`}
                </p>
              </div>
              <p className="text-xs font-mono tabular-nums text-[#6E6A63] dark:text-[#9C968C]">
                December 15, 2026 · {filteredArticles.length}{' '}
                {filteredArticles.length === 1 ? 'Dispatch' : 'Dispatches'}
              </p>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-16 text-center border border-[#E4DFD5] dark:border-[#2C2A27] bg-[#F3EFE8]/50 dark:bg-[#1A1917]/50 px-6">
                <h2 className="font-serif text-2xl font-semibold">No Matching Articles</h2>
                <p className="text-sm text-[#6E6A63] dark:text-[#9C968C] mt-2 max-w-md mx-auto">
                  {showSavedOnly
                    ? 'You have not bookmarked any articles yet. Click the bookmark icon on any story to save it for later reading.'
                    : 'Try clearing your search query or switching to another editorial desk.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setShowSavedOnly(false);
                  }}
                  className="mt-5 px-4 py-2 text-xs font-semibold bg-[#181715] text-[#FBF9F5] dark:bg-[#F4F1EA] dark:text-[#111110] cursor-pointer"
                >
                  View All Stories
                </button>
              </div>
            ) : (
              <>
                {/* Tier 1: Lead Story */}
                {leadArticle && (
                  <ArticleCard
                    article={leadArticle}
                    variant="lead"
                    isSaved={savedIds.includes(leadArticle.id)}
                    onOpen={handleOpenArticle}
                    onToggleSave={handleToggleSave}
                  />
                )}

                {/* Tier 2: Featured Grid + Sticky Monetization Sidebar */}
                {(featureArticles.length > 0 || adSettings.slots.sidebar_rectangle.enabled) && (
                  <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                      {featureArticles.map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          variant="feature"
                          isSaved={savedIds.includes(article.id)}
                          onOpen={handleOpenArticle}
                          onToggleSave={handleToggleSave}
                        />
                      ))}
                    </div>

                    <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-20">
                      <AdSlot
                        slot={adSettings.slots.sidebar_rectangle}
                        showBlueprintGuides={adSettings.showBlueprintGuides}
                        onConfigureSlot={handleOpenAdConsole}
                      />

                      <div className="border-t border-b border-[#E4DFD5] dark:border-[#2C2A27] py-5">
                        <h3 className="text-xs tracking-widest uppercase font-semibold text-[#6E6A63] dark:text-[#9C968C] mb-4">
                          Most Read Across Desks
                        </h3>
                        <ol className="divide-y divide-[#E4DFD5] dark:divide-[#2C2A27]">
                          {mostReadArticles.map((item, idx) => (
                            <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                              <button
                                type="button"
                                onClick={() => handleOpenArticle(item)}
                                className="w-full text-left group flex items-baseline gap-3 cursor-pointer"
                              >
                                <span className="font-mono tabular-nums text-xs font-semibold text-[#B91C1C] dark:text-[#F87171] shrink-0">
                                  0{idx + 1}.
                                </span>
                                <div className="min-w-0">
                                  <p className="font-serif text-sm font-medium leading-snug text-[#181715] dark:text-[#F4F1EA] group-hover:text-[#B91C1C] dark:group-hover:text-[#F87171] transition-colors">
                                    {item.title}
                                  </p>
                                  <span className="text-[11px] text-[#6E6A63] dark:text-[#9C968C]">
                                    {item.category} · {item.readTimeMinutes} min read
                                  </span>
                                </div>
                              </button>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <AdSlot
                        slot={adSettings.slots.sidebar_skyscraper}
                        showBlueprintGuides={adSettings.showBlueprintGuides}
                        onConfigureSlot={handleOpenAdConsole}
                      />
                    </aside>
                  </section>
                )}

                {/* Mid-Page In-Feed Banner */}
                <div className="py-2">
                  <AdSlot
                    slot={adSettings.slots.in_feed_banner}
                    showBlueprintGuides={adSettings.showBlueprintGuides}
                    onConfigureSlot={handleOpenAdConsole}
                  />
                </div>

                {/* Tier 3: Department Dispatches */}
                {dispatchArticles.length > 0 && (
                  <section className="pt-2">
                    <div className="pb-3 border-b border-[#181715] dark:border-[#F4F1EA] flex items-baseline justify-between gap-4">
                      <h2 className="font-serif text-2xl font-semibold">
                        Department Dispatches
                      </h2>
                      <span className="text-xs text-[#6E6A63] dark:text-[#9C968C]">
                        Briefings & Industry Analysis
                      </span>
                    </div>

                    <div>
                      {dispatchArticles.map((article) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          variant="dispatch"
                          isSaved={savedIds.includes(article.id)}
                          onOpen={handleOpenArticle}
                          onToggleSave={handleToggleSave}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        )}
      </main>

      {/* Publisher-Compliant Footer */}
      <footer className="mt-16 border-t border-[#E4DFD5] dark:border-[#2C2A27] bg-[#F3EFE8]/70 dark:bg-[#1A1917]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E4DFD5] dark:border-[#2C2A27]">
            <div className="md:col-span-5">
              <p className="font-serif text-xl font-bold text-[#181715] dark:text-[#F4F1EA]">
                Meridian Press
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#6E6A63] dark:text-[#9C968C] max-w-sm">
                Independent editorial coverage across streaming and cinema, entertainment, world news, sports, and gaming. Supported by non-intrusive display and native advertising.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#181715] dark:text-[#F4F1EA]">
                Editorial Desks
              </p>
              <ul className="space-y-1.5 text-xs text-[#6E6A63] dark:text-[#9C968C]">
                {CATEGORIES.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => handleReturnHome(category)}
                      className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#181715] dark:text-[#F4F1EA]">
                Publisher & Legal
              </p>
              <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-xs text-[#6E6A63] dark:text-[#9C968C]">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalPage('about')}
                    className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalPage('editorial')}
                    className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    Editorial Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalPage('privacy')}
                    className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalPage('terms')}
                    className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalPage('dmca')}
                    className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    DMCA Notice
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalPage('contact')}
                    className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    Contact Desk
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6E6A63] dark:text-[#9C968C]">
            <p>© 2026 Meridian Press. All rights reserved.</p>
            <button
              type="button"
              onClick={() => handleOpenAdConsole(null)}
              className="hover:text-[#181715] dark:hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              Manage Adsterra Placements
            </button>
          </div>
        </div>
      </footer>

      <AdsterraConsoleModal
        isOpen={isAdConsoleOpen}
        initialFocusSlot={focusAdSlot}
        settings={adSettings}
        onUpdate={setAdSettings}
        onReset={() => setAdSettings(DEFAULT_ADSTERRA_SETTINGS)}
        onClose={() => setIsAdConsoleOpen(false)}
      />

      <LegalModal
        page={activeLegalPage ? LEGAL_PAGES[activeLegalPage] : null}
        onClose={() => setActiveLegalPage(null)}
      />
    </div>
  );
}

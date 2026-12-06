import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Globe2,
  Moon,
  RefreshCw,
  Search,
  Sun,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useNewspaper } from '../contexts/NewspaperContext';
import { CategoryName, LanguageCode } from '../types/newspaper';
import { PWAInstallButton } from './PWAControls';

export function UtilityRibbon() {
  const {
    publishedArticles,
    liveNewsLoading,
    refreshLiveNews,
    openArticle,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedTag,
    setSelectedTag,
    managedCategories,
    managedTags,
    setActiveView,
    darkMode,
    toggleDarkMode,
    language,
    setLanguage,
    bookmarks,
    setBookmarksDrawerOpen,
    siteSettings,
    visualEditMode,
    permissions,
    openCmsWorkspace,
    t,
    tCat,
  } = useNewspaper();

  const breakingStories = publishedArticles.filter((a) => a.isBreaking);
  const tickerList = breakingStories.length > 0 ? breakingStories : publishedArticles.slice(0, 6);
  const [tickerIndex, setTickerIndex] = useState(0);

  const activeTicker = tickerList[tickerIndex % Math.max(1, tickerList.length)];
  const accentColor = siteSettings.primaryColor || '#E1262D';
  const secondaryColor = siteSettings.secondaryColor || '#0D47FF';
  const breakingBg = siteSettings.breakingBgColor?.trim();
  const breakingText = siteSettings.breakingTextColor?.trim() || '#FFFFFF';
  const breakingBadge = siteSettings.breakingLabelText?.trim() || t.breakingLabel;
  const frontSloganText = siteSettings.frontSlogan?.trim();
  const dateLocale = language === 'bn' ? 'bn-BD' : language === 'hi' ? 'hi-IN' : language === 'ar' ? 'ar-SA' : language;

  const handleNextTicker = () => {
    setTickerIndex((i) => (i + 1) % Math.max(1, tickerList.length));
  };
  const handlePrevTicker = () => {
    setTickerIndex((i) => (i - 1 + Math.max(1, tickerList.length)) % Math.max(1, tickerList.length));
  };

  return (
    <div
      style={!darkMode && siteSettings.pageBgColor ? { backgroundColor: siteSettings.pageBgColor } : undefined}
      className="border-b border-neutral-200 dark:border-neutral-800 bg-[#FDFBF7] dark:bg-[#0B0F17]"
    >
      {/* Live Breaking Ticker Ribbon */}
      {siteSettings.showBreakingBar !== false && (
        <div
          style={{
            background: breakingBg || `linear-gradient(90deg, ${secondaryColor}, #0a2d9c)`,
            color: breakingText,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-9 py-1 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevTicker}
                  aria-label="Previous breaking headline"
                  className="w-6 h-6 rounded bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextTicker}
                  aria-label="Next breaking headline"
                  className="w-6 h-6 rounded bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-amber-300 shrink-0 text-[11px] whitespace-nowrap">
                <Zap className="w-3 h-3" />
                <span>{breakingBadge}</span>
              </span>

              {activeTicker ? (
                <button
                  type="button"
                  onClick={() => openArticle(activeTicker)}
                  style={{ color: breakingText }}
                  className="truncate font-medium opacity-95 hover:underline text-left cursor-pointer min-w-0 flex-1"
                >
                  {activeTicker.title}
                </button>
              ) : (
                <span className="opacity-80 truncate">
                  {liveNewsLoading ? t.updating : breakingBadge}
                </span>
              )}
            </div>

            <div className="hidden md:flex items-center gap-2.5 shrink-0 font-mono text-[11px] opacity-85 tabular-nums">
              <span>
                {new Date().toLocaleDateString(dateLocale, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <button
                type="button"
                onClick={() => void refreshLiveNews()}
                aria-label={t.refresh}
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
                title={t.refresh}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${liveNewsLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Frontpage Slogan & Broadsheet Edition Strip */}
      {(frontSloganText || (visualEditMode && permissions.canCustomizeSite)) && (
        <div
          style={!darkMode && siteSettings.cardBgColor ? { backgroundColor: siteSettings.cardBgColor } : undefined}
          className="border-b border-neutral-200/70 dark:border-neutral-800/70 bg-white/70 dark:bg-[#0D131F]/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-center sm:justify-between gap-3 text-[11px] sm:text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span
                style={{ backgroundColor: accentColor }}
                className="w-2 h-2 rounded-full shrink-0"
              />
              <span className="font-display font-semibold tracking-tight text-neutral-800 dark:text-neutral-200 truncate">
                {frontSloganText || siteSettings.tagline}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                {siteSettings.tagline}
              </span>
              {visualEditMode && permissions.canCustomizeSite && (
                <button
                  type="button"
                  onClick={() => openCmsWorkspace('appearance', { area: 'header' })}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-amber-400 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-bold text-[10px] hover:border-[#E1262D] cursor-pointer"
                >
                  <Edit3 className="w-2.5 h-2.5" />
                  <span>Edit Slogan &amp; Colors</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search, Desk Filter & Reader Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex items-center flex-1 sm:max-w-xl min-w-0 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-2xs">
          {siteSettings.enableReaderSearch !== false && siteSettings.showHeaderSearch !== false && (
            <div className="relative flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim()) setActiveView('frontpage');
                }}
                placeholder={t.searchPlaceholder}
                className="w-full h-9 pl-8 pr-3 text-xs bg-transparent text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none"
              />
            </div>
          )}

          <select
            aria-label={t.allSections}
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value as CategoryName | 'All');
              setSelectedTag('All');
              setActiveView('frontpage');
            }}
            className="h-9 px-3 text-xs font-semibold bg-neutral-50 dark:bg-neutral-950 border-l border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-200 focus:outline-none cursor-pointer max-w-[140px] sm:max-w-[180px] shrink-0"
          >
            <option value="All">{t.allSections || 'All Sections'}</option>
            {managedCategories
              .filter((c) => c.visible !== false)
              .map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {tCat(cat.name)}
                </option>
              ))}
          </select>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <label className="inline-flex items-center gap-1 h-9 text-xs text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-2.5 rounded-lg">
              <Globe2 className="w-3.5 h-3.5 text-neutral-400" />
              <select
                aria-label="Edition language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-semibold uppercase focus:outline-none cursor-pointer"
              >
                <option value="bn">BN · বাংলা</option>
                <option value="en">EN · English</option>
                <option value="hi">HI · हिन्दी</option>
                <option value="ar">AR · العربية</option>
                <option value="es">ES · Español</option>
                <option value="fr">FR · Français</option>
                <option value="de">DE · Deutsch</option>
                <option value="ja">JA · 日本語</option>
              </select>
            </label>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light reading theme' : 'Switch to dark reading theme'}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 hover:border-[#E1262D] transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {siteSettings.enableBookmarks !== false && (
              <button
                type="button"
                onClick={() => setBookmarksDrawerOpen(true)}
                className="h-9 inline-flex items-center gap-1.5 px-3 text-xs font-semibold border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 rounded-lg hover:border-[#E1262D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Bookmark style={{ color: accentColor }} className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.bookmarks}</span>
                <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                  ({bookmarks.length})
                </span>
              </button>
            )}
          </div>

          <PWAInstallButton />
        </div>
      </div>

      {/* Clean Editorial Collections Bar */}
      <div className="border-t border-neutral-200/70 dark:border-neutral-800/80 bg-white/80 dark:bg-[#0D131F]/80">
        <nav
          aria-label="Editorial Collections"
          className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-5 overflow-x-auto no-scrollbar text-xs"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedTag('All');
              setSelectedCategory('All');
              setActiveView('frontpage');
            }}
            style={
              selectedTag === 'All' && selectedCategory === 'All'
                ? { color: accentColor }
                : undefined
            }
            className={`relative py-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedTag === 'All' && selectedCategory === 'All'
                ? 'font-bold'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
            }`}
          >
            {t.allEditions}
            {selectedTag === 'All' && selectedCategory === 'All' && (
              <span
                style={{ backgroundColor: accentColor }}
                className="absolute inset-x-0 bottom-0 h-0.5"
              />
            )}
          </button>

          {managedTags.map((tag) => {
            const active = selectedTag.toLowerCase() === tag.name.toLowerCase();
            const tagColor = tag.color || accentColor;
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTag(active ? 'All' : tag.name);
                  setActiveView('frontpage');
                }}
                style={active ? { color: tagColor } : undefined}
                className={`relative py-2.5 font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'font-bold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                {tCat(tag.name)}
                {active && (
                  <span
                    style={{ backgroundColor: tagColor }}
                    className="absolute inset-x-0 bottom-0 h-0.5"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}


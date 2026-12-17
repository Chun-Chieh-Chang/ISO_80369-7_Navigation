import React from 'react';
import { FileText, Globe, Presentation, Search, FileSpreadsheet, FileCode, ChevronDown, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface WorkspaceHeaderProps {
  query: string;
  onQueryChange: (q: string) => void;
  /** Enter in the search box: open the best match. */
  onSubmitQuery: () => void;
  onHome: () => void;
  onOpenDvp: () => void;
  dvpActive: boolean;
}

/**
 * The only bar of the app: brand, one search box, the DVP report, resources, language.
 * There are no section tabs; every view is reached from the search box or the list.
 */
export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({
  query, onQueryChange, onSubmitQuery, onHome, onOpenDvp, dvpActive
}) => {
  const { language, setLanguage, t } = useLanguage();
  const isEn = language === 'en';
  const base = import.meta.env.BASE_URL;

  return (
    <header className="sticky top-0 z-40 bg-[#252035] border-b border-white/[0.07] print:hidden">
      <div className="max-w-[1920px] w-[96%] mx-auto px-3 sm:px-6 lg:px-10 py-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button onClick={onHome} className="flex items-center gap-3 min-w-0 text-left cursor-pointer" title={t.workspace.overview}>
          <span className="p-1.5 rounded-lg bg-purple-400/15 border border-purple-400/25 shrink-0">
            <FileText className="w-4 h-4 text-purple-300" />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block text-[14px] font-semibold text-white tracking-tight truncate">{t.app.title}</span>
            <span className="text-[13px] text-slate-300 mt-0.5 hidden sm:block truncate">ISO 80369-7:2021 · ISO 80369-20:2024</span>
          </span>
        </button>

        <form
          role="search"
          className="order-last w-full md:order-none md:w-auto md:flex-1 md:max-w-xl relative"
          onSubmit={e => {
            e.preventDefault();
            onSubmitQuery();
          }}
        >
          <label htmlFor="workspace-search" className="sr-only">{t.workspace.searchLabel}</label>
          <Search className="w-4 h-4 text-slate-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="workspace-search"
            type="search"
            value={query}
            onChange={e => onQueryChange(e.target.value)}
            placeholder={t.workspace.searchPlaceholder}
            className="w-full pl-9 pr-9 py-2 rounded-lg text-[13px] bg-white/10 text-white placeholder:text-slate-300 border border-white/15 focus:border-purple-300/60 focus:bg-white/15 outline-none transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label={isEn ? 'Clear search' : '清除搜尋'}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        <div className="flex items-center gap-2 ml-auto shrink-0">
          <button
            onClick={onOpenDvp}
            aria-pressed={dvpActive}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[13px] font-medium border transition-all cursor-pointer whitespace-nowrap ${
              dvpActive
                ? 'bg-purple-300 text-[#252035] border-purple-200'
                : 'text-purple-200 hover:text-white bg-purple-400/10 hover:bg-purple-400/20 border-purple-400/25'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.nav.subWorkbenchDvp}</span>
            <span className="sm:hidden">DVP</span>
          </button>

          <details className="relative">
            <summary className="list-none flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[13px] font-medium text-amber-300 hover:text-amber-200 bg-amber-400/10 border border-amber-400/20 cursor-pointer select-none">
              <span>{t.workspace.resources}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </summary>
            <div className="absolute right-0 mt-1 w-72 rounded-xl bg-[var(--neo-surface)] border border-[var(--neo-border)] shadow-xl p-1.5 z-50">
              <a
                href={`${base}slides/index.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-[var(--neo-text)] hover:bg-[var(--neo-inset)]"
              >
                <Presentation className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{t.nav.presentation}</span>
              </a>
              <a
                href={`${base}iso_80369_7_material_evaluation_matrix.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] text-[var(--neo-text)] hover:bg-[var(--neo-inset)]"
              >
                <FileCode className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{t.connectors.openStandaloneHtml}</span>
              </a>
            </div>
          </details>

          <button
            onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[13px] font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            title={isEn ? '切換至繁體中文' : 'Switch to English'}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{isEn ? '中文' : 'EN'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

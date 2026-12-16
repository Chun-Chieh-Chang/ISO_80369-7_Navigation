import React from 'react';
import { Table, BookOpen, FolderTree, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORY_IDS, CategoryId, EntityKind, FIXTURE_GROUPS, FixtureGroup, WorkspaceEntity } from './entityIndex';
import { ANNEX_C_FIGURES } from '../data/isoData';

interface EntityNavigatorProps {
  /** Search results across every kind, best first. */
  results: WorkspaceEntity[];
  facet: EntityKind;
  category: CategoryId | 'all';
  group: FixtureGroup | 'all';
  selected?: { kind: EntityKind; id: string };
  overviewActive: boolean;
  onFacet: (facet: EntityKind) => void;
  onCategory: (category: CategoryId | 'all') => void;
  onGroup: (group: FixtureGroup | 'all') => void;
  onSelect: (entity: WorkspaceEntity) => void;
  onOverview: () => void;
}

const FACET_ICONS: Record<EntityKind, React.ComponentType<{ className?: string }>> = {
  clause: Table,
  topic: BookOpen,
  fixture: FolderTree
};

export const EntityNavigator: React.FC<EntityNavigatorProps> = ({
  results, facet, category, group, selected, overviewActive, onFacet, onCategory, onGroup, onSelect, onOverview
}) => {
  const { language, t } = useLanguage();
  const isEn = language === 'en';
  const w = t.workspace;

  const facetLabel: Record<EntityKind, string> = { clause: w.facetClause, topic: w.facetTopic, fixture: w.facetFixture };
  const categoryLabel: Record<CategoryId, string> = {
    leakage: w.catLeakage,
    mechanical: w.catMechanical,
    durability: w.catDurability,
    dimensional: w.catDimensional,
    assembly: w.catAssembly,
    general: w.catGeneral
  };
  const groupLabel: Record<FixtureGroup, string> = {
    'Annex A': w.groupAnnexA,
    'Annex B': w.groupAnnexB,
    'Annex C': w.groupAnnexC,
    'ISO 80369-20': w.groupIso20,
    Commercial: w.groupCommercial
  };

  const ofFacet = results.filter(e => e.kind === facet);
  const shown = ofFacet.filter(e =>
    facet === 'fixture' ? group === 'all' || e.group === group : category === 'all' || e.category === category
  );

  const chip = (active: boolean) =>
    `px-2.5 py-1 rounded-lg text-[13px] font-semibold transition cursor-pointer min-h-[32px] ${
      active ? 'bg-[var(--neo-accent)] text-white shadow-sm' : 'neo-tray text-[var(--neo-muted)] hover:text-[var(--neo-text)]'
    }`;

  const item = (e: WorkspaceEntity) => {
    const active = selected?.kind === e.kind && selected.id === e.id;
    const fig = e.kind === 'fixture' ? ANNEX_C_FIGURES[e.id] : undefined;
    return (
      <li key={`${e.kind}:${e.id}`}>
        <button
          onClick={() => onSelect(e)}
          aria-current={active ? 'true' : undefined}
          className={`w-full text-left px-3 py-2 rounded-xl text-[13px] leading-snug transition flex items-start gap-2 cursor-pointer border ${
            active
              ? 'bg-blue-600 text-white border-blue-500 shadow-xs font-semibold'
              : 'border-transparent text-[var(--neo-text)] hover:bg-[var(--neo-inset)]'
          }`}
        >
          <span className="flex-1 min-w-0 break-words">{isEn ? e.titleEn : e.titleZh}</span>
          {fig?.isWorstCase && (
            <span className={`text-[13px] px-1.5 rounded font-bold shrink-0 ${active ? 'bg-rose-300 text-slate-900' : 'bg-rose-100 text-rose-700'}`}>
              ★ Worst-Case
            </span>
          )}
        </button>
      </li>
    );
  };

  /** Fixtures read best grouped by the part of the standard that defines them. */
  const groupedFixtures = () => {
    const iso7Groups: FixtureGroup[] = ['Annex A', 'Annex B', 'Annex C'];
    const block = (g: FixtureGroup) => {
      const list = shown.filter(e => e.group === g);
      if (!list.length) return null;
      return (
        <div key={g} className="space-y-1">
          <h3 className="px-2 pt-2 text-[13px] font-bold text-[var(--neo-muted)] flex justify-between gap-2">
            <span>{groupLabel[g]}</span>
            <span className="font-mono shrink-0">{list.length} {w.figs}</span>
          </h3>
          <ul className="space-y-0.5">{list.map(item)}</ul>
        </div>
      );
    };
    const iso7 = iso7Groups.map(block).filter(Boolean);
    return (
      <>
        {iso7.length > 0 && (
          <div className="space-y-1">
            <h3 className="px-2 text-[13px] font-extrabold text-blue-900">{w.groupIso7}</h3>
            <div className="pl-2 border-l-2 border-blue-100 ml-2">{iso7}</div>
          </div>
        )}
        {block('ISO 80369-20')}
        {block('Commercial')}
      </>
    );
  };

  return (
    <nav aria-label={w.facetLabel} className="neo-card rounded-2xl p-3 space-y-3">
      <button
        onClick={onOverview}
        aria-current={overviewActive ? 'page' : undefined}
        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-bold transition cursor-pointer ${
          overviewActive ? 'bg-blue-600 text-white shadow-xs' : 'neo-tray text-[var(--neo-text)] hover:text-blue-700'
        }`}
      >
        <Table className="w-4 h-4 shrink-0" />
        <span className="flex-1 text-left">{w.overview}</span>
        <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />
      </button>

      <div role="tablist" aria-label={w.facetLabel} className="neo-tray grid grid-cols-3 gap-1 p-1 rounded-xl">
        {(['clause', 'topic', 'fixture'] as EntityKind[]).map(k => {
          const Icon = FACET_ICONS[k];
          const count = results.filter(e => e.kind === k).length;
          return (
            <button
              key={k}
              role="tab"
              aria-selected={facet === k}
              onClick={() => onFacet(k)}
              className={`flex flex-col items-center gap-0.5 px-1 py-1.5 rounded-lg text-[13px] font-semibold transition cursor-pointer ${
                facet === k ? 'bg-[var(--neo-surface)] text-blue-700 shadow-xs' : 'text-[var(--neo-muted)] hover:text-[var(--neo-text)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-center leading-tight">{facetLabel[k]}</span>
              <span className="font-mono text-[13px]">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-1" aria-label={facet === 'fixture' ? w.groupLabel : w.categoryLabel}>
        {facet === 'fixture' ? (
          <>
            <button className={chip(group === 'all')} onClick={() => onGroup('all')}>{w.groupAll}</button>
            {FIXTURE_GROUPS.map(g => (
              <button key={g} className={chip(group === g)} onClick={() => onGroup(g)}>
                {g === 'Commercial' ? (isEn ? 'Commercial' : '商業非標準件') : g}
              </button>
            ))}
          </>
        ) : (
          <>
            <button className={chip(category === 'all')} onClick={() => onCategory('all')}>{w.catAll}</button>
            {CATEGORY_IDS.map(c => (
              <button key={c} className={chip(category === c)} onClick={() => onCategory(c)}>{categoryLabel[c]}</button>
            ))}
          </>
        )}
      </div>

      <div className="text-[13px] text-[var(--neo-muted)] px-1">
        {shown.length} {w.results}
      </div>

      {shown.length === 0 ? (
        <p className="text-[13px] text-[var(--neo-muted)] px-2 py-6 text-center">{w.noResults}</p>
      ) : facet === 'fixture' ? (
        <div className="space-y-2">{groupedFixtures()}</div>
      ) : (
        <ul className="space-y-0.5">{shown.map(item)}</ul>
      )}
    </nav>
  );
};

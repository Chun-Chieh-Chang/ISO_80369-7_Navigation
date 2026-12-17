import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, List } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TestConfigState, AnnexCFigureId } from '../types';
import { ISO_TOPICS } from '../data/isoTopicsData';
import { ClauseComparisonMatrix } from '../components/ClauseComparisonMatrix';
import { ClauseDetailDrawer } from '../components/ClauseDetailDrawer';
import { TopicVisualMap } from '../components/TopicVisualMap';
import { ConnectorInspector } from '../components/ConnectorInspector';
import { DvpGenerator } from '../components/DvpGenerator';
import {
  findTopicForClause,
  resolveDefaultClauseId,
  resolveMatrixRowTarget,
  resolveTopicClauses
} from '../hooks/useClauseDetailDrawer';
import { buildEntityIndex, searchEntities, WorkspaceEntity } from './entityIndex';
import { parseWorkspaceState, serializeWorkspaceState, WorkspaceState } from './urlState';
import { WorkspaceHeader } from './WorkspaceHeader';
import { EntityNavigator } from './EntityNavigator';
import { TopicSummaryCard } from './TopicSummaryCard';

const INITIAL_CONFIG: TestConfigState = {
  deviceType: 't-port',
  connectorGender: 'male',
  connectorType: 'lock',
  selectedClauseId: '6.6',
  selectedRefConnectorId: 'C.3', // ISO worst case
  appliedAssemblyTorqueNm: 0,
  appliedTestTorqueNm: 0.16,
  appliedTestForceN: 35,
  appliedHoldTimeSec: 8,
  selectedMaterialId: 'pp-standard',
  collarWallThicknessMm: 1.1,
  collarOuterDiameterMm: 7.5,
  tPortAsymmetryFactor: 1.25
};

/**
 * The single entry of the app. One search box and one list reach every clause row,
 * topic and fixture; the pane beside the list shows the overview table, one item in
 * full, or the DVP report. Everything on screen is described by the address bar.
 */
export const Workspace: React.FC = () => {
  const { t } = useLanguage();
  const index = useMemo(buildEntityIndex, []);
  const [state, setState] = useState<WorkspaceState>(() => parseWorkspaceState(window.location.search, index));
  const [config, setConfig] = useState<TestConfigState>(() => ({
    ...INITIAL_CONFIG,
    connectorGender: state.gender,
    connectorType: state.type
  }));
  const [listOpen, setListOpen] = useState(false);
  const pushNext = useRef(false);
  const paneRef = useRef<HTMLDivElement>(null);

  /** Change state; `push` adds a history entry (moving to another screen) instead of replacing it. */
  const update = useCallback((patch: Partial<WorkspaceState>, push = false) => {
    if (push) pushNext.current = true;
    setState(prev => ({ ...prev, ...patch }));
  }, []);

  // State -> address bar.
  useEffect(() => {
    const next = `${window.location.pathname}${serializeWorkspaceState(state, window.location.search)}${window.location.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      if (pushNext.current) window.history.pushState(null, '', next);
      else window.history.replaceState(null, '', next);
    }
    pushNext.current = false;
  }, [state]);

  // Address bar -> state (back / forward).
  useEffect(() => {
    const onPop = () => {
      const next = parseWorkspaceState(window.location.search, index);
      setState(next);
      setConfig(c => ({ ...c, connectorGender: next.gender, connectorType: next.type }));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [index]);

  // The DVP pickers write the connector choice; keep it in the address bar.
  useEffect(() => {
    if (config.connectorGender !== state.gender || config.connectorType !== state.type) {
      update({ gender: config.connectorGender, type: config.connectorType });
    }
  }, [config.connectorGender, config.connectorType, state.gender, state.type, update]);

  // Bring the pane into view when the screen changes (on narrow screens the list sits above it).
  const screenKey = `${state.view}:${state.entity ?? ''}:${state.id ?? ''}`;
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const top = paneRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.5) paneRef.current?.scrollIntoView({ block: 'start' });
  }, [screenKey]);

  const results = useMemo(() => searchEntities(index, state.q), [index, state.q]);

  const visibleRowIds = useMemo(
    () => results
      .filter(e => e.kind === 'clause' && (state.category === 'all' || e.category === state.category))
      .map(e => e.id),
    [results, state.category]
  );

  const goOverview = useCallback(() => update({ view: 'overview', entity: undefined, id: undefined, section: undefined }, true), [update]);

  const select = useCallback((e: WorkspaceEntity) => {
    setListOpen(false);
    update({ view: 'detail', entity: e.kind, id: e.id, section: undefined, facet: e.kind }, true);
  }, [update]);

  // Esc goes back to the overview from a detail or DVP screen (the "Close (ESC)" labels promise it).
  // Ignored while typing, and when a menu, select or dialog has already handled the key.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || state.view === 'overview') return;
      const el = e.target as HTMLElement | null;
      if (el && (el.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]'))) return;
      goOverview();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.view, goOverview]);

  const openClause = useCallback(
    (rowId: string) => update({ view: 'detail', entity: 'clause', id: rowId, section: undefined, facet: 'clause' }, true),
    [update]
  );

  const submitQuery = () => {
    if (results[0]) select(results[0]);
  };

  const renderSpecification = (topicId: string | undefined, defaultClauseId: string | null | undefined) => {
    const topic = ISO_TOPICS.find(tp => tp.id === topicId);
    if (!topic) return null;
    return (
      <ClauseDetailDrawer
        key={`${state.entity}:${state.id}`}
        isOpen
        onClose={goOverview}
        topic={topic}
        relatedClauses={resolveTopicClauses(topic)}
        activeClauseId={state.section ?? defaultClauseId ?? null}
        setActiveClauseId={id => update({ section: id })}
      />
    );
  };

  const renderDetail = () => {
    if (state.entity === 'clause' && state.id) {
      return (
        <>
          <ClauseComparisonMatrix key={state.id} focusRowId={state.id} onOpenClause={openClause} />
          {renderSpecification(findTopicForClause(state.id)?.id, resolveMatrixRowTarget(state.id))}
        </>
      );
    }
    if (state.entity === 'topic' && state.id) {
      const topic = ISO_TOPICS.find(tp => tp.id === state.id);
      if (!topic) return null;
      return (
        <>
          <TopicSummaryCard topic={topic} />
          <TopicVisualMap topicId={topic.id} />
          {renderSpecification(topic.id, resolveDefaultClauseId(topic))}
        </>
      );
    }
    if (state.entity === 'fixture' && state.id) {
      return <ConnectorInspector key={state.id} config={config} setConfig={setConfig} figureId={state.id as AnnexCFigureId} />;
    }
    return null;
  };

  return (
    <>
      <WorkspaceHeader
        query={state.q}
        onQueryChange={q => update({ q })}
        onSubmitQuery={submitQuery}
        onHome={goOverview}
        onOpenDvp={() => update({ view: 'dvp', entity: undefined, id: undefined, section: undefined }, true)}
        dvpActive={state.view === 'dvp'}
      />

      <div className="max-w-[1920px] w-[96%] mx-auto px-3 sm:px-6 lg:px-10 py-5 sm:py-6 grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] items-start">
        <div className="lg:sticky lg:top-[64px] lg:max-h-[calc(100vh-80px)] lg:overflow-y-auto no-scrollbar print:hidden">
          <button
            onClick={() => setListOpen(o => !o)}
            aria-expanded={listOpen}
            className="lg:hidden w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl neo-card text-[13px] font-bold text-[var(--neo-text)] cursor-pointer"
          >
            <List className="w-4 h-4" />
            <span>{t.workspace.facetLabel}（{results.length} {t.workspace.results}）</span>
          </button>
          <div className={`${listOpen ? 'block mt-3' : 'hidden'} lg:block lg:mt-0`}>
            <EntityNavigator
              results={results}
              facet={state.facet}
              category={state.category}
              group={state.group}
              selected={state.view === 'detail' && state.entity && state.id ? { kind: state.entity, id: state.id } : undefined}
              overviewActive={state.view === 'overview'}
              onFacet={facet => update({ facet })}
              onCategory={category => update({ category })}
              onGroup={group => update({ group })}
              onSelect={select}
              onOverview={() => {
                setListOpen(false);
                goOverview();
              }}
            />
          </div>
        </div>

        <main ref={paneRef} className="min-w-0 scroll-mt-[72px]">
          <div key={screenKey} className="page-transition space-y-5">
            {state.view !== 'overview' && (
              <button
                onClick={goOverview}
                className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--neo-muted)] hover:text-blue-700 cursor-pointer print:hidden"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.workspace.backToOverview}</span>
              </button>
            )}
            {state.view === 'overview' && <ClauseComparisonMatrix visibleRowIds={visibleRowIds} onOpenClause={openClause} />}
            {state.view === 'dvp' && <DvpGenerator config={config} setConfig={setConfig} />}
            {state.view === 'detail' && renderDetail()}
          </div>
        </main>
      </div>
    </>
  );
};

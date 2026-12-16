/**
 * The single index behind the workspace: every clause row, topic and fixture the tool
 * holds, under one taxonomy, searchable from one box.
 */
import { buildMatrixRows } from '../data/comparisonMatrixRows';
import { ISO_TOPICS } from '../data/isoTopicsData';
import { ANNEX_C_FIGURES } from '../data/isoData';
import { AnnexCFigureInfo } from '../types';

export type EntityKind = 'clause' | 'topic' | 'fixture';
export const ENTITY_KINDS: EntityKind[] = ['clause', 'topic', 'fixture'];

/**
 * Six test-nature categories, one per clause row and per topic. Clause rows and topics
 * already carry these keys; the screens only labelled them differently.
 */
export type CategoryId = 'leakage' | 'mechanical' | 'durability' | 'dimensional' | 'assembly' | 'general';
export const CATEGORY_IDS: CategoryId[] = ['leakage', 'mechanical', 'durability', 'dimensional', 'assembly', 'general'];

/** Fixtures group by the part of the standard that defines them: five groups, no overlap. */
export type FixtureGroup = AnnexCFigureInfo['annexGroup'];
export const FIXTURE_GROUPS: FixtureGroup[] = ['Annex A', 'Annex B', 'Annex C', 'ISO 80369-20', 'Commercial'];

export interface WorkspaceEntity {
  kind: EntityKind;
  id: string;
  titleZh: string;
  titleEn: string;
  /** Clause rows and topics. */
  category?: CategoryId;
  /** Fixtures. */
  group?: FixtureGroup;
  /** Lower-cased text the search box matches against, both languages. */
  haystack: string;
}

const isCategory = (value: string): value is CategoryId => (CATEGORY_IDS as string[]).includes(value);

const lower = (parts: Array<string | undefined>) => parts.filter(Boolean).join(' \n ').toLowerCase();

export const buildEntityIndex = (): WorkspaceEntity[] => {
  const zhRows = buildMatrixRows(false);
  const enRows = buildMatrixRows(true);
  const clauses: WorkspaceEntity[] = zhRows.map((row, i) => {
    const en = enRows[i];
    if (!isCategory(row.category)) throw new Error(`Clause row ${row.id} has no workspace category (${row.category})`);
    return {
      kind: 'clause',
      id: row.id,
      titleZh: row.title,
      titleEn: en.title,
      category: row.category,
      haystack: lower([row.id, row.title, en.title, row.iso7, row.iso20, row.fixture, en.fixture, row.criteria, en.criteria, row.risk, en.risk])
    };
  });

  const topics: WorkspaceEntity[] = ISO_TOPICS.map(topic => {
    if (!isCategory(topic.category)) throw new Error(`Topic ${topic.id} has no workspace category (${topic.category})`);
    return {
      kind: 'topic',
      id: topic.id,
      titleZh: topic.titleZh,
      titleEn: topic.titleEn || topic.titleZh,
      category: topic.category,
      haystack: lower([
        topic.id, topic.titleZh, topic.titleEn, topic.shortSummaryZh, topic.detailedDescriptionZh,
        ...topic.tags, ...topic.relatedISO7Clauses, ...topic.relatedISO20Annexes, ...topic.relatedRefConnectors
      ])
    };
  });

  const fixtures: WorkspaceEntity[] = Object.values(ANNEX_C_FIGURES).map(fig => ({
    kind: 'fixture',
    id: fig.id,
    titleZh: `${fig.figureNumber} ${fig.nameZh || fig.name}`,
    titleEn: `${fig.figureNumber} ${fig.name}`,
    group: fig.annexGroup,
    haystack: lower([fig.id, fig.figureNumber, fig.name, fig.nameZh, fig.description, fig.descriptionZh, fig.annexGroup])
  }));

  return [...clauses, ...topics, ...fixtures];
};

/** Strip "Fig." / "Figure" and spacing so "Fig. C.6", "fig c.6" and "C.6" match the same id. */
const normaliseId = (s: string) => s.toLowerCase().replace(/^fig(?:ure)?\.?\s*/, '').replace(/\s+/g, ' ').trim();

/**
 * Entities matching the query, best first: exact id, then id prefix, then title, then
 * anywhere in the text. An empty query returns the index unchanged.
 */
export const searchEntities = (index: WorkspaceEntity[], query: string): WorkspaceEntity[] => {
  const q = query.trim().toLowerCase();
  if (!q) return index;
  const qId = normaliseId(q);
  const rank = (e: WorkspaceEntity): number => {
    const id = normaliseId(e.id);
    if (id === qId) return 0;
    if (id.startsWith(qId)) return 1;
    if (e.titleZh.toLowerCase().includes(q) || e.titleEn.toLowerCase().includes(q)) return 2;
    if (e.haystack.includes(q)) return 3;
    return -1;
  };
  return index
    .map((e, order) => ({ e, r: rank(e), order }))
    .filter(x => x.r >= 0)
    .sort((a, b) => a.r - b.r || a.order - b.order)
    .map(x => x.e);
};

export const findEntity = (index: WorkspaceEntity[], kind: EntityKind, id: string): WorkspaceEntity | undefined =>
  index.find(e => e.kind === kind && e.id === id);

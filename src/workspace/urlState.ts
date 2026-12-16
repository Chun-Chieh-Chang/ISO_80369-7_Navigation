/**
 * Workspace state lives in the address bar, so any screen can be bookmarked, shared
 * or restored by reloading. `lang` belongs to LanguageContext and is left untouched.
 */
import { ConnectorGender, ConnectorType } from '../types';
import { CATEGORY_IDS, CategoryId, ENTITY_KINDS, EntityKind, FIXTURE_GROUPS, FixtureGroup, WorkspaceEntity } from './entityIndex';

export type WorkspaceView = 'overview' | 'detail' | 'dvp';

export interface WorkspaceState {
  view: WorkspaceView;
  /** Set when view is 'detail'. */
  entity?: EntityKind;
  id?: string;
  /** Detail sub-location: the clause tab open inside the specification. */
  section?: string;
  /** Which list the navigator shows. */
  facet: EntityKind;
  q: string;
  category: CategoryId | 'all';
  group: FixtureGroup | 'all';
  gender: ConnectorGender;
  type: ConnectorType;
}

export const DEFAULT_STATE: WorkspaceState = {
  view: 'overview',
  facet: 'clause',
  q: '',
  category: 'all',
  group: 'all',
  gender: 'male',
  type: 'lock'
};

const KEYS = ['view', 'entity', 'id', 'section', 'facet', 'q', 'cat', 'group', 'gender', 'type'] as const;

const oneOf = <T extends string>(value: string | null, allowed: readonly T[], fallback: T): T =>
  value !== null && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;

/**
 * Read state from a query string. Anything unknown falls back to the default, and a
 * detail that names no existing entity falls back to the overview.
 */
export const parseWorkspaceState = (search: string, index: WorkspaceEntity[]): WorkspaceState => {
  const p = new URLSearchParams(search);
  const state: WorkspaceState = {
    ...DEFAULT_STATE,
    facet: oneOf(p.get('facet'), ENTITY_KINDS, DEFAULT_STATE.facet),
    q: p.get('q') ?? '',
    category: oneOf<CategoryId | 'all'>(p.get('cat'), ['all', ...CATEGORY_IDS], 'all'),
    group: oneOf<FixtureGroup | 'all'>(p.get('group'), ['all', ...FIXTURE_GROUPS], 'all'),
    gender: oneOf<ConnectorGender>(p.get('gender'), ['male', 'female'], DEFAULT_STATE.gender),
    type: oneOf<ConnectorType>(p.get('type'), ['lock', 'slip'], DEFAULT_STATE.type)
  };

  if (p.get('view') === 'dvp') return { ...state, view: 'dvp' };

  const entity = p.get('entity');
  const id = p.get('id');
  if (entity && id && index.some(e => e.kind === entity && e.id === id)) {
    const section = p.get('section') ?? undefined;
    // Without a facet the list opens on the kind of the item shown, so it is highlighted.
    const facet = p.get('facet') ? state.facet : (entity as EntityKind);
    return { ...state, view: 'detail', entity: entity as EntityKind, id, facet, ...(section ? { section } : {}) };
  }
  return state;
};

/** Write state into `base` (other parameters such as `lang` are kept); defaults are omitted. */
export const serializeWorkspaceState = (state: WorkspaceState, base = ''): string => {
  const p = new URLSearchParams(base);
  for (const key of KEYS) p.delete(key);
  if (state.view === 'dvp') p.set('view', 'dvp');
  if (state.view === 'detail' && state.entity && state.id) {
    p.set('entity', state.entity);
    p.set('id', state.id);
    if (state.section) p.set('section', state.section);
  }
  const facetDefault = state.view === 'detail' && state.entity ? state.entity : DEFAULT_STATE.facet;
  if (state.facet !== facetDefault) p.set('facet', state.facet);
  if (state.q) p.set('q', state.q);
  if (state.category !== 'all') p.set('cat', state.category);
  if (state.group !== 'all') p.set('group', state.group);
  if (state.gender !== DEFAULT_STATE.gender) p.set('gender', state.gender);
  if (state.type !== DEFAULT_STATE.type) p.set('type', state.type);
  const out = p.toString();
  return out ? `?${out}` : '';
};

import { describe, it, expect } from 'vitest';
import { buildEntityIndex, searchEntities, CATEGORY_IDS, FIXTURE_GROUPS } from './entityIndex';
import { parseWorkspaceState, serializeWorkspaceState, DEFAULT_STATE, WorkspaceState } from './urlState';
import { resolveTopicClauses } from '../hooks/useClauseDetailDrawer';
import { ISO_TOPICS } from '../data/isoTopicsData';

const index = buildEntityIndex();
const of = (kind: string) => index.filter(e => e.kind === kind);

describe('TC-WS-INDEX one index for every clause row, topic and fixture', () => {
  it('holds 23 clause rows, 13 topics and 24 fixtures', () => {
    expect(of('clause')).toHaveLength(23);
    expect(of('topic')).toHaveLength(13);
    expect(of('fixture')).toHaveLength(24);
  });

  it('gives every entity a unique kind + id', () => {
    const keys = index.map(e => `${e.kind}:${e.id}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe('TC-WS-TAXONOMY categories are mutually exclusive and collectively exhaustive', () => {
  it('puts every clause row and topic in exactly one of the six categories', () => {
    for (const e of [...of('clause'), ...of('topic')]) {
      expect(CATEGORY_IDS, `${e.kind}:${e.id}`).toContain(e.category);
    }
  });

  it('puts every fixture in exactly one of five standard groups, Commercial included', () => {
    for (const e of of('fixture')) expect(FIXTURE_GROUPS, e.id).toContain(e.group);
    const counted = FIXTURE_GROUPS.reduce((n, g) => n + of('fixture').filter(e => e.group === g).length, 0);
    expect(counted).toBe(24);
    expect(of('fixture').some(e => e.group === 'Commercial')).toBe(true);
  });
});

describe('TC-WS-SEARCH the search box finds every entity by its id first', () => {
  it.each(index.map(e => [e.kind, e.id]))('%s %s', (kind, id) => {
    const first = searchEntities(index, id)[0];
    expect(`${first.kind}:${first.id}`).toBe(`${kind}:${id}`);
  });

  it('reads "Fig. C.6" as C.6', () => {
    expect(searchEntities(index, 'Fig. C.6')[0].id).toBe('C.6');
  });

  it('returns everything for an empty query and nothing for nonsense', () => {
    expect(searchEntities(index, '  ')).toHaveLength(index.length);
    expect(searchEntities(index, 'zzzz-no-such-thing')).toEqual([]);
  });
});

describe('TC-WS-URL every screen survives a round trip through the address bar', () => {
  const roundTrip = (state: WorkspaceState) => parseWorkspaceState(serializeWorkspaceState(state), index);

  it.each(index.map(e => [e.kind, e.id]))('detail %s %s', (kind, id) => {
    const state: WorkspaceState = { ...DEFAULT_STATE, view: 'detail', entity: kind as WorkspaceState['entity'], id };
    expect(roundTrip(state)).toEqual(state);
  });

  it.each(index.map(e => [e.kind, e.id]))('detail %s %s with the list on its own kind', (kind, id) => {
    const state: WorkspaceState = {
      ...DEFAULT_STATE, view: 'detail', entity: kind as WorkspaceState['entity'], id, facet: kind as WorkspaceState['facet']
    };
    expect(roundTrip(state)).toEqual(state);
  });

  it('opens the list on the kind of the item shown when the address names no facet', () => {
    expect(parseWorkspaceState('?entity=topic&id=overriding-torque', index).facet).toBe('topic');
    expect(parseWorkspaceState('?entity=fixture&id=C.6', index).facet).toBe('fixture');
    expect(parseWorkspaceState('?entity=fixture&id=C.6&facet=clause', index).facet).toBe('clause');
  });

  it('keeps the specification tab of every topic', () => {
    for (const topic of ISO_TOPICS) {
      for (const clause of resolveTopicClauses(topic)) {
        const state: WorkspaceState = { ...DEFAULT_STATE, view: 'detail', entity: 'topic', id: topic.id, section: clause.id };
        expect(roundTrip(state)).toEqual(state);
      }
    }
  });

  it('keeps the list, search, filters, connector choice and the DVP view', () => {
    const state: WorkspaceState = {
      ...DEFAULT_STATE, view: 'dvp', facet: 'fixture', q: '6.6 滑牙', category: 'mechanical',
      group: 'Commercial', gender: 'female', type: 'slip'
    };
    expect(roundTrip(state)).toEqual(state);
  });

  it('leaves other parameters such as lang alone', () => {
    const out = serializeWorkspaceState({ ...DEFAULT_STATE, view: 'detail', entity: 'clause', id: '6.6' }, '?lang=en&view=dvp');
    expect(new URLSearchParams(out).get('lang')).toBe('en');
    expect(new URLSearchParams(out).get('view')).toBeNull();
  });

  it('falls back to the overview for an unknown entity and to defaults for bad values', () => {
    expect(parseWorkspaceState('?entity=clause&id=9.9&gender=x&cat=nope', index)).toEqual(DEFAULT_STATE);
  });

  it('writes nothing for the default state', () => {
    expect(serializeWorkspaceState(DEFAULT_STATE)).toBe('');
  });
});

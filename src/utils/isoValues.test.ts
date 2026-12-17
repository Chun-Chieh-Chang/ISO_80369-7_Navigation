import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';
import { ISO_VALUES, fmt } from '../data/isoValues';
import { findIsoValues, findIsoDrift } from './isoValuePatterns';

const SRC = join(__dirname, '..');

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return sourceFiles(p);
    return /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [p] : [];
  });

interface Piece { text: string; line: number; isKey: boolean }

/** Text a reader or an export can show: string literals, template pieces and JSX text. Comments are left out. */
const textPieces = (file: string): Piece[] => {
  const src = readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const pieces: Piece[] = [];
  const line = (n: ts.Node) => sf.getLineAndCharacterOfPosition(n.getStart()).line + 1;
  const visit = (n: ts.Node): void => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n) || ts.isLiteralTypeNode(n)) return;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) {
      const p = n.parent;
      const isKey = (ts.isPropertyAssignment(p) && p.name === n) || ts.isEnumMember(p) || ts.isPropertySignature(p);
      pieces.push({ text: n.text, line: line(n), isKey });
    } else if (ts.isJsxText(n)) {
      pieces.push({ text: n.text, line: line(n), isKey: false });
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return pieces;
};

const files = sourceFiles(SRC);
/** Data files keep their sentences; everything else must print values from isoValues.ts. */
const isDataFile = (f: string) => /[\\/]src[\\/]data[\\/]/.test(f) || /i18n[\\/]translations\.ts$/.test(f);
const isTable = (f: string) => /isoValuePatterns\.ts$/.test(f);

describe('TC-VALUES shared ISO values live in one data file', () => {
  it('prints each value as its table says', () => {
    expect(fmt('leakPressure')).toBe('300–330 kPa');
    expect(fmt('vacuumPressure')).toBe('80.0–88.0 kPa');
    expect(fmt('unscrewTorque', { sep: '~' })).toBe('0.018~0.020 N·m');
    expect(fmt('roughnessRa')).toBe('Ra ≤ 0.8 µm');
    expect(fmt('narrowLugWidth', { unit: 'mm' })).toBe('2.71mm');
    expect(fmt('leakRateLimit')).toBe('≤ 0.005 Pa·m³/s');
    expect(fmt('preAssemblyTorqueSlip', { prefix: '≤' })).toBe('≤0.10 N·m');
  });

  it('gives every value a source clause', () => {
    for (const [id, v] of Object.entries(ISO_VALUES)) expect([id, (v as { source: string }).source.length > 0]).toEqual([id, true]);
  });

  it('keeps hard-coded values out of code files (mirror-table keys excepted)', () => {
    const offenders = files
      .filter(f => !isDataFile(f) && !isTable(f))
      .flatMap(f => textPieces(f).filter(p => !p.isKey).flatMap(p => findIsoValues(p.text).map(m => `${relative(SRC, f)}:${p.line} ${m.text}`)));
    expect(offenders).toEqual([]);
  });

  it('keeps every sentence in the project consistent with the table (no value with one end changed)', () => {
    const drifted = files.flatMap(f => textPieces(f).flatMap(p => findIsoDrift(p.text).map(d => `${relative(SRC, f)}:${p.line} "${d.text}" (table: ${d.expected})`)));
    expect(drifted).toEqual([]);
  });

  it('flags a value whose end was changed (the check itself works)', () => {
    expect(findIsoDrift('Apply 26.5–27.6 N pre-assembly force').map(d => d.id)).toEqual(['preAssemblyForce']);
    expect(findIsoDrift('Apply 26.4~27.5 N').map(d => d.id)).toEqual(['preAssemblyForce']);
    expect(findIsoDrift('Hold at 300 - 340 kPa').map(d => d.id)).toEqual(['leakPressure']);
    expect(findIsoDrift('Apply 26.5–27.5 N and 300~330 kPa')).toEqual([]);
  });

  it('finds a value in every spelling the project uses and reprints it unchanged', () => {
    for (const text of ['26.5~27.5 N', '26.5 - 27.5 N', '26.5–27.5N', '0.08–0.12 N.m', '80.0 ~ 88.0 kPa', '5~6 秒', '≥ 48 小時', 'Ra ≤ 0.8 μm']) {
      const [m] = findIsoValues(text);
      expect(m ? fmt(m.id, m.opts) : '(no match)').toBe(text.replace('≥ ', ''));
    }
  });
});

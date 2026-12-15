import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir: string): string[] => readdirSync(dir).flatMap(f => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const px = (value: string, unit: string) => parseFloat(value) * (unit === 'rem' || unit === 'em' ? 16 : 1);

describe('TC-UI-13PX every text is at least 13px', () => {
  it('no component uses an arbitrary font size below 13px', () => {
    const small = walk('src').filter(f => f.endsWith('.tsx')).flatMap(f =>
      [...readFileSync(f, 'utf-8').matchAll(/text-\[(\d+(?:\.\d+)?)(px|rem|em)\]/g)]
        .filter(m => px(m[1], m[2]) < 13)
        .map(m => `${f}: ${m[0]}`));
    expect(small).toEqual([]);
  });

  it('the theme sets text-xs to at least 13px and the stylesheet sets no smaller font size, print included', () => {
    const css = readFileSync('src/index.css', 'utf-8');
    const xs = css.match(/--text-xs:\s*([\d.]+)(rem|px)/);
    expect(xs, '--text-xs missing').not.toBeNull();
    expect(px(xs![1], xs![2])).toBeGreaterThanOrEqual(13);
    const small = [...css.matchAll(/font-size:\s*([\d.]+)(px|rem|em)/g)].filter(m => px(m[1], m[2]) < 13).map(m => m[0]);
    expect(small).toEqual([]);
  });

  it('components set no inline font size below 13px', () => {
    const small = walk('src').filter(f => f.endsWith('.tsx')).flatMap(f =>
      [...readFileSync(f, 'utf-8').matchAll(/fontSize:\s*['"]?(\d+(?:\.\d+)?)(px)?/g)]
        .filter(m => parseFloat(m[1]) < 13)
        .map(m => `${f}: ${m[0]}`));
    expect(small).toEqual([]);
  });
});

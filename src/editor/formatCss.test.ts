import { describe, expect, it } from 'vitest';
import { FORMATS, getFormat } from '../core/formats';
import { ELEMENT_KINDS } from '../core/types';
import { formatCss } from './formatCss';

describe('formatCss', () => {
  it('styles every element in every format', () => {
    for (const format of FORMATS) {
      const css = formatCss(format);
      for (const kind of ELEMENT_KINDS) expect(css, `${format.id} ${kind}`).toContain(`.pl-el[data-kind="${kind}"] {`);
    }
  });

  it('centres act headings in a feature, though acts are not in its menu', () => {
    const feature = getFormat('feature-screenplay');
    expect(feature.elementOrder).not.toContain('act_start');
    const rule = formatCss(feature)
      .split('\n')
      .find((r) => r.startsWith('.pl-el[data-kind="act_start"] {'));
    expect(rule).toContain('text-align: center');
    expect(rule).toContain('font-weight: 700');
    expect(rule).toContain('text-decoration: underline');
  });
});

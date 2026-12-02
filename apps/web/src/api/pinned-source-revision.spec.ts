import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { PHIEN_BAN_NGUON_Q10_Q11 } from './pinned-source-revision';

describe('public ingress pins remain aligned with API Hán source manifest', () => {
  it('matches exact original Q10/Q11 SHA used by the server, not an arbitrary 64-hex pair', () => {
    const manifest = readFileSync(
      new URL('../../../api/src/sources/han-source-manifest.ts', import.meta.url),
      'utf8',
    );
    const sha = (quyen: 10 | 11): string => {
      const match = new RegExp(`quyen: ${quyen},[\\s\\S]*?sha256: '([a-f0-9]{64})'`).exec(manifest);
      expect(match?.[1], `missing exact Q${quyen} SHA`).toBeTruthy();
      return match![1]!;
    };

    expect(PHIEN_BAN_NGUON_Q10_Q11).toBe(`Q10:${sha(10)};Q11:${sha(11)}`);
    // Registry parity is a transport integrity guard, NOT a dated Yi/Ji oracle.
    expect(PHIEN_BAN_NGUON_Q10_Q11).not.toMatch(/Q10:0{64}|Q11:f{64}/);
  });
});

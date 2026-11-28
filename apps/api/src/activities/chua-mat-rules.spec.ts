import { describe, expect, it } from 'vitest';

import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { LoaiNguon } from '../sources/source-reference';
import { TacDongDungSu } from './activity-rule';
import { QUY_TAC_CHUA_MAT } from './chua-mat-rules';

describe('CHUA_MAT / 療目 Q11 source lock', () => {
  it('exact Hán Q11 + Việt p854: không Nên, chỉ Kị Bế nhật', () => {
    expect(QUY_TAC_CHUA_MAT).toHaveLength(1);
    expect(QUY_TAC_CHUA_MAT[0]?.dieuKien).toEqual({
      loai: 'TRUC',
      truc: ThapNhiTruc.BE,
    });
    expect(QUY_TAC_CHUA_MAT[0]?.tacDong).toBe(TacDongDungSu.KY);
    expect(QUY_TAC_CHUA_MAT.filter((rule) => rule.tacDong === TacDongDungSu.NEN)).toEqual([]);
  });

  it('giữ Việt p854 và Hán Q11 verified', () => {
    expect(new Set(QUY_TAC_CHUA_MAT[0]?.nguon.map((source) => source.loaiNguon))).toEqual(
      new Set([LoaiNguon.BAN_VIET, LoaiNguon.HAN_BAN]),
    );
    expect(QUY_TAC_CHUA_MAT[0]?.nguon.every((source) => source.daXacMinh)).toBe(true);
  });
});

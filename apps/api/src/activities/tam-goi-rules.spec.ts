import { describe, expect, it } from 'vitest';

import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { LoaiNguon } from '../sources/source-reference';
import { TacDongDungSu } from './activity-rule';
import { QUY_TAC_TAM_GOI } from './tam-goi-rules';

function key(rule: (typeof QUY_TAC_TAM_GOI)[number]): string {
  const d = rule.dieuKien;
  if (d.loai === 'YEU_TO') return 'YEU_TO:' + d.ma;
  if (d.loai === 'TRUC') return 'TRUC:' + d.truc;
  if (d.loai === 'CHI_NGAY') return 'CHI_NGAY:' + d.chi;
  throw new Error('Unexpected condition ' + d.loai);
}

describe('TAM_GOI Q11 source lock', () => {
  it('khớp exact 5 Nên', () => {
    expect(
      QUY_TAC_TAM_GOI.filter((r) => r.tacDong === TacDongDungSu.NEN)
        .map(key)
        .sort(),
    ).toEqual(
      [
        'TRUC:' + ThapNhiTruc.TRU,
        'YEU_TO:' + MaYeuTo.GIAI_THAN,
        'YEU_TO:' + MaYeuTo.NGU_LY,
        'CHI_NGAY:' + DiaChi.HOI,
        'CHI_NGAY:' + DiaChi.TY,
      ].sort(),
    );
  });

  it('khớp exact 1 Kị: Phục Xã', () => {
    expect(QUY_TAC_TAM_GOI.filter((r) => r.tacDong === TacDongDungSu.KY).map(key)).toEqual([
      'YEU_TO:' + MaYeuTo.PHUC_XA,
    ]);
  });

  it('mọi rule giữ Việt p853 + Hán Q11 verified', () => {
    for (const rule of QUY_TAC_TAM_GOI) {
      expect(new Set(rule.nguon.map((source) => source.loaiNguon))).toEqual(
        new Set([LoaiNguon.BAN_VIET, LoaiNguon.HAN_BAN]),
      );
      expect(rule.nguon.every((source) => source.daXacMinh)).toBe(true);
    }
  });
});

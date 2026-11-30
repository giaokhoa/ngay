import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { LoaiNguon } from './source-reference';
import {
  MENH_DE_TU_TAO_Q33,
  kiemTraMenhDeTuTaoQ33,
  phanLoaiNguonTuTaoQ33,
  type MenhDeTuTaoNguonQ33,
} from './hiep-ky-q33-construction-scope';

const archived = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_032.txt'),
  'utf8',
);

function literalFolio(folio: string): string {
  const marker = '<pb:KR3g0051_' + folio + '>¶';
  const part = archived.split(marker)[1];
  if (!part) throw new Error('Không tìm thấy tờ Hán gốc ' + folio);
  return part.split('<pb:KR3g0051_')[0]!;
}

function modified(index: number, patch: Partial<MenhDeTuTaoNguonQ33>) {
  return MENH_DE_TU_TAO_Q33.map((x, i) => (i === index ? { ...x, ...patch } : x));
}

describe('Q33 論開山立向與修山修向不同 visually read Tập II pp742–743 + pinned Han WYG39b–40b', () => {
  it('locks eight distinct source propositions, with exact Han quotes on correct folio and Vietnamese printed/PDF page', () => {
    expect(MENH_DE_TU_TAO_Q33).toHaveLength(8);
    expect(kiemTraMenhDeTuTaoQ33()).toEqual([]);
    for (const clause of MENH_DE_TU_TAO_Q33) {
      expect(literalFolio(clause.trangHan)).toContain(clause.trichHan);
      expect(clause.trangPdfViet).toBe(clause.trangViet + 3);
      expect(clause.thamChieu[0]).toMatchObject({
        loaiNguon: LoaiNguon.BAN_VIET,
        tap: 2,
        quyen: 33,
        trang: clause.trangViet,
        daXacMinh: true,
      });
      expect(clause.thamChieu[1]).toMatchObject({
        loaiNguon: LoaiNguon.HAN_BAN,
        quyen: 33,
        muc: '論開山立向與修山修向不同',
        daXacMinh: true,
      });
      expect(clause.trangThai).toBe('VIET_HAN_DA_DOI_CHIEU_CHUA_CO_ORACLE');
      expect(clause.duocPhepKetLuanNgay).toBe(false);
    }
  });

  it('a wholly NEW house means 開山立向, not an implicit rear/front repair', () => {
    expect(phanLoaiNguonTuTaoQ33({ loai: 'LAM_MOI' })).toEqual({
      loai: 'KHAI_SON_LAP_HUONG_MOI',
      maMenhDePhaiDoc: ['Q33:KHAI_SON_LAP_HUONG:MOI'],
      duocPhepKetLuanNgay: false,
    });
    expect(
      phanLoaiNguonTuTaoQ33({
        loai: 'LAM_MOI',
        viTriTuSua: 'PHIA_TRUOC',
      }),
    ).toEqual({ loai: 'LOI_CAU_TRUC', duocPhepKetLuanNgay: false });
  });

  it('back of an inhabited house is 修山 (not a new 開山), with 修方 and 三煞 facing-source statements', () => {
    const result = phanLoaiNguonTuTaoQ33({
      loai: 'SUA_NHA_DANG_O',
      viTriTuSua: 'PHIA_SAU',
    });
    expect(result).toEqual({
      loai: 'TU_SON_NHA_CU_PHIA_SAU',
      maMenhDePhaiDoc: [
        'Q33:TU_SON:SAU_NHA_CU',
        'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
        'Q33:TU_SON:TAM_SAT_O_HUONG',
      ],
      duocPhepKetLuanNgay: false,
    });
  });

  it('front of an inhabited house is 修向 and cannot silently replace the Sơn hazard by a front-only rule', () => {
    const result = phanLoaiNguonTuTaoQ33({
      loai: 'SUA_NHA_DANG_O',
      viTriTuSua: 'PHIA_TRUOC',
    });
    expect(result).toMatchObject({
      loai: 'TU_HUONG_NHA_CU_PHIA_TRUOC',
      maMenhDePhaiDoc: [
        'Q33:TU_HUONG:TRUOC_NHA_CU',
        'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
        'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON',
      ],
      duocPhepKetLuanNgay: false,
    });
  });

  it('with buildings BOTH in front and behind the repair, additional 中宮 source evidence is required', () => {
    for (const viTriTuSua of ['PHIA_SAU', 'PHIA_TRUOC'] as const) {
      const result = phanLoaiNguonTuTaoQ33({
        loai: 'SUA_NHA_DANG_O',
        viTriTuSua,
        nhaHaiPhia: true,
      });
      expect(result.loai).not.toBe('LOI_CAU_TRUC');
      if (result.loai !== 'LOI_CAU_TRUC') {
        expect(result.maMenhDePhaiDoc).toContain('Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU');
        expect(result.duocPhepKetLuanNgay).toBe(false);
      }
    }
    const result = phanLoaiNguonTuTaoQ33({
      loai: 'SUA_NHA_DANG_O',
      viTriTuSua: 'PHIA_SAU',
      nhaHaiPhia: false,
    });
    expect(result.loai).not.toBe('LOI_CAU_TRUC');
    if (result.loai !== 'LOI_CAU_TRUC') {
      expect(result.maMenhDePhaiDoc).not.toContain('Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU');
    }
  });

  it('unknown position remains UNKNOWN, never treated as an auspicious new house', () => {
    for (const input of [
      { loai: 'SUA_NHA_DANG_O' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'KHAC' },
    ]) {
      expect(phanLoaiNguonTuTaoQ33(input)).toEqual({
        loai: 'CHUA_KHOA_PHAM_VI_THUC_TE',
        maMenhDePhaiDoc: [],
        duocPhepKetLuanNgay: false,
      });
    }
  });

  it('rejects malformed option bags, invented position, backwards source type or extra arbitrary year', () => {
    for (const input of [
      null,
      undefined,
      false,
      '',
      [],
      {},
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'SOMETIME' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_SAU', nhaHaiPhia: 'co' },
      { loai: 'LAM_MOI', nhaHaiPhia: false },
      { loai: 'KHAI_THAC_MO' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_TRUOC', namSinh: 1986 },
    ]) {
      expect(phanLoaiNguonTuTaoQ33(input)).toEqual({
        loai: 'LOI_CAU_TRUC',
        duocPhepKetLuanNgay: false,
      });
    }
  });

  it('a forged Han quotation, volume, scope, page, or verification status fails closed', () => {
    const base = MENH_DE_TU_TAO_Q33[0]!;
    for (const caseRows of [
      modified(0, { trichHan: '未經原文證實之神煞' }),
      modified(0, { trangHan: 'WYG_032-40a' }),
      modified(0, { trangViet: 743, trangPdfViet: 746 }),
      modified(0, { duocPhepKetLuanNgay: true as never }),
      modified(0, { scope: 'TU_HUONG' }),
      modified(0, {
        thamChieu: [
          base.thamChieu[0],
          {
            ...base.thamChieu[1],
            daXacMinh: false,
          },
        ],
      }),
      modified(0, { id: MENH_DE_TU_TAO_Q33[1]!.id }),
      MENH_DE_TU_TAO_Q33.slice(1),
    ]) {
      expect(kiemTraMenhDeTuTaoQ33(caseRows).length).toBeGreaterThan(0);
    }
  });
});

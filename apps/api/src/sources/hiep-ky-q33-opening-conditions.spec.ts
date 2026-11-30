import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  MENH_DE_MO_BANG_TUONG_CHU_Q33,
  kiemTraMenhDeMoBangQ33,
  traViDuMoBangQ33,
  type MenhDeMoBangQ33,
} from './hiep-ky-q33-opening-conditions';
import {
  BANG_60_CAP_TUONG_CHU_Q33,
  traCapTuongChuTrongBangQ33,
} from './hiep-ky-q33-60-tuong-chu-pairs';
import { LoaiNguon } from './source-reference';

const archivedQ33 = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_032.txt'),
  'utf8',
);
const q33Folio38a = archivedQ33
  .split('<pb:KR3g0051_WYG_032-38a>¶')[1]!
  .split('<pb:KR3g0051_WYG_032-38b>¶')[0]!;

function change(index: number, patch: Partial<MenhDeMoBangQ33>): readonly MenhDeMoBangQ33[] {
  return MENH_DE_MO_BANG_TUONG_CHU_Q33.map((row, i) => (i === index ? { ...row, ...patch } : row));
}

describe('Q33 original p739 / WYG_032-38a: three clash relations before 60-row list', () => {
  it('four separate statements and every Hán quote exists EXACTLY on the pinned folio', () => {
    expect(MENH_DE_MO_BANG_TUONG_CHU_Q33).toHaveLength(4);
    expect(kiemTraMenhDeMoBangQ33()).toEqual([]);
    expect(q33Folio38a).toContain('天尅地衝');
    expect(q33Folio38a).toContain('天比地衝');
    expect(q33Folio38a).toContain('故不列表');
    for (const row of MENH_DE_MO_BANG_TUONG_CHU_Q33) {
      expect(row.trichHan.length).toBeGreaterThan(0);
      for (const exactQuote of row.trichHan) {
        expect(q33Folio38a).toContain(exactQuote);
      }
      expect(row.nguon[0]).toMatchObject({
        loaiNguon: LoaiNguon.BAN_VIET,
        tap: 2,
        quyen: 33,
        trang: 739,
        daXacMinh: true,
      });
      expect(row.nguon[1]).toMatchObject({
        loaiNguon: LoaiNguon.HAN_BAN,
        quyen: 33,
        muc: '論相主',
        daXacMinh: true,
      });
      expect(row.duocPhepKetLuanNgay).toBe(false);
    }
  });

  it('Giáp Tý kị Canh Ngọ and Giáp Ngọ are SOURCE TEXT, deliberately not among the 60 listed pairs', () => {
    const [clash, sameStem] = MENH_DE_MO_BANG_TUONG_CHU_Q33;
    expect(clash!.id).toBe('Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG');
    expect(sameStem!.id).toBe('Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG');
    expect(clash!.viDu).toMatchObject({
      canChiMenh: 'Giáp Tý',
      canChiDangXet: 'Canh Ngọ',
      coTrongBang60: false,
    });
    expect(sameStem!.viDu).toMatchObject({
      canChiMenh: 'Giáp Tý',
      canChiDangXet: 'Giáp Ngọ',
      coTrongBang60: false,
    });
    expect(traCapTuongChuTrongBangQ33('Giáp Tý', 'Canh Ngọ')).toEqual({
      loai: 'KHONG_TIM_THAY_CAP_TRONG_BANG_Q33',
      duocPhepKetLuanNgay: false,
    });
    expect(traCapTuongChuTrongBangQ33('Giáp Tý', 'Giáp Ngọ')).toEqual({
      loai: 'KHONG_TIM_THAY_CAP_TRONG_BANG_Q33',
      duocPhepKetLuanNgay: false,
    });
    expect(traViDuMoBangQ33(clash!.id).menhDe?.viDu?.coTrongBang60).toBe(false);
    expect(traViDuMoBangQ33(sameStem!.id).menhDe?.viDu?.coTrongBang60).toBe(false);
    expect(BANG_60_CAP_TUONG_CHU_Q33).toHaveLength(60);
  });

  it('burial-specific Nạp âm relation must NOT be generalized to all activities, Mậu Ngọ/Bính Tý in 60-row source', () => {
    const burial = MENH_DE_MO_BANG_TUONG_CHU_Q33[2]!;
    expect(burial.id).toBe('Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH');
    expect(burial.phamVi).toBe('RIENG_AN_TANG');
    expect(burial.viDu).toEqual({
      canChiMenh: 'Mậu Ngọ',
      canChiDangXet: 'Bính Tý',
      coTrongBang60: true,
    });
    expect(traCapTuongChuTrongBangQ33('Mậu Ngọ', 'Bính Tý').loai).toBe('CO_CAP_TRONG_VAN_BAN_Q33');
    expect(burial.trichHan.join(' ')).toContain('𦵏日納音');
    expect(burial.duocPhepKetLuanNgay).toBe(false);
  });

  it('preserves terminology discrepancy: Vietnamese “thiên tựa”, Han 天比, and Han-only explicit 故不列表', () => {
    const phrase = MENH_DE_MO_BANG_TUONG_CHU_Q33[1]!;
    expect(phrase.tenViet).toContain('Thiên tựa');
    expect(phrase.tenViet).toContain('天比地衝');
    const omission = MENH_DE_MO_BANG_TUONG_CHU_Q33[3]!;
    expect(omission.trangThaiDoiChieu).toBe('HAN_NOI_RO_HON_BAN_VIET');
    expect(omission.trichHan).toContain('衝天比地衝顯而易明故不列表');
    expect(omission.banChat).toBe('GHI_CHU_PHAM_VI_BANG');
    expect(omission.duocPhepKetLuanNgay).toBe(false);
  });

  it('unknown statement ID is not silently replaced with a guessed source judgment', () => {
    expect(traViDuMoBangQ33('Q33:TRUOC_BANG:BIA_THEM')).toEqual({
      menhDe: null,
      duocPhepKetLuanNgay: false,
    });
  });

  it('rejects forged page, artificial date oracle, missing Hán witness and duplicate original ID', () => {
    const base = MENH_DE_MO_BANG_TUONG_CHU_Q33[0]!;
    for (const rows of [
      change(0, { duocPhepKetLuanNgay: true as never }),
      change(0, { nguon: [{ ...base.nguon[0], trang: 740 }, base.nguon[1]] }),
      change(0, { nguon: [base.nguon[0], { ...base.nguon[1], daXacMinh: false }] }),
      change(0, { trichHan: [] }),
      change(0, { trichHan: ['KHÔNG CÓ HÁN'] }),
      change(0, {
        viDu: { canChiMenh: 'Giáp Tý', canChiDangXet: 'Mậu Ngọ', coTrongBang60: false },
      }),
      change(2, { phamVi: 'NAM_THANG_NGAY_GIO' }),
      change(3, { trangThaiDoiChieu: 'DA_CO_HAI_BAN' }),
      change(0, { id: MENH_DE_MO_BANG_TUONG_CHU_Q33[1]!.id }),
      MENH_DE_MO_BANG_TUONG_CHU_Q33.slice(0, 3),
    ]) {
      expect(kiemTraMenhDeMoBangQ33(rows).length).toBeGreaterThan(0);
    }
  });
});

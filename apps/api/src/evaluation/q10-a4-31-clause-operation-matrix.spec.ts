import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { MA_TRAN_Q10_A4 } from './q10-a4-31-clause-operation-matrix';

/** Independent original-book invariants copied from Vietnamese T1 835–837
 * and Hán WYG_010-73b..77a. Not code-produced evaluator expectations. */
const WYG = [
  '73b',
  '73b',
  '73b',
  '73b',
  '74a',
  '74a',
  '74a',
  '74a',
  '74a',
  '74b',
  '74b',
  '74b',
  '74b',
  '74b',
  '74b',
  '75a',
  '75a',
  '75a,75b',
  '75b',
  '75b',
  '75b,76a',
  '76a',
  '76a',
  '76a',
  '76b',
  '76b',
  '76b',
  '76b',
  '76b',
  '77a',
  '77a',
] as const;
const VIET = [
  835,
  835,
  835,
  835,
  835,
  835,
  835,
  835,
  835,
  835,
  835,
  836,
  836,
  836,
  836,
  836,
  836,
  836,
  836,
  836,
  836,
  837,
  null,
  837,
  837,
  837,
  837,
  837,
  837,
  837,
  837,
] as const;
const PHAM_VI_PHEP = [
  'THU_TU_PHO_CHU',
  'CHI_CHU_MOT_NEN',
  'CHI_CHU_MOT_NEN',
  'GIU_KY_DUC_VAN_KY',
  'GIU_KY_DUC_VAN_KY',
  'MIEN_KY_CO_DIEU_KIEN',
  'CHAN_NEN_THEO_KY_KHAC',
  'CHAN_NEN_THEO_KY_KHAC',
  'CHAN_NEN_THEO_KY_KHAC',
  'CHAN_NEN_THEO_KY_KHAC',
  'CHAN_NEN_THEO_KY_KHAC',
  'LIEN_THONG_KHONG_CHU_KY',
  'CHAN_NEN_THEO_KY_KHAC',
  'CHAN_NEN_THEO_KY_KHAC',
  'DOI_TEN_NEN',
  'DOI_TEN_NEN',
  'LIEN_THONG_KHONG_CHU_KY',
  'LIEN_THONG_KHONG_CHU_KY',
  'LIEN_THONG_HAI_CHIEU',
  'LIEN_THONG_KHONG_CHU_KY',
  'LIEN_THONG_KHONG_CHU_KY',
  'LIEN_THONG_HAI_CHIEU',
  'LIEN_THONG_KHONG_CHU_KY',
  'LIEN_THONG_HAI_CHIEU',
  'CO_NEN_KHI_CAN_BANG',
  'GIOI_HAN_CHU_THEO_VIEC',
  'GIOI_HAN_CHU_THEO_VIEC',
  'GIOI_HAN_CHU_THEO_VIEC',
  'NGOAI_LE_CAT_GIAI_HUNG',
  'NGOAI_LE_CAT_GIAI_HUNG',
  'NGAY_THANG_DAC_BIET',
] as const;

describe('A4 M2 — 31/31 original Q10 source-to-operation shadow matrix', () => {
  it('pins the independent original corpus, all 31 exact Hán clauses and folios', () => {
    const q10 = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'));
    expect(createHash('sha256').update(q10).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const text = q10
      .toString('utf8')
      .replace(/<pb:[^>]+>/g, '')
      .replace(/[¶\s]/g, '');
    expect(MA_TRAN_Q10_A4).toHaveLength(31);
    expect(DIEU_LE_PHO_CHU_Q10).toHaveLength(31);
    expect(MUC_NGUON_PHO_CHU_Q10).toHaveLength(31);
    for (let i = 0; i < 31; i++) {
      const row = MA_TRAN_Q10_A4[i]!;
      const original = DIEU_LE_PHO_CHU_Q10[i]!;
      expect(row.so).toBe(i + 1);
      expect(row.maKhoan).toBe('Q10:PHO_CHU_' + String(i + 1).padStart(2, '0'));
      expect(row.hanWyg.join(',')).toBe(WYG[i]);
      expect(row.vietTrangIn).toBe(VIET[i]);
      expect(row.vietPdfTrang).toBe(VIET[i] === null ? null : VIET[i]! + 7);
      expect(row.phep).toBe(PHAM_VI_PHEP[i]);
      expect(row.nguyenVanHan).toBe(original.nguyenVanHan);
      expect(text).toContain(row.nguyenVanHan);
      // Some exact source triggers are just a short glyph name (e.g. 開日).
      expect(row.dieuKienKichHoat.trim().length).toBeGreaterThan(0);
      expect(row.anhHuongDungSu.length).toBeGreaterThan(1);
      expect(row.uuTienVaNgoaiLe.length).toBeGreaterThan(4);
      expect(['SOURCE_LOCKED', 'SEMANTIC_VERIFIED']).toContain(row.trangThai);
      expect(row.oracleNgay).toBe(false);
      expect(row.productionEnabled).toBe(false);
      expect(row.duocPhepPhoChu).toBe(false);
    }
  });

  it('preserves three original Vietnamese/Hán discrepancies without filling missing words', () => {
    const pc23 = MA_TRAN_Q10_A4[22]!;
    expect(pc23.maKhoan).toBe('Q10:PHO_CHU_23');
    expect(pc23.nguonViet).toBe('BI_LUOC_KHOAN');
    expect(pc23.vietTrangIn).toBeNull();
    expect(pc23.hanWyg).toEqual(['76a']);
    expect(pc23.nguyenVanHan).toContain('如遇專忌之日則仍註忌');
    expect(pc23.saiKhacIds).toEqual(['Q10_PHO_CHU_PC23_VIET_OMISSION']);
    expect(pc23.trangThai).toBe('SOURCE_LOCKED');

    const pc30 = MA_TRAN_Q10_A4[29]!;
    expect(pc30.nguyenVanHan).toContain('照月厭所忌');
    expect(pc30.saiKhacIds).toContain('Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM');
    expect(pc30.trangThai).toBe('SOURCE_LOCKED');

    const pc31 = MA_TRAN_Q10_A4[30]!;
    expect(pc31.nguyenVanHan).toContain('六月甲子七月戊申八月庚辰');
    expect(pc31.saiKhacIds).toContain('Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN');
    expect(pc31.trangThai).toBe('SOURCE_LOCKED');
  });

  it('enforces distinct logic for source Yi, no-Ji, no-Yi, retained Ji and non-waivable exceptions', () => {
    expect(MA_TRAN_Q10_A4[3]?.phep).toBe('GIU_KY_DUC_VAN_KY');
    expect(MA_TRAN_Q10_A4[4]?.phep).toBe('GIU_KY_DUC_VAN_KY');
    expect(MA_TRAN_Q10_A4[5]?.uuTienVaNgoaiLe).toContain('徳猶忌');
    expect(MA_TRAN_Q10_A4[17]?.uuTienVaNgoaiLe).toContain('不將');
    expect(MA_TRAN_Q10_A4[21]?.phep).toBe('LIEN_THONG_HAI_CHIEU');
    expect(MA_TRAN_Q10_A4[22]?.uuTienVaNgoaiLe).toContain('專忌');
    expect(MA_TRAN_Q10_A4[24]?.phep).toBe('CO_NEN_KHI_CAN_BANG');
    expect(MA_TRAN_Q10_A4[24]?.uuTienVaNgoaiLe).toContain('CÓ Nghi');
    expect(MA_TRAN_Q10_A4[30]?.uuTienVaNgoaiLe).toContain('七月戊申');
    expect(MA_TRAN_Q10_A4.every((x) => !x.oracleNgay && !x.productionEnabled)).toBe(true);
  });
});

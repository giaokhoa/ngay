import { describe, expect, it } from 'vitest';

import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TinhYeuToNgayService } from './factors.service';
import { MaYeuTo } from './domain/factor-code';
import { LoaiNguon } from '../sources/source-reference';
import { kiemTraYeuToTheoChiThangDaKhoa } from './monthly-source-proof';
import {
  DINH_NGHIA_AM_DUONG_DUC_Q6,
  DINH_NGHIA_AM_DUC_Q6,
  DINH_NGHIA_DUONG_DUC_Q6,
} from './q6-yin-yang-virtue-definitions';
import { layDacTaYeuToThangDaKhoaQ11 } from './q11-monthly-verified-registry';

const MONTHS = [
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
  DiaChi.THAN,
  DiaChi.DAU,
  DiaChi.TUAT,
  DiaChi.HOI,
  DiaChi.TY,
  DiaChi.SUU,
];
// Independently transcribed monthly Hán WYG_006-48b..50a and canonical
// Vietnamese Tập I source circles pages 527 (陽徳), 529 (隂徳).
// Do not build expected values by importing the runtime factor maps.
const YANG = [
  DiaChi.TUAT,
  DiaChi.TY,
  DiaChi.DAN,
  DiaChi.THIN,
  DiaChi.NGO,
  DiaChi.THAN,
  DiaChi.TUAT,
  DiaChi.TY,
  DiaChi.DAN,
  DiaChi.THIN,
  DiaChi.NGO,
  DiaChi.THAN,
];
const YIN = [
  DiaChi.DAU,
  DiaChi.MUI,
  DiaChi.TI,
  DiaChi.MAO,
  DiaChi.SUU,
  DiaChi.HOI,
  DiaChi.DAU,
  DiaChi.MUI,
  DiaChi.TI,
  DiaChi.MAO,
  DiaChi.SUU,
  DiaChi.HOI,
];
const factors = new TinhYeuToNgayService();

describe('Q6 original 12-month 乾陽徳 / 坤隂徳: bilingual independent calendar oracles', () => {
  it('retains two distinct Q6 monthly tables, exact Hán names and original verified Vietnamese pages', () => {
    expect(DINH_NGHIA_AM_DUONG_DUC_Q6).toEqual([DINH_NGHIA_DUONG_DUC_Q6, DINH_NGHIA_AM_DUC_Q6]);
    for (const [code, name, page, anchor] of [
      [MaYeuTo.DUONG_DUC, '陽徳', 527, 'WYG_006-48b..50a'],
      [MaYeuTo.AM_DUC, '隂徳', 529, 'WYG_006-49b..50a'],
    ] as const) {
      const info = layDacTaYeuToThangDaKhoaQ11(code)!;
      expect(info).toMatchObject({ ma: code, quyen: 6, tenHan: name });
      const rule = info.danhMuc.filter((x) => x.ma === code);
      expect(rule).toHaveLength(1);
      expect(rule[0]!.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: LoaiNguon.BAN_VIET,
          quyen: 6,
          tap: 1,
          trang: page,
          tenGoc: name,
          daXacMinh: true,
        }),
        expect.objectContaining({
          loaiNguon: LoaiNguon.HAN_BAN,
          quyen: 6,
          tenGoc: name,
          daXacMinh: true,
          ghiChu: expect.stringContaining(anchor),
        }),
      ]);
    }
    expect(DINH_NGHIA_DUONG_DUC_Q6.nguon).not.toEqual(DINH_NGHIA_AM_DUC_Q6.nguon);
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.THIEN_DUC)?.tenHan).not.toBe('陽徳');
  });

  it('12 months × 60 sexagenary day pairs: exactly one Q6 Yang or Yin when its independent table matches', () => {
    let yang = 0,
      yin = 0,
      both = 0,
      neither = 0;
    for (const [m, month] of MONTHS.entries()) {
      for (let i = 0; i < 60; i++) {
        const branch = DIA_CHI_THEO_THU_TU[i % 12]!;
        const stem = THIEN_CAN_THEO_THU_TU[i % 10]!;
        const original = factors.tinh({
          chiThang: month,
          canNgay: stem,
          chiNgay: branch,
          dangThoVuong: false,
        });
        const expectedYang = branch === YANG[m];
        const expectedYin = branch === YIN[m];
        expect(original.filter((x) => x.ma === MaYeuTo.DUONG_DUC)).toHaveLength(
          expectedYang ? 1 : 0,
        );
        expect(original.filter((x) => x.ma === MaYeuTo.AM_DUC)).toHaveLength(expectedYin ? 1 : 0);
        for (const [code, yes] of [
          [MaYeuTo.DUONG_DUC, expectedYang],
          [MaYeuTo.AM_DUC, expectedYin],
        ] as const) {
          const spec = layDacTaYeuToThangDaKhoaQ11(code)!;
          const proof = kiemTraYeuToTheoChiThangDaKhoa(spec, original, month, branch);
          expect(proof).toMatchObject({ coYeuTo: yes, daKhoaNguon: true });
          expect(proof.nguonYeuTo).toHaveLength(2);
        }
        if (expectedYang) yang++;
        if (expectedYin) yin++;
        if (expectedYang && expectedYin) both++;
        if (!expectedYang && !expectedYin) neither++;
      }
    }
    expect(yang).toBe(60);
    expect(yin).toBe(60);
    expect(both).toBe(0);
    expect(neither).toBe(600);
  }, 20000);

  it('original month orbits repeat after 6 steps, reverse polarity and never borrow Q5 TianDe', () => {
    for (let m = 0; m < 12; m++) {
      expect(YANG[(m + 6) % 12]).toBe(YANG[m]);
      expect(YIN[(m + 6) % 12]).toBe(YIN[m]);
      expect(YANG[m]).not.toBe(YIN[m]);
    }
    expect(YANG[0]).toBe(DiaChi.TUAT);
    expect(YANG[1]).toBe(DiaChi.TY);
    expect(YIN[0]).toBe(DiaChi.DAU);
    expect(YIN[1]).toBe(DiaChi.MUI);
  });

  it('source forgery: removed, duplicate or forged bilingual references fail validation for both factor names', () => {
    for (const [code, month, branch] of [
      [MaYeuTo.DUONG_DUC, DiaChi.DAN, DiaChi.TUAT],
      [MaYeuTo.AM_DUC, DiaChi.DAN, DiaChi.DAU],
    ] as const) {
      const original = factors.tinh({
        chiThang: month,
        canNgay: THIEN_CAN_THEO_THU_TU[0]!,
        chiNgay: branch,
        dangThoVuong: false,
      });
      const spec = layDacTaYeuToThangDaKhoaQ11(code)!;
      const matches = original.filter((x) => x.ma === code);
      expect(matches).toHaveLength(1);
      for (const forged of [original.filter((x) => x.ma !== code), [...original, ...matches]]) {
        expect(() => kiemTraYeuToTheoChiThangDaKhoa(spec, forged, month, branch)).toThrow();
      }
      const forgedRefs = original.map((x) => (x.ma === code ? { ...x, nguon: [] } : x));
      // The common verifier reports invalid bilingual provenance via a
      // FALSE certificate instead of throwing on a correctly present factor.
      // The Q11 closure MUST reject this false certificate.
      expect(kiemTraYeuToTheoChiThangDaKhoa(spec, forgedRefs, month, branch).daKhoaNguon).toBe(
        false,
      );
    }
  });
});

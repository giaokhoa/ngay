import { describe, expect, it } from 'vitest';

import { DIA_CHI_THEO_THU_TU, DiaChi } from './domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from './domain/heavenly-stem';
import {
  GiaiDoanSinhVuong,
  tinhSinhVuongCanTaiChi,
  tinhSinhVuongNguHanhTheoThe,
  type NguHanhCanBan,
} from './q1-five-elements-life-cycle';

describe('Bản nguyên Q1 五行生旺: algorithm, NOT 120 hardcoded cells', () => {
  it('all ten 長生 anchors are independent Q1 p87 source text, including 戊/己 Earth', () => {
    const sourcePairs = [
      [ThienCan.GIAP, DiaChi.HOI],
      [ThienCan.AT, DiaChi.NGO],
      [ThienCan.BINH, DiaChi.DAN],
      [ThienCan.DINH, DiaChi.DAU],
      [ThienCan.MAU, DiaChi.DAN],
      [ThienCan.KY, DiaChi.DAU],
      [ThienCan.CANH, DiaChi.TI],
      [ThienCan.TAN, DiaChi.TY],
      [ThienCan.NHAM, DiaChi.THAN],
      [ThienCan.QUY, DiaChi.MAO],
    ] as const;
    for (const [can, chi] of sourcePairs) {
      expect(tinhSinhVuongCanTaiChi(can, chi)).toBe(GiaiDoanSinhVuong.TRUONG_SINH);
    }
  });

  it('printed Q1 source table Viet T1 p84 row Dần: all 10 stems', () => {
    const fromPrintedRow = [
      GiaiDoanSinhVuong.LAM_QUAN, // Giáp
      GiaiDoanSinhVuong.DE_VUONG, // Ất
      GiaiDoanSinhVuong.TRUONG_SINH, // Bính
      GiaiDoanSinhVuong.TU, // Đinh
      GiaiDoanSinhVuong.TRUONG_SINH, // Mậu
      GiaiDoanSinhVuong.TU, // Kỷ
      GiaiDoanSinhVuong.TUYET, // Canh
      GiaiDoanSinhVuong.THAI, // Tân
      GiaiDoanSinhVuong.BENH, // Nhâm
      GiaiDoanSinhVuong.MOC_DUC, // Quý
    ];
    expect(THIEN_CAN_THEO_THU_TU.map((can) => tinhSinhVuongCanTaiChi(can, DiaChi.DAN))).toEqual(
      fromPrintedRow,
    );
  });

  it('printed Q1 source table Viet T1 p85 row Tị: all 10 stems', () => {
    const fromPrintedRow = [
      GiaiDoanSinhVuong.BENH, // Giáp
      GiaiDoanSinhVuong.MOC_DUC, // Ất
      GiaiDoanSinhVuong.LAM_QUAN, // Bính
      GiaiDoanSinhVuong.DE_VUONG, // Đinh
      GiaiDoanSinhVuong.LAM_QUAN, // Mậu
      GiaiDoanSinhVuong.DE_VUONG, // Kỷ
      GiaiDoanSinhVuong.TRUONG_SINH, // Canh
      GiaiDoanSinhVuong.TU, // Tân
      GiaiDoanSinhVuong.TUYET, // Nhâm
      GiaiDoanSinhVuong.THAI, // Quý
    ];
    expect(THIEN_CAN_THEO_THU_TU.map((can) => tinhSinhVuongCanTaiChi(can, DiaChi.TI))).toEqual(
      fromPrintedRow,
    );
  });

  it('printed Q1 source table Viet T1 p86 row Hợi: check yin/yang directions', () => {
    const fromPrintedRow = [
      GiaiDoanSinhVuong.TRUONG_SINH,
      GiaiDoanSinhVuong.TU,
      GiaiDoanSinhVuong.TUYET,
      GiaiDoanSinhVuong.THAI,
      GiaiDoanSinhVuong.TUYET,
      GiaiDoanSinhVuong.THAI,
      GiaiDoanSinhVuong.BENH,
      GiaiDoanSinhVuong.MOC_DUC,
      GiaiDoanSinhVuong.LAM_QUAN,
      GiaiDoanSinhVuong.DE_VUONG,
    ];
    expect(THIEN_CAN_THEO_THU_TU.map((can) => tinhSinhVuongCanTaiChi(can, DiaChi.HOI))).toEqual(
      fromPrintedRow,
    );
  });

  it('all 120 stem/branch combinations visit each phase once per stem', () => {
    for (const can of THIEN_CAN_THEO_THU_TU) {
      const all = DIA_CHI_THEO_THU_TU.map((chi) => tinhSinhVuongCanTaiChi(can, chi));
      expect(new Set(all).size).toBe(12);
      expect(all).toHaveLength(12);
    }
  });

  it('Q1 p86–87 original distinction: 五行體 土生申 vs 陰陽選擇用 戊寄生寅', () => {
    const fiveElements: readonly [NguHanhCanBan, DiaChi][] = [
      ['MOC', DiaChi.HOI],
      ['HOA', DiaChi.DAN],
      ['THO', DiaChi.THAN],
      ['KIM', DiaChi.TI],
      ['THUY', DiaChi.THAN],
    ];
    for (const [hanh, chi] of fiveElements)
      expect(tinhSinhVuongNguHanhTheoThe(hanh, chi)).toBe(GiaiDoanSinhVuong.TRUONG_SINH);
    // Critical original law: do NOT treat Mậu/Kỷ (ten-stem 用) as body Thổ.
    expect(tinhSinhVuongNguHanhTheoThe('THO', DiaChi.DAN)).toBe(GiaiDoanSinhVuong.BENH);
    expect(tinhSinhVuongCanTaiChi(ThienCan.MAU, DiaChi.DAN)).toBe(GiaiDoanSinhVuong.TRUONG_SINH);
    expect(tinhSinhVuongNguHanhTheoThe('THO', DiaChi.THAN)).toBe(GiaiDoanSinhVuong.TRUONG_SINH);
    expect(tinhSinhVuongCanTaiChi(ThienCan.MAU, DiaChi.THAN)).toBe(GiaiDoanSinhVuong.BENH);
    expect(tinhSinhVuongNguHanhTheoThe('THO', DiaChi.HOI)).toBe(GiaiDoanSinhVuong.LAM_QUAN);
  });

  it('reject invalid Can/Chi rather than silently claim an auspicious phase', () => {
    expect(() => tinhSinhVuongCanTaiChi('BAD' as ThienCan, DiaChi.DAN)).toThrow(RangeError);
    expect(() => tinhSinhVuongCanTaiChi(ThienCan.GIAP, 'BAD' as DiaChi)).toThrow(RangeError);
    expect(() => tinhSinhVuongNguHanhTheoThe('BAD' as NguHanhCanBan, DiaChi.DAN)).toThrow(
      RangeError,
    );
  });
});

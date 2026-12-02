import { describe, expect, it } from 'vitest';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { doiChieuUngVienNguonPC29PC31TheoNgay } from './q10-pc29-pc31-source-candidates';

// Independent hand transcription of the eight source pairs at WYG_010-77a.
// 夘 must remain exact in 九月辛夘, while its branch means Mão for DAY comparison.
const expectedPC31: readonly [ThienCan, DiaChi, readonly string[]][] = [
  [ThienCan.GIAP, DiaChi.TUAT, ['二月甲戌']],
  [ThienCan.BINH, DiaChi.THAN, ['四月丙申']],
  [ThienCan.GIAP, DiaChi.TY, ['六月甲子', '十月甲子', '十二月甲子']],
  [ThienCan.MAU, DiaChi.THAN, ['七月戊申']],
  [ThienCan.CANH, DiaChi.THIN, ['八月庚辰']],
  [ThienCan.TAN, DiaChi.MAO, ['九月辛夘']],
];

const expectedQ4: readonly [string, DiaChi, ThienCan, DiaChi][] = [
  ['TUE_BAC_4_BINH_NGO', DiaChi.TI, ThienCan.BINH, DiaChi.NGO],
  ['TUE_BAC_4_MAU_NGO', DiaChi.TI, ThienCan.MAU, DiaChi.NGO],
  ['TUE_BAC_10_NHAM_TY', DiaChi.HOI, ThienCan.NHAM, DiaChi.TY],
  ['TUE_BAC_10_MAU_TY', DiaChi.HOI, ThienCan.MAU, DiaChi.TY],
  ['TRUC_TRAN_6_BINH_NGO', DiaChi.MUI, ThienCan.BINH, DiaChi.NGO],
  ['TRUC_TRAN_6_MAU_NGO', DiaChi.MUI, ThienCan.MAU, DiaChi.NGO],
  ['TRUC_TRAN_12_NHAM_TY', DiaChi.SUU, ThienCan.NHAM, DiaChi.TY],
  ['TRUC_TRAN_12_MAU_TY', DiaChi.SUU, ThienCan.MAU, DiaChi.TY],
];

// A known Giáp Tý civil-date anchor gives all 60 stems/branches without
// assuming any Gregorian month equals a lunar or a Jie-based month.
function dateFor(can: ThienCan, chi: DiaChi): string {
  for (let offset = 0; offset < 60; offset++) {
    const date = congNgayDanSu('1949-10-01', offset);
    const pair = tinhCanChiNgay(date);
    if (pair.can === can && pair.chi === chi) return date;
  }
  throw new Error('Missing sexagenary day candidate');
}

describe('D4 Q10 PC29–31 source candidates, never a final Yi/Ji annotation', () => {
  it('PC31 retains all eight exact month/day Hán strings across all 60 sexagenary days', () => {
    const matched = new Set<string>();
    for (let offset = 0; offset < 60; offset++) {
      const date = congNgayDanSu('1949-10-01', offset);
      const { can, chi } = tinhCanChiNgay(date);
      const expected = expectedPC31.find((x) => x[0] === can && x[1] === chi)?.[2] ?? [];
      const result = doiChieuUngVienNguonPC29PC31TheoNgay(date, DiaChi.DAN, chi, false);
      expect(result.pc31.cacCapChiTrungCanChiNgay).toEqual(expected);
      expect(result.pc31.cacCapChiTrungCanChiNgayTrongCaHaiBan).toEqual(
        expected.filter((han) => han !== '七月戊申'),
      );
      expect(result.pc31.saiKhacVietHan).toBe('VIET_7_CAP_THIEU_THANG_BAY_MAU_THAN_HAN_8_CAP');
      expected.forEach((han) => matched.add(han));
      expect(result.pc31.vanTuNguyenBan).toBe('九月辛夘');
      expect(result.pc31.thangAm).toBe('CHUA_CO_CHUNG_CU_THANG_AM_VA_THANG_NHUAN');
      expect(result.pc31.ducHopXaNguyen).toBe('CHUA_CO_ORACLE_DONG_HOI');
      expect(result.pc31.duocBoTatCaKy).toBe(false);
      expect(result.pc29.duocThayDoiPhanLoai).toBe(false);
      expect(result.pc30.duocXoaKy).toBe(false);
      expect(result.duocKetLuanNgay).toBe(false);
    }
    expect([...matched].sort()).toEqual(expectedPC31.flatMap((x) => x[2]).sort());
    expect(matched.size).toBe(8);
  });

  it('PC30 reads exactly eight Q4 Tuế Bạc/Trục Trận tuples, not a full Ji waiver', () => {
    for (const [suffix, monthBranch, can, chi] of expectedQ4) {
      const date = dateFor(can, chi);
      const yes = doiChieuUngVienNguonPC29PC31TheoNgay(date, monthBranch, chi, false);
      expect(yes.pc30).toEqual({
        trungBangQ4TaiGiuaNgay: [suffix],
        nguonBang: 'Q4:WYG_010-48b',
        haiNgayKhongTheoDucNguyenTaiGiuaNgay:
          suffix === 'TUE_BAC_4_BINH_NGO'
            ? ['四月丙午']
            : suffix === 'TRUC_TRAN_6_MAU_NGO'
              ? ['六月戊午']
              : [],
        nguonHaiNgayKhongTheoDucNguyen: 'Q10:WYG_010-48b',
        ketQuaHaiNgayKhongTheoDucNguyenCaNgay:
          suffix === 'TUE_BAC_4_BINH_NGO' || suffix === 'TRUC_TRAN_6_MAU_NGO'
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN',
        tinhTrangPhepDucNguyen: 'CHUA_CO_ORACLE_NEN_SAU_CAN_Q10',
        duocLoaiNenDucNguyen: false,
        doiChieuKyHan: '月厭',
        doiChieuKyViet: 'Nguyệt kiến',
        saiKhacId: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
        tinhTrangDanhXungKy: 'CHUA_PHAN_XU_SAI_KHAC_VIET_HAN_PC30',
        tinhTrang: 'CHUA_KHOA_PHEP_CAN_KY_NGUYET_YEM',
        giaoTietKhongDuKetLuanCaNgay: false,
        duocXoaKy: false,
      });
      const anotherMonth = DIA_CHI_THEO_THU_TU.find((x) => x !== monthBranch)!;
      const no = doiChieuUngVienNguonPC29PC31TheoNgay(date, anotherMonth, chi, false);
      expect(no.pc30.trungBangQ4TaiGiuaNgay).toEqual([]);
      expect(no.duocKetLuanNgay).toBe(false);
    }
  });

  it('PC30 does not turn a Jie transition into a whole-day source conclusion', () => {
    const date = dateFor(ThienCan.BINH, DiaChi.NGO);
    const result = doiChieuUngVienNguonPC29PC31TheoNgay(date, DiaChi.TI, DiaChi.NGO, true);
    expect(result.pc30.trungBangQ4TaiGiuaNgay).toEqual(['TUE_BAC_4_BINH_NGO']);
    expect(result.pc30.giaoTietKhongDuKetLuanCaNgay).toBe(true);
    expect(result.pc30.haiNgayKhongTheoDucNguyenTaiGiuaNgay).toEqual(['四月丙午']);
    expect(result.pc30.ketQuaHaiNgayKhongTheoDucNguyenCaNgay).toBe('CHUA_DU_CHUNG_CU');
    expect(result.pc30.duocLoaiNenDucNguyen).toBe(false);
    expect(result.pc30.duocXoaKy).toBe(false);
    expect(result.pc31.duocBoTatCaKy).toBe(false);
  });

  it('fails closed for a forged Chi day or invalid Gregorian date', () => {
    const date = dateFor(ThienCan.GIAP, DiaChi.TY);
    expect(() => doiChieuUngVienNguonPC29PC31TheoNgay(date, DiaChi.DAN, DiaChi.SUU, false)).toThrow(
      'Chi ngày không khớp',
    );
    expect(() =>
      doiChieuUngVienNguonPC29PC31TheoNgay('2026-02-30', DiaChi.DAN, DiaChi.TY, false),
    ).toThrow(RangeError);
  });

  it('year-wide: no candidate escapes source-only scope', () => {
    let withDayCandidate = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const chi = tinhCanChiNgay(date).chi;
      const result = doiChieuUngVienNguonPC29PC31TheoNgay(date, DiaChi.TI, chi, false);
      if (result.pc31.cacCapChiTrungCanChiNgay.length > 0) withDayCandidate++;
      expect(result.phamVi).toBe('UNG_VIEN_NGUON_Q10_PC29_31_CHUA_PHAN_QUYET');
      expect(result.duocKetLuanNgay).toBe(false);
      expect(result.pc31.duocBoTatCaKy).toBe(false);
      expect(result.pc30.duocXoaKy).toBe(false);
    }
    expect(withDayCandidate).toBeGreaterThan(0);
    expect(withDayCandidate).toBeLessThan(365);
  });
});

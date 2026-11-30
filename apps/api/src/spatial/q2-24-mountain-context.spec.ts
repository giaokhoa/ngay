import { describe, expect, it } from 'vitest';
import {
  SON_24_THEO_VONG_Q2,
  laSonQ2,
  nhomSonQ2,
  timHuongDoiQ2,
  taoBoiCanhSonHuongQ2,
} from './q2-24-mountain-context';

const SOURCE_PAIRS = [
  ['子', '午'],
  ['癸', '丁'],
  ['丑', '未'],
  ['艮', '坤'],
  ['寅', '申'],
  ['甲', '庚'],
  ['卯', '酉'],
  ['乙', '辛'],
  ['辰', '戌'],
  ['巽', '乾'],
  ['巳', '亥'],
  ['丙', '壬'],
] as const;

describe('Q2 24 phương vị: source-only sơn↔hướng identity, no calendar verdict', () => {
  it('pins 24 ordered source sectors and 12 exact antipodal pairs, Tý↔Ngọ, Nhâm↔Bính', () => {
    expect(SON_24_THEO_VONG_Q2).toHaveLength(24);
    expect(new Set(SON_24_THEO_VONG_Q2).size).toBe(24);
    expect(SON_24_THEO_VONG_Q2[0]).toBe('子');
    expect(SON_24_THEO_VONG_Q2[12]).toBe('午');
    for (const [son, huong] of SOURCE_PAIRS) {
      expect(timHuongDoiQ2(son)).toBe(huong);
      expect(timHuongDoiQ2(huong)).toBe(son);
      expect(timHuongDoiQ2(timHuongDoiQ2(son))).toBe(son);
      expect(
        SON_24_THEO_VONG_Q2.indexOf(huong) - SON_24_THEO_VONG_Q2.indexOf(son) + 24,
      ).toBeGreaterThan(0);
    }
  });

  it('Q2 4 duy + 8 heavenly stems + 12 earthly branches as spatial identities only', () => {
    const counts = { THIEN_CAN: 0, DIA_CHI: 0, QUAI_DUY: 0 };
    for (const son of SON_24_THEO_VONG_Q2) counts[nhomSonQ2(son)]++;
    expect(counts).toEqual({ THIEN_CAN: 8, DIA_CHI: 12, QUAI_DUY: 4 });
    expect(nhomSonQ2('乾')).toBe('QUAI_DUY');
    expect(nhomSonQ2('壬')).toBe('THIEN_CAN');
    expect(nhomSonQ2('子')).toBe('DIA_CHI');
    expect(laSonQ2('甲')).toBe(true);
    expect(laSonQ2('戊')).toBe(false);
    expect(laSonQ2('己')).toBe(false);
  });

  it('derives orientation pair from either mountain/heading, keeps site action direction distinct', () => {
    expect(taoBoiCanhSonHuongQ2({ sonToa: '子' })).toMatchObject({
      sonToa: '子',
      huongDoi: '午',
      phuongTacDong: null,
      trangThaiBoiCanh: 'DA_CO_CAP_SON_HUONG',
      nguonViet: { tap: 1, trangIn: 147, trangPdf: 148 },
      nguonHan: 'Q2_HAN_CHUA_DOI_CHIEU_CHUAN_HOA_TUNG_CAP',
      duocKetLuanNgay: false,
      duocPhepKetLuanPhuong: false,
    });
    expect(taoBoiCanhSonHuongQ2({ huongDoi: '丙', phuongTacDong: '巽' })).toMatchObject({
      sonToa: '壬',
      huongDoi: '丙',
      phuongTacDong: '巽',
      duocKetLuanNgay: false,
      doLaBan: 'CHUA_CO_ORACLE_DO_LA_BAN_Q2',
    });
    expect(taoBoiCanhSonHuongQ2({ sonToa: '艮', huongDoi: '坤' }).sonToa).toBe('艮');
  });

  it('rejects wrong, duplicate-looking, missing-axis glyphs and nonopposite input', () => {
    for (const [field, wrong] of [
      ['sonToa', '戊'],
      ['huongDoi', '己'],
      ['phuongTacDong', '亥日'],
      ['sonToa', '子山'],
      ['huongDoi', '申 '],
      ['phuongTacDong', 'THAI_TUE'],
      ['sonToa', '子;午'],
    ] as const) {
      expect(() => taoBoiCanhSonHuongQ2({ [field]: wrong })).toThrow(RangeError);
    }
    expect(() => taoBoiCanhSonHuongQ2({ sonToa: '子', huongDoi: '酉' })).toThrow(
      'Sơn và hướng phải là hai vị trí đối nhau',
    );
    expect(() => nhomSonQ2('戊')).toThrow(RangeError);
    expect(() => timHuongDoiQ2('Hợi')).toThrow(RangeError);
  });

  it('no orientation is UNKNOWN context, not a good-day or bad-day verdict', () => {
    const noContext = taoBoiCanhSonHuongQ2({});
    expect(noContext).toMatchObject({
      sonToa: null,
      huongDoi: null,
      phuongTacDong: null,
      trangThaiBoiCanh: 'THIEU_SON_HUONG',
      duocPhepKetLuanPhuong: false,
      duocKetLuanNgay: false,
    });
    expect(noContext).not.toHaveProperty('ngayTot');
    expect(noContext).not.toHaveProperty('ngayXau');
    expect(noContext).not.toHaveProperty('laBanDo');
    const actionOnly = taoBoiCanhSonHuongQ2({ phuongTacDong: '卯' });
    expect(actionOnly.phuongTacDong).toBe('卯');
    expect(actionOnly.sonToa).toBeNull();
    expect(actionOnly.duocPhepKetLuanPhuong).toBe(false);
  });

  it('24 source pairs are independent of dates, timezone, personal DOB or legacy Q11 rules', () => {
    for (const son of SON_24_THEO_VONG_Q2) {
      const q2 = taoBoiCanhSonHuongQ2({ sonToa: son });
      expect(q2.huongDoi).toBe(timHuongDoiQ2(son));
      expect(q2.duocKetLuanNgay).toBe(false);
      for (const unapproved of [
        'ngayDanSu',
        'ngaySinh',
        'muiGio',
        'xepLoai',
        'ngayTot',
        'maYeuTo',
      ]) {
        expect(q2).not.toHaveProperty(unapproved);
      }
    }
  });
});

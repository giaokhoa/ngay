import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { SON_24_THEO_VONG_Q2 } from './q2-24-mountain-context';
import { timCungQ2TheoSon } from './q2-24-mountain-palaces';
import { doiChieuThaiTueTuePhaQ3 } from './q3-annual-thai-tue-sue-pha';
import { doiChieuTangMonThaiAmDieuKhachQ3 } from './q3-annual-front-back-two-branches';
import { doiChieuQuanPhuSucQuanBachHoQ3 } from './q3-annual-guanfu-baihu';
import { doiChieuHoangPhanBaoViQ3 } from './q3-annual-huangfan-baowei-source';

const archived = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_003.txt'),
  'utf8',
);
const normalized = archived.replace(/<pb:[^>]*>/g, '').replace(/[\s¶]/g, '');
const SHA = '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';

/** Pinned 12-year independent chart from Việt PDF261 Hoàng Phan, PDF262 "CẨU VĨ",
 * Hán WYG_003-36b/37b and source alias discussion WYG_003-38a.
 */
const ALIAS_12 = [
  ['子', '辰', '戌', 'Q3_QUAN_PHU', 'Q3_DIEU_KHACH'],
  ['丑', '丑', '未', 'Q3_THAI_TUE', 'Q3_TUE_PHA'],
  ['寅', '戌', '辰', 'Q3_BACH_HO', 'Q3_TANG_MON'],
  ['卯', '未', '丑', 'Q3_QUAN_PHU', 'Q3_DIEU_KHACH'],
  ['辰', '辰', '戌', 'Q3_THAI_TUE', 'Q3_TUE_PHA'],
  ['巳', '丑', '未', 'Q3_BACH_HO', 'Q3_TANG_MON'],
  ['午', '戌', '辰', 'Q3_QUAN_PHU', 'Q3_DIEU_KHACH'],
  ['未', '未', '丑', 'Q3_THAI_TUE', 'Q3_TUE_PHA'],
  ['申', '辰', '戌', 'Q3_BACH_HO', 'Q3_TANG_MON'],
  ['酉', '丑', '未', 'Q3_QUAN_PHU', 'Q3_DIEU_KHACH'],
  ['戌', '戌', '辰', 'Q3_THAI_TUE', 'Q3_TUE_PHA'],
  ['亥', '未', '丑', 'Q3_BACH_HO', 'Q3_TANG_MON'],
] as const;

describe('D7 Q3 Huang Fan and Bao Wei: original-source aliases, not two more independent Ji', () => {
  it('pins original Hán pages/glyph escapes and refuses to pretend Vietnamese "Cẩu Vĩ" is Hán 豹尾', () => {
    expect(createHash('sha256').update(archived).digest('hex')).toBe(SHA);
    for (const page of ['36b', '37b', '38a']) {
      expect(archived).toContain('<pb:KR3g0051_WYG_003-' + page + '>');
    }
    expect(normalized).toContain(
      '廣聖厯曰黄&KR1814;者寅午戌歲在戌申子辰歲在辰亥夘未歲在未巳酉丑歲在丑',
    );
    expect(normalized).toContain('乾坤寶典曰豹尾者亦旌旗之象常居黄&KR1814;對衝');
    expect(normalized).toContain('然則黄&KR1814;豹尾二神固虛設也');
    // Hán source OCR text actually has 己 (heavenly stem), not 巳 (year branch).
    expect(normalized).toContain('寅申己亥年黄&KR1814;即是白虎');
    expect(normalized).toContain('辰戌丑未年黄&KR1814;即是太歲豹尾即是歲破');
    const row = doiChieuHoangPhanBaoViQ3('寅');
    expect(row.nguonHan.tenHan).toBe('黄&KR1814;/豹尾');
    expect(row.nguonViet.tenVietTrongBan).toBe('HOÀNG PHAN / CẨU VĨ');
    expect(row.saiKhacChungBan).toEqual([
      'HAN_BAO_WEI_豹尾_VIET_CAU_VI_CHUA_HIEU_DINH',
      'HAN_WYG_003_38A_GHI_寅申己亥_KHONG_DOI_THANH_寅申巳亥',
    ]);
  });

  it('matches all 12 original trine years and preserves source spelling and group-specific aliases', () => {
    for (const [year, huang, bao, aliasHuang, aliasBao] of ALIAS_12) {
      const row = doiChieuHoangPhanBaoViQ3(year, huang);
      expect(row).toMatchObject({
        phamVi: 'Q3_NIEN_THAN_HOANG_PHAN_BAO_VI_DONG_VI_KHONG_DEM_LAP',
        chiNamHan: year,
        sonHoangPhanHan: huang,
        sonBaoWeiHan: bao,
        sonTacDongHan: huang,
        quanHeNguon: 'TRUNG_O_HOANG_PHAN',
        hoangPhanTrungNguonQ3: aliasHuang,
        baoWeiTrungNguonQ3: aliasBao,
        khongDuocDemHaiLan: true,
        duocPhepKetLuanPhuongTotXau: false,
        duocKetLuanNgay: false,
      });
      expect(row.nguonHan.sourceSha256).toBe(SHA);
      expect(row.nguonHan.trang).toEqual(['WYG_003-36b', 'WYG_003-37b', 'WYG_003-38a']);
      expect(row.nguonViet).toEqual({
        tap: 1,
        trangIn: [254, 255, 256],
        trangPdf: [261, 262, 263],
        tenVietTrongBan: 'HOÀNG PHAN / CẨU VĨ',
      });
      expect(row.cungHoangPhanHan).toBe(timCungQ2TheoSon(huang).cungHan);
      expect(row.cungBaoWeiHan).toBe(timCungQ2TheoSon(bao).cungHan);
    }
  });

  it('demonstrates source aliases against Q3 already-attested sources (not extra independent prohibitions)', () => {
    for (const [year, huang, bao, aliasHuang, aliasBao] of ALIAS_12) {
      const e = doiChieuThaiTueTuePhaQ3(year);
      const two = doiChieuTangMonThaiAmDieuKhachQ3(year);
      const four = doiChieuQuanPhuSucQuanBachHoQ3(year);
      const expectedHuang =
        aliasHuang === 'Q3_QUAN_PHU'
          ? four.sonQuanPhuHan
          : aliasHuang === 'Q3_BACH_HO'
            ? four.sonBachHoHan
            : e.sonThaiTueHan;
      const expectedBao =
        aliasBao === 'Q3_DIEU_KHACH'
          ? two.dieuKhachHan
          : aliasBao === 'Q3_TANG_MON'
            ? two.tangMonHan
            : e.sonTuePhaHan;
      expect(huang).toBe(expectedHuang);
      expect(bao).toBe(expectedBao);
      const row = doiChieuHoangPhanBaoViQ3(year, bao);
      expect(row.quanHeNguon).toBe('TRUNG_O_BAO_WEI');
      expect(row.khongDuocDemHaiLan).toBe(true);
    }
  });

  it('checks 12×24 target sectors while never promoting source matches or nonmatches into a date verdict', () => {
    for (const [year, huang, bao] of ALIAS_12) {
      for (const mountain of SON_24_THEO_VONG_Q2) {
        const row = doiChieuHoangPhanBaoViQ3(year, mountain);
        expect(row.quanHeNguon).toBe(
          mountain === huang
            ? 'TRUNG_O_HOANG_PHAN'
            : mountain === bao
              ? 'TRUNG_O_BAO_WEI'
              : 'KHONG_TRUNG_HAI_O_Q3_DA_DOI_CHIEU',
        );
        expect(row.duocKetLuanNgay).toBe(false);
        expect(row.duocPhepKetLuanPhuongTotXau).toBe(false);
        expect(row.khongDuocDemHaiLan).toBe(true);
        expect(row).not.toHaveProperty('ngayTot');
        expect(row).not.toHaveProperty('ngayXau');
        expect(row).not.toHaveProperty('nguonPhanQuyet');
        expect(row).not.toHaveProperty('xepHang');
      }
    }
  });

  it('missing direction preserves UNKNOWN; no birth date, Gregorian year, GPS or compass degree is inferred', () => {
    const row = doiChieuHoangPhanBaoViQ3('子');
    expect(row.sonHoangPhanHan).toBe('辰');
    expect(row.sonBaoWeiHan).toBe('戌');
    expect(row.sonTacDongHan).toBeNull();
    expect(row.quanHeNguon).toBe('CHUA_CO_SON_TAC_DONG');
    for (const key of ['ngayDanSu', 'namDanSu', 'ngaySinh', 'lat', 'longitude', 'doLaBan']) {
      expect(row).not.toHaveProperty(key);
    }
  });

  it('rejects fabricated annual branches and directions; preserves original difference 己 vs 巳', () => {
    for (const bad of [
      '',
      '甲',
      '己',
      '戊',
      '癸',
      '卯年',
      '2026',
      'Q4_QUAN_PHU',
      'Thìn',
      '豹尾年',
    ]) {
      expect(() => doiChieuHoangPhanBaoViQ3(bad)).toThrow(RangeError);
    }
    for (const bad of ['100°', 'GPS', 'Mùi', '己', '戊', '北', '東', 'Tý']) {
      expect(() => doiChieuHoangPhanBaoViQ3('巳', bad)).toThrow(RangeError);
    }
    expect(doiChieuHoangPhanBaoViQ3('巳').sonHoangPhanHan).toBe('丑');
    expect(doiChieuHoangPhanBaoViQ3('巳').saiKhacChungBan[1]).toContain('寅申己亥');
  });
});

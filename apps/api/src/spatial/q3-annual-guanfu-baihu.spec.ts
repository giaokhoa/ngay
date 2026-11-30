import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { SON_24_THEO_VONG_Q2 } from './q2-24-mountain-context';
import { timCungQ2TheoSon } from './q2-24-mountain-palaces';
import { doiChieuThaiTueTuePhaQ3 } from './q3-annual-thai-tue-sue-pha';
import { doiChieuTangMonThaiAmDieuKhachQ3 } from './q3-annual-front-back-two-branches';
import { doiChieuQuanPhuSucQuanBachHoQ3 } from './q3-annual-guanfu-baihu';

const q3 = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_003.txt'),
  'utf8',
);
const source = q3.replace(/<pb:[^>]*>/g, '').replace(/[\s¶]/g, '');
const SHA = '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';

/** Independent 12-year picture table from Việt T1 PDF257/259 and Hán WYG_003-33b/35b.
 * First is year, second +4 Q3 Guan Fu/Su Guan, third -4 Bai Hu.
 */
const ANNUAL_FOUR_BRANCHES = [
  ['子', '辰', '申'],
  ['丑', '巳', '酉'],
  ['寅', '午', '戌'],
  ['卯', '未', '亥'],
  ['辰', '申', '子'],
  ['巳', '酉', '丑'],
  ['午', '戌', '寅'],
  ['未', '亥', '卯'],
  ['申', '子', '辰'],
  ['酉', '丑', '巳'],
  ['戌', '寅', '午'],
  ['亥', '卯', '未'],
] as const;

describe('D7 Q3: Guan Fu / Su Guan and Bai Hu annual SPATIAL witnesses, not Q4 day factors', () => {
  it('pins exact source hash and independently readable Han page clauses for positions and differing activity scope', () => {
    expect(createHash('sha256').update(q3).digest('hex')).toBe(SHA);
    for (const page of ['33b', '34a', '35b']) {
      expect(q3).toContain('<pb:KR3g0051_WYG_003-' + page + '>');
    }
    expect(source).toContain('厯例曰官符者歲之凶神也主官府詞訟之事');
    expect(source).toContain('所理之方不可興土工犯之者當有獄訟之事常居歲前四辰');
    expect(source).toContain('廣聖厯曰畜官者歲中牧養之神也主養育羣畜之事');
    expect(source).toContain('居三合前辰與官符同位');
    expect(source).toContain('人元祕樞經曰白虎者歲中凶神也常居歲後四辰');
    expect(source).toContain('按官符白虎歲三合也太歲之引從也');
    expect(source).toContain('隂陽家最重山向並論三方地官符三方弔照太歲');
  });

  it('maps all 12 year branches to Guan Fu/Su Guan +4, Bai Hu -4 with witnessed Hán–Việt provenance', () => {
    for (const [year, quanPhu, bachHo] of ANNUAL_FOUR_BRANCHES) {
      const row = doiChieuQuanPhuSucQuanBachHoQ3(year, quanPhu);
      expect(row).toMatchObject({
        phamVi: 'Q3_NIEN_THAN_TRUOC_SAU_4_CHI_KHONG_PHAI_NGAY',
        chiNamHan: year,
        sonQuanPhuHan: quanPhu,
        sonSucQuanHan: quanPhu,
        sonBachHoHan: bachHo,
        sonTacDongHan: quanPhu,
        quanHeNguon: 'TRUNG_O_QUAN_PHU_SUC_QUAN',
        phanBietCungO: 'Q3_QUAN_PHU_HANH_CHINH_SUC_QUAN_GIA_SUC_CUNG_O_KHAC_VIEC',
        khongTrungMaYeuToNgay: 'KHONG_NHAP_Q4_QUAN_PHU_HOAC_BACH_HO_NGAY',
        duocKetLuanNgay: false,
        duocPhepKetLuanPhuongTotXau: false,
      });
      expect(row.nguonHan).toEqual({
        file: 'KR3g0051_003.txt',
        sourceSha256: SHA,
        trang: ['WYG_003-33b', 'WYG_003-34a', 'WYG_003-35b'],
      });
      expect(row.nguonViet).toEqual({
        tap: 1,
        trangIn: [250, 251, 252, 253],
        trangPdf: [257, 258, 259, 260],
      });
      expect(row.cungQuanPhuSucQuanHan).toBe(timCungQ2TheoSon(quanPhu).cungHan);
      expect(row.cungBachHoHan).toBe(timCungQ2TheoSon(bachHo).cungHan);
      expect(doiChieuQuanPhuSucQuanBachHoQ3(year, bachHo).quanHeNguon).toBe('TRUNG_O_BACH_HO');
      expect(quanPhu).not.toBe(bachHo);
    }
  });

  it('checks all 12×24 exact Q2 mountain sectors; a nonmatch does not prove a lucky day', () => {
    for (const [year, quanPhu, bachHo] of ANNUAL_FOUR_BRANCHES) {
      for (const mountain of SON_24_THEO_VONG_Q2) {
        const row = doiChieuQuanPhuSucQuanBachHoQ3(year, mountain);
        expect(row.quanHeNguon).toBe(
          mountain === quanPhu
            ? 'TRUNG_O_QUAN_PHU_SUC_QUAN'
            : mountain === bachHo
              ? 'TRUNG_O_BACH_HO'
              : 'KHONG_TRUNG_HAI_O_NGUON_Q3_DA_DOI_CHIEU',
        );
        expect(row.duocKetLuanNgay).toBe(false);
        expect(row.duocPhepKetLuanPhuongTotXau).toBe(false);
        expect(row).not.toHaveProperty('ngayTot');
        expect(row).not.toHaveProperty('ngayXau');
        expect(row).not.toHaveProperty('viTriAnToan');
        expect(row).not.toHaveProperty('diemXepHang');
        expect(row).not.toHaveProperty('gocLaBan');
      }
    }
  });

  it('preserves all THREE source layers at one year without converting Q3 annual positions to day Yi/Ji', () => {
    const year = '寅';
    const early = doiChieuThaiTueTuePhaQ3(year);
    const two = doiChieuTangMonThaiAmDieuKhachQ3(year);
    const four = doiChieuQuanPhuSucQuanBachHoQ3(year);
    expect([early.sonThaiTueHan, early.sonTuePhaHan]).toEqual(['寅', '申']);
    expect([two.tangMonHan, two.thaiAmHan]).toEqual(['辰', '子']);
    expect([four.sonQuanPhuHan, four.sonBachHoHan]).toEqual(['午', '戌']);
    expect(four.sonQuanPhuHan).not.toBe(two.tangMonHan);
    expect(four.sonBachHoHan).not.toBe(early.sonTuePhaHan);
    for (const result of [early, two, four]) {
      expect(result.duocKetLuanNgay).toBe(false);
      expect(result).not.toHaveProperty('ngayDanSu');
      expect(result).not.toHaveProperty('maYeuToNgay');
    }
  });

  it('missing sector is UNKNOWN and not a universal auspiciousness approval', () => {
    const row = doiChieuQuanPhuSucQuanBachHoQ3('子');
    expect(row.sonQuanPhuHan).toBe('辰');
    expect(row.sonSucQuanHan).toBe('辰');
    expect(row.sonBachHoHan).toBe('申');
    expect(row.sonTacDongHan).toBeNull();
    expect(row.quanHeNguon).toBe('CHUA_CO_SON_TAC_DONG');
    expect(row).not.toHaveProperty('namDanSu');
    expect(row).not.toHaveProperty('gio');
    expect(row).not.toHaveProperty('ngaySinh');
    expect(row).not.toHaveProperty('toaDo');
    expect(row.duocPhepKetLuanPhuongTotXau).toBe(false);
  });

  it('rejects forged calendar years, Q4 factor names, unknown directional glyphs and GPS/compass text', () => {
    for (const year of [
      '',
      '甲',
      '癸',
      '戊',
      '己',
      '震',
      '卯年',
      '2026',
      'Quan Phù',
      'Q4_QUAN_PHU',
    ]) {
      expect(() => doiChieuQuanPhuSucQuanBachHoQ3(year)).toThrow(RangeError);
    }
    for (const target of ['甲子', '東', 'N', 'Mão', 'Cấn', '270°', '120.5', '戊', '己']) {
      expect(() => doiChieuQuanPhuSucQuanBachHoQ3('子', target)).toThrow(RangeError);
    }
  });
});

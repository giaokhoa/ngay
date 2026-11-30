import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { SON_24_THEO_VONG_Q2, timHuongDoiQ2, taoBoiCanhSonHuongQ2 } from './q2-24-mountain-context';
import {
  CHUNG_CU_Q2_HAN,
  TAM_SON_TAM_CUNG_Q2,
  doiChieuCungSonHuongQ2,
  timCungQ2TheoSon,
} from './q2-24-mountain-palaces';

const file = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_002.txt'));
const original = file
  .toString('utf8')
  .replace(/<pb:[^>]+>/g, '')
  .replace(/[¶\s]/g, '');
const EIGHT_HAN =
  '戌乾亥屬乾壬子癸屬坎丑艮寅屬艮甲卯乙屬震辰巽巳屬巽丙午丁屬離未坤申屬坤庚酉辛屬兌';

describe('Q2 八宮／24 sơn: dual-source pinned WYG original, Vietnamese pp147–148', () => {
  it('pins full original WYG Q2 source by SHA256, both exact 2b/3a page breaks and eight palace clause', () => {
    expect(createHash('sha256').update(file).digest('hex')).toBe(
      '033682d16e14732d358ec6d0cd6b95475231ed0bb220ca1b6effa82e4de2ad8d',
    );
    expect(CHUNG_CU_Q2_HAN).toMatchObject({
      book: 'KR3g0051',
      sourceFile: 'KR3g0051_002.txt',
      sourceRevision: '8b5522eb0299afbd575f1cb556e972c71c40c42a',
      trangHan: ['WYG_002-2b', 'WYG_002-3a'],
      trangViet: { tap: 1, trangIn: [147, 148], trangPdf: [148, 149] },
    });
    expect(file.toString()).toContain('<pb:KR3g0051_WYG_002-2b>');
    expect(file.toString()).toContain('<pb:KR3g0051_WYG_002-3a>');
    expect(original).toContain('卦四天干八地支十二共為二十四方位');
    expect(original).toContain('如子山則必午向午山則必子向壬山則必丙向丙山則必壬向');
    expect(original).toContain(EIGHT_HAN);
  });

  it('each original Hán palace group has exactly 3 characters and all 24 mountains exactly once', () => {
    expect(TAM_SON_TAM_CUNG_Q2).toHaveLength(8);
    for (const palace of TAM_SON_TAM_CUNG_Q2) {
      expect(palace.son).toHaveLength(3);
      expect(original).toContain(palace.son.join('') + '屬' + palace.cung);
      for (const mountain of palace.son) {
        expect(timCungQ2TheoSon(mountain).cungHan).toBe(palace.cung);
      }
    }
    const all = TAM_SON_TAM_CUNG_Q2.flatMap((row) => [...row.son]);
    expect(all).toHaveLength(24);
    expect(new Set(all).size).toBe(24);
    expect(new Set(all)).toEqual(new Set(SON_24_THEO_VONG_Q2));
  });

  it('matches 8 palace labels independently from Viet Q2 pp147–148 and Hán WYG_002-3a', () => {
    expect(TAM_SON_TAM_CUNG_Q2.map((g) => [g.cung, g.son.join('')])).toEqual([
      ['乾', '戌乾亥'],
      ['坎', '壬子癸'],
      ['艮', '丑艮寅'],
      ['震', '甲卯乙'],
      ['巽', '辰巽巳'],
      ['離', '丙午丁'],
      ['坤', '未坤申'],
      ['兌', '庚酉辛'],
    ]);
    for (const son of SON_24_THEO_VONG_Q2) {
      const a = doiChieuCungSonHuongQ2(son);
      const b = doiChieuCungSonHuongQ2(timHuongDoiQ2(son));
      expect(a.sonToa).toBe(son);
      expect(a.huongDoi).toBe(b.sonToa);
      expect(b.huongDoi).toBe(son);
      expect(a.cungSon).toBe(b.cungHuong);
      expect(a.cungHuong).toBe(b.cungSon);
      expect(a.duocPhepKetLuanHuongTotXau).toBe(false);
      expect(a.duocKetLuanNgay).toBe(false);
    }
  });

  it('keeps source variant 戊巳 in Hán distinct from Viet Mậu Kỷ and never puts either in 24 mountains', () => {
    expect(original).toContain('天干不用戊巳者戊巳為中央土無定位也');
    expect(original).not.toContain('天干不用戊己者戊己為中央土無定位也');
    expect(CHUNG_CU_Q2_HAN.chuDoiChieu).toBe('HAN_WYG_GHI_戊巳_VIET_GHI_MAU_KY_CHUA_HIEU_DINH');
    expect(SON_24_THEO_VONG_Q2).not.toContain('戊');
    expect(SON_24_THEO_VONG_Q2).not.toContain('己');
    expect(SON_24_THEO_VONG_Q2).toContain('巳');
    expect(() => timCungQ2TheoSon('戊')).toThrow(RangeError);
    expect(() => timCungQ2TheoSon('己')).toThrow(RangeError);
  });

  it('never upgrades verified geographic SOURCE identity into favorable direction or a calendar verdict', () => {
    const complete = taoBoiCanhSonHuongQ2({
      sonToa: '戌',
      huongDoi: '辰',
      phuongTacDong: '酉',
    });
    expect(complete.nguonHan).toBe('Q2_HAN_WYG_002_2B_3A_DA_CHUNG_THUC_NGUON');
    expect(complete.trangThaiBoiCanh).toBe('DA_CO_CAP_SON_HUONG');
    expect(complete.duocKetLuanNgay).toBe(false);
    expect(complete.duocPhepKetLuanPhuong).toBe(false);
    const palace = doiChieuCungSonHuongQ2('戌');
    expect(palace).toMatchObject({
      sonToa: '戌',
      huongDoi: '辰',
      cungSon: '乾',
      cungHuong: '巽',
      ketQuaHinhHoc: 'DOI_12_O_TRONG_VONG_24_SON',
      phanLoaiNguon: 'SPATIAL_IDENTITY_ONLY_NOT_DATE_JI',
      duocPhepKetLuanHuongTotXau: false,
      duocKetLuanNgay: false,
    });
    for (const prohibited of ['namCanChi', 'phuongTot', 'ngayTot', 'laBanDo', 'ngaySinh']) {
      expect(palace).not.toHaveProperty(prohibited);
    }
  });

  it('rejects forged palace directions and unknown compass symbols rather than reusing Q4 daily spirits', () => {
    for (const wrong of ['坎日', '太歲', '戊', '己', '震卦', '乾向', 'NAM', '']) {
      expect(() => timCungQ2TheoSon(wrong)).toThrow(RangeError);
      expect(() => doiChieuCungSonHuongQ2(wrong)).toThrow(RangeError);
    }
    const empty = taoBoiCanhSonHuongQ2({});
    expect(empty.trangThaiBoiCanh).toBe('THIEU_SON_HUONG');
    expect(empty.duocKetLuanNgay).toBe(false);
  });
});

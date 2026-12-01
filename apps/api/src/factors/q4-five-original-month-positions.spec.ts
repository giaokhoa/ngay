import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { MaYeuTo } from './domain/factor-code';
import { TinhYeuToNgayService } from './factors.service';
import { DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4 } from './q4-shared-position-definitions';
import {
  CHUNG_BAN_5_THANG_Q4,
  kiemTraNamChungBanThangQ4,
} from './q4-five-original-month-positions';

const original = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_004.txt'),
);
const han = original.toString('utf8');
function hanFolio(leaf: string): string {
  const after = han.split('<pb:KR3g0051_' + leaf + '>¶')[1];
  if (!after) throw new Error('Thiếu chứng bản Hán ' + leaf);
  return after.split('<pb:KR3g0051_')[0]!;
}

const months = [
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
] as const;

/** Independent 12 original Hán source vectors: month 寅..丑. */
const monthYem = [
  DiaChi.TUAT,
  DiaChi.DAU,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.NGO,
  DiaChi.TI,
  DiaChi.THIN,
  DiaChi.MAO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.TY,
  DiaChi.HOI,
] as const;
const monthDoi = [
  DiaChi.THIN,
  DiaChi.MAO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.TY,
  DiaChi.HOI,
  DiaChi.TUAT,
  DiaChi.DAU,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.NGO,
  DiaChi.TI,
] as const;

describe('D2.2 Q4 5 monthly factor identities, one shared month position but different Yi/Ji semantics', () => {
  it('every original source sentence exists on the pinned Hán folio and Vietnamese printed page is retained', () => {
    expect(createHash('sha256').update(original).digest('hex')).toBe(
      'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae',
    );
    expect(CHUNG_BAN_5_THANG_Q4).toHaveLength(5);
    expect(kiemTraNamChungBanThangQ4()).toEqual([]);
    for (const clause of CHUNG_BAN_5_THANG_Q4) {
      expect(hanFolio(clause.folio)).toContain(clause.trichHan);
      expect(clause.duocPhepKetLuanNgay).toBe(false);
    }
    expect(hanFolio('WYG_004-2a')).toContain('月厭(地火/)');
    expect(hanFolio('WYG_004-2a')).toContain('厭對(六儀/)　(招搖/)');
    expect(hanFolio('WYG_004-49a')).toContain('按厭建堪輿家言也地火叢辰家言也然地火即是月');
    expect(hanFolio('WYG_004-49a')).toContain('厭故載於此');
  });

  it('WYG_004-51a/51b explicitly keeps 厭對 marriage-taboo and 六儀 permissible activities as distinct semantics', () => {
    const debate = hanFolio('WYG_004-51a');
    expect(debate).toContain('按厭對正月起辰逆行十二辰六儀亦正月起辰逆行');
    expect(debate).toContain('厭對則曰忌嫁娶於六儀則曰宜結親納禮適相反也');
    expect(hanFolio('WYG_004-51b')).toContain('忌嫁娶六儀宜視事臨官');
    const a = CHUNG_BAN_5_THANG_Q4.find((x) => x.ma === MaYeuTo.YEM_DOI)!;
    const b = CHUNG_BAN_5_THANG_Q4.find((x) => x.ma === MaYeuTo.LUC_NGHI)!;
    expect(a.nhomViTri).toBe(b.nhomViTri);
    expect(a.ma).not.toBe(b.ma);
    expect(a.tenHan).not.toBe(b.tenHan);
    expect(a.duocPhepKetLuanNgay).toBe(false);
    expect(b.duocPhepKetLuanNgay).toBe(false);
  });

  it('source original month vectors are separately pinned for 12 months x 60 CanChi x 5 factor identities', () => {
    const service = new TinhYeuToNgayService();
    const allowed = new Set(CHUNG_BAN_5_THANG_Q4.map((x) => x.ma));
    let matched = 0,
      unmatched = 0;
    for (let m = 0; m < 12; m++) {
      const month = months[m]!;
      for (let i = 0; i < 60; i++) {
        const day = DIA_CHI_THEO_THU_TU[i % 12]!;
        const actual = new Set(
          service
            .tinh({
              chiThang: month,
              chiNgay: day,
              canNgay: ThienCan.GIAP,
              dangThoVuong: false,
            })
            .map((x) => x.ma)
            .filter((x) => allowed.has(x)),
        );
        for (const item of CHUNG_BAN_5_THANG_Q4) {
          const target = item.nhomViTri === 'NGUYET_YEM_DIA_HOA' ? monthYem[m]! : monthDoi[m]!;
          const expected = day === target;
          expect(actual.has(item.ma)).toBe(expected);
          if (expected) matched++;
          else unmatched++;
        }
        const yem = monthYem[m]!;
        const doi = monthDoi[m]!;
        expect(DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(yem) + 6) % 12]).toBe(doi);
      }
    }
    expect(matched).toBe(300);
    expect(unmatched).toBe(3300);
  }, 30000);

  it('rejects fake month position, a swapped identity, duplicated source, changed printed page or promoted date oracle', () => {
    const all = DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4;
    const pick = (ma: MaYeuTo) => all.find((x) => x.ma === ma)!;
    const replace = (ma: MaYeuTo, patch: Partial<(typeof all)[number]>) =>
      all.map((row) => (row.ma === ma ? { ...row, ...patch } : row));
    const yem = pick(MaYeuTo.NGUYET_YEM);
    const luc = pick(MaYeuTo.LUC_NGHI);
    const invalid = [
      replace(MaYeuTo.NGUYET_YEM, {
        chiNgayTheoChiThang: { ...yem.chiNgayTheoChiThang, [DiaChi.DAN]: [DiaChi.THIN] },
      }),
      replace(MaYeuTo.LUC_NGHI, {
        chiNgayTheoChiThang: { ...luc.chiNgayTheoChiThang, [DiaChi.DAN]: [DiaChi.TUAT] },
      }),
      replace(MaYeuTo.LUC_NGHI, {
        nguon: [{ ...luc.nguon[0]!, trang: 354 }, luc.nguon[1]!],
      }),
      replace(MaYeuTo.LUC_NGHI, {
        nguon: [luc.nguon[0]!, { ...luc.nguon[1]!, tenGoc: '厭對' }],
      }),
      replace(MaYeuTo.LUC_NGHI, {
        nguon: [luc.nguon[0]!, { ...luc.nguon[1]!, daXacMinh: false }],
      }),
      all.filter((r) => r.ma !== MaYeuTo.YEM_DOI),
      [...all, luc],
    ];
    for (const bad of invalid) {
      expect(kiemTraNamChungBanThangQ4(bad).length).toBeGreaterThan(0);
    }
  });

  it('same-position same-calendar vectors NEVER collapse distinct source Yi/Ji labels or produce day verdict', () => {
    expect(CHUNG_BAN_5_THANG_Q4).toHaveLength(5);
    expect(new Set(CHUNG_BAN_5_THANG_Q4.map((x) => x.ma)).size).toBe(5);
    expect(CHUNG_BAN_5_THANG_Q4.every((x) => x.duocPhepKetLuanNgay === false)).toBe(true);
    expect(CHUNG_BAN_5_THANG_Q4).not.toHaveProperty('ngayTot');
    expect(CHUNG_BAN_5_THANG_Q4).not.toHaveProperty('ngayXau');
  });
});

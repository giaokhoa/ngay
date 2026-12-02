import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { congNgayDanSu } from './civil-date';
import { tinhNgayDanSuTaiMuiGio } from './civil-date-timezone';
import { ThienCan } from './domain/heavenly-stem';
import { TietKhi } from './domain/solar-term';
import { phuDinhPhucXaNgoaiKhoangNguonQ12 } from '../evaluation/q11-q12-fu-she-negative';
import { doiChieuHaiXaNguonQ12, kiemTraHaiXaNguonQ12 } from './q12-two-she-source-proof';
import { tinhCanChiNgay } from './sexagenary-day';
import { TinhTietKhiService } from './solar-term.service';

const lich = new TinhTietKhiService();
const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'] as const;
const sourceNote =
  'Có chú thích của Thiên Chủ nói rằng: Ngày Mậu trước sau ngày Lập Xuân năm ngày là Xuân Xã, ngày Mậu sau ngày Lập Thu năm ngày gọi là Thu Xã. Cần khảo cứu thêm ND.';

function mauInWindow(start: string, min: number, max: number): string[] {
  const result: string[] = [];
  for (let offset = min; offset <= max; offset++) {
    const date = congNgayDanSu(start, offset);
    if (tinhCanChiNgay(date).can === ThienCan.MAU) result.push(date);
  }
  return result;
}

describe('Q12 note: literal five-civil-days vs fifth-Mậu are DIFFERENT uncertified candidates', () => {
  it('pins original Hán 二分 before/after, but does not fabricate Vietnamese editorial note into Hán', () => {
    const han = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_012.txt'));
    expect(createHash('sha256').update(han).digest('hex')).toBe(
      '0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb',
    );
    const normal = han.toString('utf8').replace(/[¶\s\u3000]/g, '');
    const nearShe = normal.slice(normal.indexOf('WYG_012-10b'), normal.indexOf('WYG_012-11a'));
    expect(nearShe).toContain('二社歴例曰二分前後近戊為社');
    expect(nearShe).not.toContain('立春後五戊');
    expect(sourceNote).toContain('trước sau ngày Lập Xuân năm ngày');
    expect(sourceNote).toContain('sau ngày Lập Thu năm ngày');
    expect(sourceNote).toContain('Cần khảo cứu thêm ND');
  });

  it('the literal civil-day-window interpretation is inspectable without selecting She; 2026 Hán tie retained', () => {
    const p = doiChieuHaiXaNguonQ12(2026, zones[0], lich);
    expect(p.tinhTrangChuThich).toBe('CHU_THICH_VIET_HAI_LAP_KHAC_HAN_HAI_PHAN_KHONG_DU_KET_LUAN');
    expect(p.duocKetLuanNgay).toBe(false);
    expect(p.haiXa[0].cacNgayMauGanNhat).toEqual(['2026-03-15', '2026-03-25']);
    expect(p.haiXa[0].trangThai).toBe('HAI_NGAY_MAU_CACH_BANG_NHAU');
    for (const [i, term, start, end] of [
      [0, TietKhi.LAP_XUAN, -5, 5],
      [1, TietKhi.LAP_THU, 0, 5],
    ] as const) {
      const row = p.haiXa[i]!;
      const note = row.chuThichVietChuaPhanXu;
      const lap = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(2026, term), zones[0]);
      expect(note).toMatchObject({
        nguonChuThichViet: 'VIET:T1:Q12:IN870:PDF877:CHU_THICH_THIEN_CHU',
        ngayLap: lap,
        tietKhiLap: term,
        cacNgayMauNeuDocNamNgayDanSu: mauInWindow(lap, start, end),
        ngayMauThuNamNeuDemLan: row.ngayXaHienTaiSauLap,
        tinhTrang: 'CHU_THICH_VIET_NAM_NGAY_CHUA_RO_CACH_DEM_KHONG_NHAP_LICH',
        duocChonNgayXa: false,
      });
      expect(row).not.toHaveProperty('ngayXaDuocChon');
      expect(note).not.toHaveProperty('ngayXaDuocChon');
    }
    expect(kiemTraHaiXaNguonQ12(p, { nam: 2026, muiGio: zones[0] }, lich)).toBe(true);
  });

  it('201 years × 3 timezones: all ambiguous literal and fifth-Mậu candidates stay source UNKNOWN for Q11 §33', () => {
    let sawSpring = false;
    let sawAutumnEmptyWindow = false;
    let sawDifferentInterpretations = false;
    let checked = 0;
    for (let year = 1900; year <= 2100; year++) {
      for (const zone of zones) {
        const proof = doiChieuHaiXaNguonQ12(year, zone, lich);
        expect(proof.haiXa).toHaveLength(2);
        for (const [i, term, min] of [
          [0, TietKhi.LAP_XUAN, -5],
          [1, TietKhi.LAP_THU, 0],
        ] as const) {
          const she = proof.haiXa[i]!;
          const note = she.chuThichVietChuaPhanXu;
          const lap = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, term), zone);
          const expected = mauInWindow(lap, min, 5);
          expect(note.ngayLap).toBe(lap);
          expect(note.cacNgayMauNeuDocNamNgayDanSu).toEqual(expected);
          expect(note.ngayMauThuNamNeuDemLan).toBe(she.ngayXaHienTaiSauLap);
          expect(note.duocChonNgayXa).toBe(false);
          expect(proof.duocKetLuanNgay).toBe(false);
          expect(
            she.cacNgayMauGanNhat.every((day) => tinhCanChiNgay(day).can === ThienCan.MAU),
          ).toBe(true);
          if (i === 0 && expected.length) sawSpring = true;
          if (i === 1 && !expected.length) sawAutumnEmptyWindow = true;
          if (expected.length === 0 || !expected.includes(note.ngayMauThuNamNeuDemLan))
            sawDifferentInterpretations = true;
          // Test the REAL guard, not only a shadow: none of the 3 competing
          // interpretations can be declared NON-Phục/Xã at this source stage.
          const possible = [...she.cacNgayMauGanNhat, ...expected, note.ngayMauThuNamNeuDemLan];
          for (const day of new Set(possible)) {
            const negative = phuDinhPhucXaNgoaiKhoangNguonQ12(day, zone, lich);
            expect(negative.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
            expect(negative.duocKetLuanNgay).toBe(false);
            checked++;
          }
        }
      }
    }
    expect(sawSpring).toBe(true);
    expect(sawAutumnEmptyWindow).toBe(true);
    expect(sawDifferentInterpretations).toBe(true);
    expect(checked).toBeGreaterThan(1500);
  }, 120_000);

  it('source names, Vietnamese annotation, year/zone, hypothetical dates and fake permissions fail closed', () => {
    const actual = doiChieuHaiXaNguonQ12(2026, zones[0], lich);
    const edits: readonly ((fake: typeof actual) => void)[] = [
      (p) => {
        Object.assign(p.haiXa[0].chuThichVietChuaPhanXu, {
          cacNgayMauNeuDocNamNgayDanSu: ['2026-02-04'],
        });
      },
      (p) => {
        Object.assign(p.haiXa[0].chuThichVietChuaPhanXu, { ngayMauThuNamNeuDemLan: '2026-02-04' });
      },
      (p) => {
        Object.assign(p.haiXa[1].chuThichVietChuaPhanXu, { ngayLap: '2026-03-20' });
      },
      (p) => {
        Object.assign(p.haiXa[0].chuThichVietChuaPhanXu, { duocChonNgayXa: true });
      },
      (p) => {
        Object.assign(p.haiXa[0].chuThichVietChuaPhanXu, { nguonChuThichViet: 'HAN:WYG_012-10b' });
      },
      (p) => {
        Object.assign(p.haiXa[1].chuThichVietChuaPhanXu, { tinhTrang: 'DA_KHOA_NGAY_XA' });
      },
      (p) => {
        Object.assign(p.haiXa[0], { cacNgayMauGanNhat: ['2026-03-25'] });
      },
      (p) => {
        Object.assign(p, { tinhTrangChuThich: 'DONG_THUAN_VIET_HAN' });
      },
      (p) => {
        Object.assign(p, { duocKetLuanNgay: true });
      },
      (p) => {
        Object.assign(p, { muiGio: zones[2] });
      },
      (p) => {
        Object.assign(p, { nam: 2028 });
      },
    ];
    for (const edit of edits) {
      const fake = structuredClone(actual);
      // Test uses runtime tampering deliberately to bypass static literal types.
      edit(fake);
      expect(kiemTraHaiXaNguonQ12(fake, { nam: 2026, muiGio: zones[0] }, lich)).toBe(false);
    }
    expect(kiemTraHaiXaNguonQ12(actual, { nam: 2026, muiGio: zones[2] }, lich)).toBe(false);
    expect(kiemTraHaiXaNguonQ12(actual, { nam: 2028, muiGio: zones[0] }, lich)).toBe(false);
  });
});

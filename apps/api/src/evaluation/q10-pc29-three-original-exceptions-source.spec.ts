import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { doiChieuUngVienNguonPC29PC31TheoNgay } from './q10-pc29-pc31-source-candidates';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

// TWO independently transcribed source lists; never derive expected from the
// runtime Q4/Q5 arrays under test. Hán WYG_005-42a / WYG_010-48b,76b.
const tuPheQ5 = [
  [DiaChi.DAN, DiaChi.MAO, DiaChi.THIN, ThienCan.CANH, DiaChi.THAN, ThienCan.TAN, DiaChi.DAU],
  [DiaChi.TI, DiaChi.NGO, DiaChi.MUI, ThienCan.NHAM, DiaChi.TY, ThienCan.QUY, DiaChi.HOI],
  [DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT, ThienCan.GIAP, DiaChi.DAN, ThienCan.AT, DiaChi.MAO],
  [DiaChi.HOI, DiaChi.TY, DiaChi.SUU, ThienCan.BINH, DiaChi.NGO, ThienCan.DINH, DiaChi.TI],
] as const;
const tueBacTrucTranQ4: readonly [DiaChi, ThienCan, DiaChi, '嵗薄' | '逐陣'][] = [
  [DiaChi.TI, ThienCan.BINH, DiaChi.NGO, '嵗薄'],
  [DiaChi.TI, ThienCan.MAU, DiaChi.NGO, '嵗薄'],
  [DiaChi.HOI, ThienCan.NHAM, DiaChi.TY, '嵗薄'],
  [DiaChi.HOI, ThienCan.MAU, DiaChi.TY, '嵗薄'],
  [DiaChi.MUI, ThienCan.BINH, DiaChi.NGO, '逐陣'],
  [DiaChi.MUI, ThienCan.MAU, DiaChi.NGO, '逐陣'],
  [DiaChi.SUU, ThienCan.NHAM, DiaChi.TY, '逐陣'],
  [DiaChi.SUU, ThienCan.MAU, DiaChi.TY, '逐陣'],
];
function oracle(m: DiaChi, can: ThienCan, chi: DiaChi): ('四廢' | '嵗薄' | '逐陣')[] {
  const season = tuPheQ5.find((r) => r[0] === m || r[1] === m || r[2] === m);
  if (!season) throw new Error('Missing independently transcribed season');
  const q5 = (season[3] === can && season[4] === chi) || (season[5] === can && season[6] === chi);
  return [
    ...(q5 ? (['四廢'] as const) : []),
    ...tueBacTrucTranQ4
      .filter(([month, stem, branch]) => month === m && stem === can && branch === chi)
      .map((row) => row[3]),
  ];
}

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const shared = (date: string, zone: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, activities);
const jie = [
  TietKhi.LAP_XUAN,
  TietKhi.KINH_TRAP,
  TietKhi.THANH_MINH,
  TietKhi.LAP_HA,
  TietKhi.MANG_CHUNG,
  TietKhi.TIEU_THU,
  TietKhi.LAP_THU,
  TietKhi.BACH_LO,
  TietKhi.HAN_LO,
  TietKhi.LAP_DONG,
  TietKhi.DAI_TUYET,
  TietKhi.TIEU_HAN,
] as const;

describe('Q10 PC29 source exceptions: Q5 四廢 + Q4 嵗薄/逐陣, never a final 死敗', () => {
  it('pins Hán original Q5/Q10 exact source bytes and PC29 exception names', () => {
    const q5 = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'));
    const q10 = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'));
    expect(createHash('sha256').update(q5).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    expect(createHash('sha256').update(q10).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const a = q5.toString('utf8').replace(/[¶\s\u3000]/g, '');
    const b = q10.toString('utf8').replace(/[¶\s\u3000]/g, '');
    expect(a).toContain('歴例曰春庚申辛酉夏壬子癸亥秋甲寅乙卯冬丙午丁巳');
    expect(b).toContain('凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論');
    expect(b).toContain('WYG_010-48b');
  });

  it('12 real source month positions × 60 CanChi: exact independent three-exception membership', () => {
    const positives = new Set<string>();
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let n = 0; n < 60; n++) {
        const date = congNgayDanSu('1949-10-01', n);
        const { can, chi } = tinhCanChiNgay(date);
        const expected = oracle(month, can, chi);
        const r = doiChieuUngVienNguonPC29PC31TheoNgay(date, month, chi, false);
        expect(r.pc29.baNgoaiLeTaiGiuaNgay).toEqual(expected);
        expect(r.pc29.ketQuaNgoaiLeCaNgay).toBe(
          expected.length ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(r.pc29.nguonTuPheQ5).toBe('Q5:WYG_005-42a');
        expect(r.pc29.nguonTueBacTrucTranQ4).toBe('Q4:WYG_010-48b');
        expect(r.pc29.duocThayDoiPhanLoai).toBe(false);
        expect(r.pc29.tinhTrang).toBe('CHUA_DU_ORACLE_TU_BAI_BA_NGOAI_LE');
        expect(r.pc30.duocXoaKy).toBe(false);
        expect(r.pc31.duocBoTatCaKy).toBe(false);
        expect(r.duocKetLuanNgay).toBe(false);
        expected.forEach((e) => positives.add(e));
      }
    }
    expect([...positives].sort()).toEqual(['四廢', '嵗薄', '逐陣'].sort());
  });

  it('month-changing Jie always UNKNOWN for whole civil day even if noon is an exception or a miss', () => {
    for (const [month, can, chi] of [
      [DiaChi.DAN, ThienCan.CANH, DiaChi.THAN],
      [DiaChi.TI, ThienCan.BINH, DiaChi.NGO],
      [DiaChi.DAN, ThienCan.GIAP, DiaChi.TY],
    ] as const) {
      const date = Array.from({ length: 60 }, (_, i) => congNgayDanSu('1949-10-01', i)).find(
        (x) => {
          const d = tinhCanChiNgay(x);
          return d.can === can && d.chi === chi;
        },
      )!;
      const r = doiChieuUngVienNguonPC29PC31TheoNgay(date, month, chi, true);
      expect(r.pc29.baNgoaiLeTaiGiuaNgay).toEqual(oracle(month, can, chi));
      expect(r.pc29.ketQuaNgoaiLeCaNgay).toBe('CHUA_DU_CHUNG_CU');
      expect(r.pc29.duocThayDoiPhanLoai).toBe(false);
    }
  });

  it('365+366 real civil dates reuse the SAME Q10/Q11 source bundle and one factor pass', () => {
    let matched = 0;
    for (const [year, days] of [
      [2026, 365],
      [2028, 366],
    ] as const) {
      for (let i = 0; i < days; i++) {
        const date = congNgayDanSu(year + '-01-01', i);
        const b = shared(date, 'Asia/Ho_Chi_Minh');
        const p = b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29;
        const info = b.q10.ngay;
        expect(p.baNgoaiLeTaiGiuaNgay).toEqual(
          oracle(info.chiThangTaiGiuaNgay, tinhCanChiNgay(date).can, info.chiNgay),
        );
        expect(p.ketQuaNgoaiLeCaNgay).toBe(
          info.tietKhiDoiChiThangTrongNgay.length
            ? 'CHUA_DU_CHUNG_CU'
            : p.baNgoaiLeTaiGiuaNgay.length
              ? 'KHOP_DIEU_KIEN'
              : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(p.duocThayDoiPhanLoai).toBe(false);
        expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (p.baNgoaiLeTaiGiuaNgay.length) matched++;
      }
    }
    expect(matched).toBeGreaterThan(0);
  }, 60_000); // 731 genuine Q10/Q11 bundles can exceed default 15 s under full-suite CPU load.

  it('12 calendar Jie ×3 IANA zones: no midday exception becomes whole-day source certainty', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = shared(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29.ketQuaNgoaiLeCaNgay).toBe(
          'CHUA_DU_CHUNG_CU',
        );
        expect(b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29.duocThayDoiPhanLoai).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
      }
    }
  });

  it('forged day branch or nonexistent date fails closed, not fake PC29 status', () => {
    expect(() =>
      doiChieuUngVienNguonPC29PC31TheoNgay('2026-11-29', DiaChi.DAN, DiaChi.DAN, false),
    ).toThrow('Chi ngày không khớp');
    expect(() =>
      doiChieuUngVienNguonPC29PC31TheoNgay('2026-02-30', DiaChi.DAN, DiaChi.TY, false),
    ).toThrow(RangeError);
  });
});

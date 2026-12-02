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
// Independent Hán Q6 WYG_006-20b,24b; four 仲 cycles are different:
const daiThoiQ6: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.MAO,
  [DiaChi.MAO]: DiaChi.TY,
  [DiaChi.THIN]: DiaChi.DAU,
  [DiaChi.TI]: DiaChi.NGO,
  [DiaChi.NGO]: DiaChi.MAO,
  [DiaChi.MUI]: DiaChi.TY,
  [DiaChi.THAN]: DiaChi.DAU,
  [DiaChi.DAU]: DiaChi.NGO,
  [DiaChi.TUAT]: DiaChi.MAO,
  [DiaChi.HOI]: DiaChi.TY,
  [DiaChi.TY]: DiaChi.DAU,
  [DiaChi.SUU]: DiaChi.NGO,
};
const thienLaiQ6: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.DAU,
  [DiaChi.MAO]: DiaChi.NGO,
  [DiaChi.THIN]: DiaChi.MAO,
  [DiaChi.TI]: DiaChi.TY,
  [DiaChi.NGO]: DiaChi.DAU,
  [DiaChi.MUI]: DiaChi.NGO,
  [DiaChi.THAN]: DiaChi.MAO,
  [DiaChi.DAU]: DiaChi.TY,
  [DiaChi.TUAT]: DiaChi.DAU,
  [DiaChi.HOI]: DiaChi.NGO,
  [DiaChi.TY]: DiaChi.MAO,
  [DiaChi.SUU]: DiaChi.TY,
};
function premises(month: DiaChi, day: DiaChi): ('天吏' | '大時')[] {
  return [
    ...(thienLaiQ6[month] === day ? (['天吏'] as const) : []),
    ...(daiThoiQ6[month] === day ? (['大時'] as const) : []),
  ];
}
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
// Independently transcribed from Hán WYG_010-48b:
const khongTheoDucNguyen: readonly [DiaChi, ThienCan, DiaChi, '四月丙午' | '六月戊午'][] = [
  [DiaChi.TI, ThienCan.BINH, DiaChi.NGO, '四月丙午'],
  [DiaChi.MUI, ThienCan.MAU, DiaChi.NGO, '六月戊午'],
];
function oracleDucNguyen(
  month: DiaChi,
  stem: ThienCan,
  branch: DiaChi,
): ('四月丙午' | '六月戊午')[] {
  return khongTheoDucNguyen
    .filter(([m, c, b]) => m === month && c === stem && b === branch)
    .map((row) => row[3]);
}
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
    const q6 = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_006.txt'));
    const q5 = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'));
    const q10 = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'));
    expect(createHash('sha256').update(q5).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    expect(createHash('sha256').update(q10).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    expect(createHash('sha256').update(q6).digest('hex')).toBe(
      'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a',
    );
    const a = q5.toString('utf8').replace(/[¶\s\u3000]/g, '');
    const b = q10.toString('utf8').replace(/[¶\s\u3000]/g, '');
    expect(a).toContain('歴例曰春庚申辛酉夏壬子癸亥秋甲寅乙卯冬丙午丁巳');
    expect(b).toContain('凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論');
    const c = q6.toString('utf8').replace(/[¶\s\u3000]/g, '');
    expect(c).toContain('大時者正月起夘逆行四仲');
    expect(c).toContain('天吏者正月起酉逆行四仲');
    const q4 = b.slice(b.indexOf('WYG_010-48b'), b.indexOf('WYG_010-49a'));
    expect(q4).toContain('四月丙午戊午十月壬子戊子為歲薄');
    expect(q4).toContain('六月丙午戊午十二月壬子戊子為逐陣');
    expect(q4).toContain('皆從月厭所忌四月丙午六月戊午亦不從德願所宜');
    expect(b).toContain('WYG_010-77a');
    expect(b).toContain('凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日');
  });

  it('12 real source month positions × 60 CanChi: exact independent three-exception membership', () => {
    const positives = new Set<string>();
    const seenPremises = new Set<string>();
    let seenIntersections = 0;
    const seenDucNguyen = new Set<string>();
    let allDucNguyenHits = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let n = 0; n < 60; n++) {
        const date = congNgayDanSu('1949-10-01', n);
        const { can, chi } = tinhCanChiNgay(date);
        const expected = oracle(month, can, chi);
        const expectedPremises = premises(month, chi);
        const r = doiChieuUngVienNguonPC29PC31TheoNgay(date, month, chi, false);
        expect(r.pc29.haiTienDeTaiGiuaNgay).toEqual(expectedPremises);
        expect(r.pc29.nguonTienDeQ6).toBe('Q6:WYG_006-20b,24b');
        expect(r.pc29.ketQuaTienDeCaNgay).toBe(
          expectedPremises.length ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        const intersection = expectedPremises.length > 0 && expected.length > 0;
        expect(r.pc29.coGiaoTienDeVaNgoaiLeTaiGiuaNgay).toBe(intersection);
        expect(r.pc29.ketQuaGiaoHaiTapCaNgay).toBe(
          intersection ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        if (intersection) seenIntersections++;
        expectedPremises.forEach((name) => seenPremises.add(name));
        const expectedDucNguyen = oracleDucNguyen(month, can, chi);
        expect(r.pc30.haiNgayKhongTheoDucNguyenTaiGiuaNgay).toEqual(expectedDucNguyen);
        expect(r.pc30.nguonHaiNgayKhongTheoDucNguyen).toBe('Q10:WYG_010-48b');
        expect(r.pc30.ketQuaHaiNgayKhongTheoDucNguyenCaNgay).toBe(
          expectedDucNguyen.length ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(r.pc30.tinhTrangPhepDucNguyen).toBe('CHUA_CO_ORACLE_NEN_SAU_CAN_Q10');
        expect(r.pc30.duocLoaiNenDucNguyen).toBe(false);
        for (const name of expectedDucNguyen) seenDucNguyen.add(name);
        allDucNguyenHits += expectedDucNguyen.length;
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
    expect([...seenPremises].sort()).toEqual(['天吏', '大時'].sort());
    expect(seenIntersections).toBeGreaterThan(0);
    expect([...seenDucNguyen].sort()).toEqual(['四月丙午', '六月戊午'].sort());
    expect(allDucNguyenHits).toBe(2);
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
      expect(r.pc29.haiTienDeTaiGiuaNgay).toEqual(premises(month, chi));
      expect(r.pc29.ketQuaTienDeCaNgay).toBe('CHUA_DU_CHUNG_CU');
      expect(r.pc29.ketQuaGiaoHaiTapCaNgay).toBe('CHUA_DU_CHUNG_CU');
      expect(r.pc29.ketQuaNgoaiLeCaNgay).toBe('CHUA_DU_CHUNG_CU');
      expect(r.pc29.duocThayDoiPhanLoai).toBe(false);
      expect(r.pc30.haiNgayKhongTheoDucNguyenTaiGiuaNgay).toEqual(oracleDucNguyen(month, can, chi));
      expect(r.pc30.ketQuaHaiNgayKhongTheoDucNguyenCaNgay).toBe('CHUA_DU_CHUNG_CU');
      expect(r.pc30.duocLoaiNenDucNguyen).toBe(false);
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
        const month = info.chiThangTaiGiuaNgay;
        const expectedPremises = premises(month, info.chiNgay);
        const expectedExceptions = oracle(month, tinhCanChiNgay(date).can, info.chiNgay);
        expect(p.haiTienDeTaiGiuaNgay).toEqual(expectedPremises);
        expect(p.baNgoaiLeTaiGiuaNgay).toEqual(expectedExceptions);
        expect(p.coGiaoTienDeVaNgoaiLeTaiGiuaNgay).toBe(
          expectedPremises.length > 0 && expectedExceptions.length > 0,
        );
        expect(p.ketQuaTienDeCaNgay).toBe(
          info.tietKhiDoiChiThangTrongNgay.length
            ? 'CHUA_DU_CHUNG_CU'
            : expectedPremises.length
              ? 'KHOP_DIEU_KIEN'
              : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(p.ketQuaGiaoHaiTapCaNgay).toBe(
          info.tietKhiDoiChiThangTrongNgay.length
            ? 'CHUA_DU_CHUNG_CU'
            : expectedPremises.length && expectedExceptions.length
              ? 'KHOP_DIEU_KIEN'
              : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(p.ketQuaNgoaiLeCaNgay).toBe(
          info.tietKhiDoiChiThangTrongNgay.length
            ? 'CHUA_DU_CHUNG_CU'
            : p.baNgoaiLeTaiGiuaNgay.length
              ? 'KHOP_DIEU_KIEN'
              : 'KHONG_KHOP_DIEU_KIEN',
        );
        const pc30 = b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc30;
        const expectedDucNguyen = oracleDucNguyen(month, tinhCanChiNgay(date).can, info.chiNgay);
        expect(pc30.haiNgayKhongTheoDucNguyenTaiGiuaNgay).toEqual(expectedDucNguyen);
        expect(pc30.ketQuaHaiNgayKhongTheoDucNguyenCaNgay).toBe(
          info.tietKhiDoiChiThangTrongNgay.length
            ? 'CHUA_DU_CHUNG_CU'
            : expectedDucNguyen.length
              ? 'KHOP_DIEU_KIEN'
              : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(pc30.duocLoaiNenDucNguyen).toBe(false);
        expect(pc30.duocXoaKy).toBe(false);
        expect(pc30.tinhTrangDanhXungKy).toBe('CHUA_PHAN_XU_SAI_KHAC_VIET_HAN_PC30');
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
        expect(b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29.ketQuaTienDeCaNgay).toBe(
          'CHUA_DU_CHUNG_CU',
        );
        expect(b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29.ketQuaGiaoHaiTapCaNgay).toBe(
          'CHUA_DU_CHUNG_CU',
        );
        expect(b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc29.duocThayDoiPhanLoai).toBe(false);
        expect(
          b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc30.ketQuaHaiNgayKhongTheoDucNguyenCaNgay,
        ).toBe('CHUA_DU_CHUNG_CU');
        expect(b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc30.duocLoaiNenDucNguyen).toBe(false);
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

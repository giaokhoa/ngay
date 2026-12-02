import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapChungCuKyKhongHoaGiaiQ10TheoNgay } from './q10-scoped-nonwaivable-ji-source-day';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const day = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);

// Independently transcribed from original Q6/9 month-branch source
// and the original T1 Q10 p821–822/PDF828–829, not derived from runtime.
const ORIGINAL_MONTHLY: readonly [DiaChi, DiaChi, DiaChi, DiaChi][] = [
  [DiaChi.DAN, DiaChi.DAN, DiaChi.TUAT, DiaChi.SUU],
  [DiaChi.MAO, DiaChi.TY, DiaChi.TI, DiaChi.MUI],
  [DiaChi.THIN, DiaChi.TUAT, DiaChi.NGO, DiaChi.DAN],
  [DiaChi.TI, DiaChi.THAN, DiaChi.MUI, DiaChi.THAN],
  [DiaChi.NGO, DiaChi.NGO, DiaChi.DAN, DiaChi.MAO],
  [DiaChi.MUI, DiaChi.THIN, DiaChi.MAO, DiaChi.DAU],
  [DiaChi.THAN, DiaChi.DAN, DiaChi.THIN, DiaChi.THIN],
  [DiaChi.DAU, DiaChi.TY, DiaChi.HOI, DiaChi.TUAT],
  [DiaChi.TUAT, DiaChi.TUAT, DiaChi.TY, DiaChi.TI],
  [DiaChi.HOI, DiaChi.THAN, DiaChi.SUU, DiaChi.HOI],
  [DiaChi.TY, DiaChi.NGO, DiaChi.THAN, DiaChi.NGO],
  [DiaChi.SUU, DiaChi.THIN, DiaChi.DAU, DiaChi.TY],
];

const BOOK = {
  binh: '兵禁¶\n　忌安撫邊境選將訓兵出師¶\n　與德合赦願併猶忌',
  dai: '大煞¶\n　忌安撫邊境選將訓兵出師¶\n　與德合併猶忌(赦願不得/與大煞併)',
  huyet: '血忌¶\n　忌針刺¶\n　與德合赦願併猶忌',
};

describe('Q10 original scoped nonwaivable Ji: REAL shared Q11 day witnesses, no Q10 full-day verdict', () => {
  it('verifies exact pinned Hán bytes and Q10 activity-specific exceptions independently', () => {
    const files = [
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const;
    const textByFile = files.map(([name, sha]) => {
      const bytes = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + name + '.txt'),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
      return bytes.toString('utf8');
    });
    // Dai Sat's original three-line clause spans the WYG_010-62b/63a folio break.
    // Verify each original segment and the actual folio transition, not a
    // fictitious uninterrupted string that the source archive never has.
    expect(textByFile[0]).toContain(BOOK.binh);
    expect(textByFile[0]).toContain(BOOK.huyet);
    expect(textByFile[0]).toContain('大煞¶\n　忌安撫邊境選將訓兵出師¶');
    expect(textByFile[0]).toContain(
      '<pb:KR3g0051_WYG_010-63a>¶\n　與德合併猶忌(赦願不得/與大煞併)',
    );
    for (const id of ['安撫邊境', '選將訓兵', '出師', '針刺']) expect(textByFile[1]).toContain(id);
    expect(textByFile[0]).toContain('按舊本並忌進人口納財豎柱上梁其義不倫故刪');
    expect(textByFile[0]).toContain('又為血支專忌針刺');
  });

  it('365 civil days: every original nonwaivable clause×activity matches independent Q6/9 dates', () => {
    let matches = 0,
      negatives = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = day(date);
      const result = b.kyChuyenBietKhongHoaGiaiQ10;
      expect(result).toEqual(lapChungCuKyKhongHoaGiaiQ10TheoNgay(b));
      expect(result.ngayDanSu).toBe(date);
      expect(result.bonNhomViecVaBayDieuKien).toHaveLength(7);
      expect(result.duocKetLuanNgay).toBe(false);
      expect(result.duocPhepPhoChu).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const pair = ORIGINAL_MONTHLY.find(([m]) => m === month)!;
      const branch = b.q10.ngay.chiNgay;
      const unclear = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const expected = [pair[1], pair[2], pair[3]];
      for (let j = 0; j < 7; j++) {
        const row = result.bonNhomViecVaBayDieuKien[j]!;
        const originalIndex = j < 3 ? 0 : j < 6 ? 1 : 2;
        expect(row.nhanToKy).toBe(['兵禁', '大煞', '血忌'][originalIndex]);
        expect(row.maMucNguon).toBe(
          'Q11:SECTION_' + String(j === 6 ? 38 : 20 + (j % 3)).padStart(2, '0'),
        );
        const condition = unclear
          ? 'CHUA_DU_CHUNG_CU'
          : branch === expected[originalIndex]
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN';
        expect(row.ketQuaMenhDeQ11).toBe(condition);
        expect(row.duocKetLuanNgay).toBe(false);
        expect(row.duocPhepPhoChu).toBe(false);
        if (condition === 'KHOP_DIEU_KIEN') {
          matches++;
          expect(row.ketQuaKiemChungQ10).toBe('KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC');
        } else if (condition === 'KHONG_KHOP_DIEU_KIEN') {
          negatives++;
          expect(row.ketQuaKiemChungQ10).toBe('KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT');
        } else {
          expect(row.ketQuaKiemChungQ10).toBe('CHUA_DU_CHUNG_CU_TRON_NGAY');
        }
      }
      expect(
        result.soDieuKienKhop + result.soDieuKienKhongKhop + result.soDieuKienChuaDuNguon,
      ).toBe(7);
    }
    expect(matches).toBeGreaterThan(5);
    expect(negatives).toBeGreaterThan(1000);
  }, 90000);

  it('12 month-changing Jie ×3 IANA timezones: never use midday factor to assert full-day match or absence', () => {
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
    ];
    for (const zone of [tz, 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = day(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = b.kyChuyenBietKhongHoaGiaiQ10;
        expect(cert.soDieuKienChuaDuNguon).toBe(7);
        expect(cert.soDieuKienKhop).toBe(0);
        expect(cert.soDieuKienKhongKhop).toBe(0);
      }
  }, 90000);

  it('same source kernel powers date→all and use→range without second factors or changing result', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const data = traChungCuHaiChieuQ11(
      ['2026-11-28', '2026-11-29', '2026-11-30'],
      tz,
      { lich: calendar, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_38',
    );
    expect(spy).toHaveBeenCalledTimes(3);
    expect(data.theoNgay).toHaveLength(3);
    expect(data.theoViec?.kyChuyenBietKhongHoaGiaiTheoNgay).toHaveLength(3);
    for (let i = 0; i < 3; i++) {
      const all = data.theoNgay[i]!.kyChuyenBietKhongHoaGiaiQ10;
      const byActivity = data.theoViec!.kyChuyenBietKhongHoaGiaiTheoNgay[i]!;
      expect(byActivity.ngayDanSu).toBe(all.ngayDanSu);
      expect(byActivity.chungCu).toEqual(
        all.bonNhomViecVaBayDieuKien.filter((row) => row.maMucNguon === 'Q11:SECTION_38'),
      );
      expect(byActivity.chungCu).toHaveLength(1);
      expect(all.duocKetLuanNgay).toBe(false);
    }
    const unrelated = traChungCuHaiChieuQ11(
      ['2026-11-29'],
      tz,
      { lich: calendar, yeuTo: factors, quyTac: rules },
      'Q11:SECTION_51',
    );
    expect(unrelated.theoViec?.kyChuyenBietKhongHoaGiaiTheoNgay[0]?.chungCu).toEqual([]);
    expect(
      unrelated.theoNgay[0]?.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien,
    ).toHaveLength(7);
  }, 90000);

  it('mutation: fake Q10 suppression, invented section, and tampered JI status are refused by shared admission', () => {
    const b = day('2026-11-29');
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const sourceFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, canChi, sourceFactors)).not.toThrow();
    const mutations: Array<(x: typeof b) => void> = [
      (x) => Object.assign(x.kyChuyenBietKhongHoaGiaiQ10, { duocKetLuanNgay: true }),
      (x) =>
        Object.assign(x.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien[0]!, {
          duocPhepPhoChu: true,
        }),
      (x) =>
        Object.assign(x.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien[3]!, {
          maMucNguon: 'Q11:SECTION_51',
        }),
      (x) =>
        Object.assign(x.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien[6]!, {
          ketQuaKiemChungQ10: 'KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC',
        }),
    ];
    for (const mutate of mutations) {
      const forged = structuredClone(b);
      mutate(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChi, sourceFactors)).toThrow(
        'Q10 Kị chuyên biệt gặp Đức',
      );
    }
    const wrongInput = structuredClone(b);
    Object.assign(wrongInput, { soLanTinhYeuToNgay: 2 });
    expect(() => lapChungCuKyKhongHoaGiaiQ10TheoNgay(wrongInput)).toThrow('một lượt tính');
    expect(
      b.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien.every(
        (x) => x.duocKetLuanNgay === false && x.duocPhepPhoChu === false,
      ),
    ).toBe(true);
  }, 90000);
});

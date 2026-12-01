import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { lapChungCuKhoangTietNguonQ11 } from './q11-seasonal-source-interval';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factor = new TinhYeuToNgayService();
const rules = new DungSuService();
const z = 'Asia/Ho_Chi_Minh';
const bundle = (day: string, zone = z) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, zone, lich, factor, rules);

describe('D4: §63/65/66 original seasonal source operands in ONE Q10/Q11 day bundle', () => {
  it('365 dates keep calendar/temporal source but never convert Yi tokens into original Yi or a day verdict', () => {
    let inRange = 0,
      outside = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i);
      const b = bundle(day);
      expect(b.khoangTietNguonQ11.map((x) => x.maMucNguon)).toEqual([
        'Q11:SECTION_63',
        'Q11:SECTION_65',
        'Q11:SECTION_66',
      ]);
      expect(b.khoangTietNguonQ11).toEqual(lapChungCuKhoangTietNguonQ11(day, z, lich));
      expect(b.soLanTinhYeuToNgay).toBe(1);
      for (const term of b.khoangTietNguonQ11) {
        expect(term.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
        expect(term.duocKetLuanNgay).toBe(false);
        const original = b.q11.theoMuc.find((x) => x.maMucNguon === term.maMucNguon)!;
        if (['Q11:SECTION_63', 'Q11:SECTION_65', 'Q11:SECTION_66'].includes(term.maMucNguon)) {
          // ORIGINAL §63/65/66 retains UNKNOWN for positive Yi; only
          // an independently disproven necessary clause can exclude it.
          // 生氣 uses Q4 Trực Khai on non-changing month days.
          expect(original.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan).toBe(true);
          expect(original.chungNhanTronMenhDeNguon?.cacMenhDeNen[0]?.ketQuaDieuKien).toBe(
            b.phuDinhNghiMuaVuQ11.find((p) => p.maMucNguon === term.maMucNguon)?.ketQuaToanMenhDe,
          );
          expect(original.chungNhanTronMenhDeNguon?.cacMenhDeNen[0]?.ketQuaDieuKien).not.toBe(
            'KHOP_DIEU_KIEN',
          );
          const cert = original.chungNhanTronMenhDeNguon!;
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
              (clause) => clause.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
          );
          expect(original.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
          // Q4 Sinh Khí is now source-verified; UNKNOWN only on Jie.
          const sinhKhi = original.chungNhanTronMenhDeNguon?.cacMenhDeKy.find(
            (item) => item.chuHan === '生氣',
          );
          expect(sinhKhi).toBeDefined();
          expect(sinhKhi?.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU').toBe(
            b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
          );
          const negative = b.phuDinhNghiMuaVuQ11.find(
            (item) => item.maMucNguon === term.maMucNguon,
          )!;
          expect(negative).toBeDefined();
          expect(negative.dieuKienKhoang).toBe(term.ketQuaKhoang);
          expect(negative.ketQuaToanMenhDe).not.toBe('KHOP_DIEU_KIEN');
          expect(negative.duocKetLuanNgay).toBe(false);
        }
        expect(original.daKhoaToanBoMucQ11).toBe(false);
        if (term.ketQuaKhoang === 'KHOP_DIEU_KIEN') inRange++;
        else if (term.ketQuaKhoang === 'KHONG_KHOP_DIEU_KIEN') outside++;
        else unknown++;
      }
      expect(b).not.toHaveProperty('ngayTot');
      expect(b).not.toHaveProperty('duocKetLuanNgay');
    }
    expect(inRange).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
    expect(unknown).toBe(6);
  }, 90000);

  it('original Yi leaves in the SAME 73-section certificate never accept a forged positive Yi or hiding a proven negative', () => {
    const date = '2026-11-29';
    const b = bundle(date);
    const pair = lich.tinhCanChiNgay(date);
    const sourceFactors = factor.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, sourceFactors, lich)).not.toThrow();
    for (const section of [63, 65, 66]) {
      const index = section - 1;
      const clause = b.q11.theoMuc[index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!;
      expect(clause.ketQuaDieuKien).toBe('KHONG_KHOP_DIEU_KIEN');
      for (const forgedValue of ['KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'] as const) {
        const forged = structuredClone(b);
        forged.q11.theoMuc[index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!.ketQuaDieuKien =
          forgedValue;
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, sourceFactors, lich)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả hoặc mất chứng cứ hai bản',
        );
      }
      const doubleForged = structuredClone(b);
      const direct = doubleForged.phuDinhNghiMuaVuQ11.find(
        (p) => p.maMucNguon === 'Q11:SECTION_' + section,
      )!;
      direct.ketQuaToanMenhDe = 'CHUA_DU_CHUNG_CU';
      doubleForged.q11.theoMuc[index]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!.ketQuaDieuKien =
        'CHUA_DU_CHUNG_CU';
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(doubleForged, pair, sourceFactors, lich)).toThrow(
        'Q11 Nghi mùa vụ bị sửa dấu vết phủ định hoặc giả chứng nhận Nên',
      );
    }
  });

  it('12 endpoint local dates × three zones cannot become a whole-day verified source Yi', () => {
    const terms = [
      { id: 'Q11:SECTION_63', first: TietKhi.LAP_DONG, last: TietKhi.LAP_XUAN },
      { id: 'Q11:SECTION_65', first: TietKhi.SUONG_GIANG, last: TietKhi.LAP_XUAN },
      { id: 'Q11:SECTION_66', first: TietKhi.VU_THUY, last: TietKhi.LAP_HA },
    ] as const;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const x of terms) {
        const starts = [
          { year: 2026, term: x.first },
          { year: x.last === TietKhi.LAP_XUAN ? 2027 : 2026, term: x.last },
        ];
        for (const term of starts) {
          const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(term.year, term.term), zone);
          const b = bundle(day, zone);
          const result = b.khoangTietNguonQ11.find((r) => r.maMucNguon === x.id)!;
          expect(result.ketQuaKhoang).toBe('CHUA_DU_CHUNG_CU');
          expect(result.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
          expect(result.duocKetLuanNgay).toBe(false);
          expect(b.soLanTinhYeuToNgay).toBe(1);
        }
      }
    }
  }, 20000);

  it('two projections retain identical seasonal source instance, never calculate extra factor passes', () => {
    const days = Array.from({ length: 22 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const compute = vi.fn((context: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
      factor.tinh(context),
    );
    const outputs = traChungCuHaiChieuQ11(
      days,
      z,
      { lich, yeuTo: { tinh: compute }, quyTac: rules },
      'Q11:SECTION_63',
    );
    expect(compute).toHaveBeenCalledTimes(days.length);
    expect(outputs.theoViec!.khoangTietNguonTheoNgay).toHaveLength(days.length);
    for (const [i, day] of outputs.theoNgay.entries()) {
      expect(day.chiTietKhoangTietNguon).toHaveLength(3);
      expect(outputs.theoViec!.khoangTietNguonTheoNgay[i]!.chungCu).toBe(
        day.chiTietKhoangTietNguon.find((row) => row.maMucNguon === 'Q11:SECTION_63'),
      );
      expect(outputs.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 20000);

  it('strong consistency gate rejects forged raw seasonal outcome, edited source, shifted dates even if status remains plausible', () => {
    const day = '2026-11-29';
    const b = bundle(day);
    const pair = lich.tinhCanChiNgay(day);
    const factors = factor.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, factors, lich)).not.toThrow();
    const original = b.khoangTietNguonQ11[0]!;
    const fakes = [
      [],
      b.khoangTietNguonQ11.slice(1),
      [...b.khoangTietNguonQ11].reverse(),
      [{ ...original, chuHanKhoang: '立冬後立夏前' }, ...b.khoangTietNguonQ11.slice(1)],
      [{ ...original, cacNgayNguonHan: ['危日'] }, ...b.khoangTietNguonQ11.slice(1)],
      [{ ...original, ketQuaKhoang: 'CHUA_DU_CHUNG_CU' }, ...b.khoangTietNguonQ11.slice(1)],
      [{ ...original, ketQuaToanMenhDe: 'KHOP_DIEU_KIEN' }, ...b.khoangTietNguonQ11.slice(1)],
      [{ ...original, duocKetLuanNgay: true }, ...b.khoangTietNguonQ11.slice(1)],
      [{ ...original, cuaSoTheoMuiGio: [] }, ...b.khoangTietNguonQ11.slice(1)],
      [
        {
          ...original,
          cuaSoTheoMuiGio: original.cuaSoTheoMuiGio.map((x) => ({
            ...x,
            ngayDau: '2026-01-02',
          })),
        },
        ...b.khoangTietNguonQ11.slice(1),
      ],
    ];
    for (const source of fakes) {
      const forged = structuredClone(b);
      Object.assign(forged, { khoangTietNguonQ11: source });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, factors, lich)).toThrow(/Q11/);
    }
    // SOURCE NEGATION trace is recomputed from the same dates, months and
    // original 3 clauses: a fake Yi or a FALSE/UNKNOWN swap fails closed.
    for (const patch of [
      { ketQuaToanMenhDe: 'KHOP_DIEU_KIEN' },
      { ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU' },
      { dieuKienNgay: 'KHOP_DIEU_KIEN' },
      { duocKetLuanNgay: true },
      { chuHanNghiNguon: '宜冒認吉日' },
    ]) {
      const forged = structuredClone(b);
      const entry = forged.phuDinhNghiMuaVuQ11[0]!;
      Object.assign(entry, patch);
      // Skip a same-value swap; only genuinely modified witnesses are forged.
      if (JSON.stringify(entry) === JSON.stringify(b.phuDinhNghiMuaVuQ11[0])) continue;
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, factors, lich)).toThrow(
        'Q11 Nghi mùa vụ bị sửa dấu vết',
      );
    }
    const subtle = structuredClone(b);
    subtle.khoangTietNguonQ11[0]!.cuaSoTheoMuiGio[0]!.ngayDau = '2025-11-10';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(subtle, pair, factors, lich)).toThrow(
      'Q11 khoảng tiết khí nguồn không khớp lịch dùng chung',
    );
  }, 20000);
});

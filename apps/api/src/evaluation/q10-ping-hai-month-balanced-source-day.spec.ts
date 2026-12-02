import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { doiChieuBinhThangHoiQ10 } from './q10-ping-hai-month-balanced-source-day';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, factors, activities);

// Original Q10 平日 section: verified against actual Vietnamese scan
// T1 in790–793 / PDF797–800 (original page images) AND the pinned Hán,
// not a scoring table derived from modern day-selection folklore.
const MILITARY_AND_MEDICAL = [
  ['Q11:SECTION_20', '安撫邊境'],
  ['Q11:SECTION_21', '選將訓兵'],
  ['Q11:SECTION_22', '出師'],
  ['Q11:SECTION_36', '求醫療病'],
] as const;

describe('D4 Q10 平日(死神) 亥月 branch: original factor-specific 吉勝凶, NOT entire day selection', () => {
  it('locks Hán Q10 original chapter and Q11 source text plus Vietnamese source page locations', () => {
    for (const [vol, expectedSha] of [
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const buffer = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + vol + '.txt'),
      );
      expect(createHash('sha256').update(buffer).digest('hex')).toBe(expectedSha);
      const text = buffer.toString('utf8');
      if (vol === '010') {
        expect(text).toContain('平日(死神/)¶');
        expect(text).toContain('寅申巳亥月值相日亥月又值時德六合止忌安撫');
        expect(text).toContain('師求醫療病餘皆不忌');
        expect(text).toContain('亥月值¶\n　相日又值時德六合即不與德願併其吉已足勝凶');
        expect(text).toContain('故止忌軍事療病餘皆不忌');
        expect(text).toContain('申月值月¶\n　害與天德月德合併');
        expect(text).toContain('寅巳月值¶\n　月刑從月刑論');
        expect(text).toContain('辰戌丑未月值月煞從月煞論');
      } else {
        expect(text).toContain('求醫療病');
        for (const [, name] of MILITARY_AND_MEDICAL) expect(text).toContain(name);
      }
    }
    for (const [id, name] of MILITARY_AND_MEDICAL)
      expect(layNguyenVanHanMucQ11(id)?.tieuDeHan).toBe(name);
  });

  it('365 days 2026 and leap 366 days 2028: Hợi+平 has an explicit scoped relaxation, never a whole-day Yi/Ji', () => {
    let haiPingDays = 0,
      relieved = 0,
      retained = 0,
      nonPing = 0,
      otherMonthPing = 0;
    for (const [start, n] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const)
      for (let i = 0; i < n; i++) {
        const date = congNgayDanSu(start, i);
        const b = day(date);
        const result = b.binhThangHoiCanKyQ10;
        expect(result).toEqual(doiChieuBinhThangHoiQ10(b));
        expect(result.ngayDanSu).toBe(date);
        expect(result.duocPhepGhiNenKy).toBe(false);
        expect(result.duocPhepKetLuanCaNgay).toBe(false);
        expect(result.soMenhDeNguonCoKyBinhTuThan).toBe(result.cacMenhDeKy.length);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        const context = b.q10.ngay;
        const expected = context.tietKhiDoiChiThangTrongNgay.length
          ? 'CHUA_DU_CHUNG_CU_GIAO_TIET'
          : tinhThapNhiTruc(context.chiThangTaiGiuaNgay, context.chiNgay) !== ThapNhiTruc.BINH
            ? 'KHONG_PHAI_BINH_NHAT'
            : context.chiThangTaiGiuaNgay === DiaChi.HOI
              ? 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG'
              : 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC';
        expect(result.phepCan).toBe(expected);
        if (expected === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG') {
          haiPingDays++;
          expect(result.soKyNhanToDuocGiaiRieng).toBeGreaterThan(10);
          expect(result.soKyNhanToVanGiu).toBeGreaterThanOrEqual(4);
          for (const r of result.cacMenhDeKy) {
            expect(r.ketQuaNguonQ11).toBe('KHOP_DIEU_KIEN');
            expect(r.trangViet).toBe('T1:791–793/PDF798–800');
            expect(r.daGiaiRiengKyCuaNhanTo).toBe(
              !MILITARY_AND_MEDICAL.some(([id]) => id === r.maMucNguon),
            );
            expect(r.ketQuaTheoNguonQ10).toBe(
              r.laViecKyConLai
                ? 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG'
                : 'KY_BINH_TU_THAN_NGUON_DA_MIEN_RIENG',
            );
            if (r.daGiaiRiengKyCuaNhanTo) relieved++;
            else retained++;
          }
          for (const [id] of MILITARY_AND_MEDICAL) {
            const residual = result.cacMenhDeKy.filter((r) => r.maMucNguon === id);
            expect(residual.length).toBeGreaterThan(0);
            expect(residual.every((r) => !r.daGiaiRiengKyCuaNhanTo)).toBe(true);
          }
        } else if (expected === 'KHONG_PHAI_BINH_NHAT') {
          nonPing++;
          expect(result.soKyNhanToDuocGiaiRieng).toBe(0);
          expect(result.soKyNhanToVanGiu).toBe(0);
        } else if (expected === 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC') {
          otherMonthPing++;
          expect(result.soKyNhanToDuocGiaiRieng).toBe(0);
        }
      }
    expect(haiPingDays).toBeGreaterThanOrEqual(4);
    expect(otherMonthPing).toBeGreaterThan(35);
    expect(nonPing).toBeGreaterThan(500);
    expect(relieved).toBeGreaterThan(40);
    expect(retained).toBeGreaterThanOrEqual(16);
  }, 90000);

  it('month-changing Jie in 3 IANA time zones: NEVER assign unconditional Hợi relief to whole civil day', () => {
    const months = [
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
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of months) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(date, tz);
        const r = b.binhThangHoiCanKyQ10;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(r.phepCan).toBe('CHUA_DU_CHUNG_CU_GIAO_TIET');
        expect(r.soKyNhanToDuocGiaiRieng).toBe(0);
        expect(r.soKyNhanToVanGiu).toBe(0);
      }
  }, 90000);

  it('source witnesses from date→use and use→dates share exactly one original bundle/factor pass', () => {
    const calc = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) =>
      factors.tinh(...args),
    );
    const dates = ['2026-11-27', '2026-11-28', '2026-11-29'];
    const rows = dates.map((date) => day(date).binhThangHoiCanKyQ10);
    const twoWay = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: calc }, quyTac: activities },
      'Q11:SECTION_36',
    );
    expect(calc).toHaveBeenCalledTimes(3);
    expect(twoWay.theoNgay).toHaveLength(3);
    for (const [i, date] of dates.entries()) {
      const direct = day(date);
      expect(direct.binhThangHoiCanKyQ10).toEqual(rows[i]);
      expect(twoWay.theoNgay[i]?.ngayDanSu).toBe(date);
      expect(twoWay.theoViec?.chiTietChungCuTheoNgay[i]?.mucNguon.maMucNguon).toBe(
        'Q11:SECTION_36',
      );
    }
  }, 90000);

  it('never swallows specialist 兵禁/大煞/血忌 Ji or a different Q11 source Ji on the SAME Hợi+平 day', () => {
    let found: ReturnType<typeof day> | null = null;
    for (let i = 0; i < 35; i++) {
      const candidate = day(congNgayDanSu('2026-11-06', i));
      if (candidate.binhThangHoiCanKyQ10.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG') {
        found = candidate;
        break;
      }
    }
    expect(found).not.toBeNull();
    const b = found!;
    const before = JSON.stringify(b.kyChuyenBietKhongHoaGiaiQ10);
    const militaryJi = b.q11.theoMuc[19]!.chungNhanTronMenhDeNguon!.cacMenhDeKy;
    const commerceJi = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy;
    expect(militaryJi.some((x) => x.chuHan === '平日')).toBe(true);
    expect(commerceJi.some((x) => x.chuHan === '平日')).toBe(true);
    const balanced = b.binhThangHoiCanKyQ10;
    expect(
      balanced.cacMenhDeKy.some(
        (r) => r.maMucNguon === 'Q11:SECTION_20' && !r.daGiaiRiengKyCuaNhanTo,
      ),
    ).toBe(true);
    expect(
      balanced.cacMenhDeKy.some(
        (r) => r.maMucNguon === 'Q11:SECTION_51' && r.daGiaiRiengKyCuaNhanTo,
      ),
    ).toBe(true);
    // Q10 exception must NOT mutate an original Q11 Ji list and specialist
    // taboos must keep their independent source-day results.
    expect(b.q11.theoMuc[19]!.chungNhanTronMenhDeNguon!.cacMenhDeKy).toEqual(militaryJi);
    expect(b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy).toEqual(commerceJi);
    expect(JSON.stringify(b.kyChuyenBietKhongHoaGiaiQ10)).toBe(before);
    expect(b.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien).toHaveLength(7);
    expect(b.soLanTinhYeuToNgay).toBe(1);
    expect(balanced.duocPhepKetLuanCaNgay).toBe(false);
  }, 90000);

  it('rejects fake Hợi factor permission, cross-use section forgery, and whole-day claims', () => {
    const date = '2026-11-29';
    const b = day(date);
    const canChi = lich.tinhCanChiNgay(date);
    const factorItems = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, canChi, factorItems)).not.toThrow();
    const mutations: Array<(x: typeof b) => void> = [
      (x) => Object.assign(x.binhThangHoiCanKyQ10, { duocPhepKetLuanCaNgay: true }),
      (x) => Object.assign(x.binhThangHoiCanKyQ10, { duocPhepGhiNenKy: true }),
      (x) => Object.assign(x.binhThangHoiCanKyQ10, { soKyNhanToDuocGiaiRieng: 73 }),
      (x) =>
        Object.assign(x.binhThangHoiCanKyQ10.cacMenhDeKy[0]!, { maMucNguon: 'Q11:SECTION_51' }),
      (x) =>
        Object.assign(x.binhThangHoiCanKyQ10.cacMenhDeKy[0]!, { daGiaiRiengKyCuaNhanTo: true }),
      (x) =>
        Object.assign(x.binhThangHoiCanKyQ10, {
          phepCan: 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG',
        }),
    ];
    for (const f of mutations) {
      const forged = structuredClone(b);
      f(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChi, factorItems)).toThrow(
        'Q10 Bình Hợi: giả phép cân',
      );
    }
  }, 90000);
});

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { dieuChinhKyKiepSatNgayThuNguonQ10 } from './q10-kiep-sat-thu-source-exception';

const terms = new TinhTietKhiService();
const calendar = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (date: string, tz = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, activities);
const retained = [20, 21, 22, 36] as const;

describe('Q10: exact source-authorized 剎劫 Ji exception in Dần/Thân months, 收 day', () => {
  it('pins Hán Q10 39a..40a and author 4-work remainder, bilingual Vietnamese I 798–799', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const han = bytes.toString('utf8').replace(/¶\n\s*/g, '');
    for (const h of [
      '刼煞',
      '寅申巳亥月值收日為月令長生',
      '寅申月又值六合',
      '止忌安撫邊境選將訓兵出師求醫療病餘皆不忌',
      '寅申月又值六合生則不絶合則不刼',
      '止忌軍事療病餘皆不忌而收日更不足言矣',
    ])
      expect(han).toContain(h);
    expect(han).toContain('<pb:KR3g0051_WYG_010-39a>');
    expect(han).toContain('<pb:KR3g0051_WYG_010-40a>');
  });

  it('06/02/2026: raw Q11 Ky KiepSat TRUE in both use §51 and army §20; Q10 removes ONLY §51 factor', () => {
    const b = day('2026-02-06');
    expect(b.q10.ngay.chiThangTaiGiuaNgay).toBe(DiaChi.DAN);
    expect(b.q10.ngay.trucTaiGiuaNgay).toBe(ThapNhiTruc.THU);
    const trader = dieuChinhKyKiepSatNgayThuNguonQ10(b, 'Q11:SECTION_51');
    expect(trader.trangThaiNgay).toBe('DA_CHUNG_MINH_THU_THANG_DAN_THAN_LUC_HOP');
    expect(trader.ketQuaKyKiepSatNguonQ11).toBe('KY_KIEP_SAT_KHOP_GOC');
    expect(trader.phepDieuChinh).toBe('KHONG_CON_KY_BOI_RIENG_KIEP_SAT_CHO_VIEC_NAY');
    expect(trader.duocBoRiengKyKiepSatQ11).toBe(true);
    expect(trader.ketQuaKyThuNhatNguonQ11).toBe('KY_THU_KHOP_GOC');
    expect(trader.duocBoRiengKyThuNhatQ11).toBe(true);
    expect(trader.duocPhepBoKyKhac).toBe(false);
    expect(trader.duocPhepPhoChu).toBe(false);
    expect(trader.duocKetLuanNgay).toBe(false);
    const traderSource = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
    expect(
      traderSource.cacMenhDeKy.filter((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN').length,
    ).toBeGreaterThan(1);
    for (const use of retained) {
      const military = dieuChinhKyKiepSatNgayThuNguonQ10(
        b,
        'Q11:SECTION_' + String(use).padStart(2, '0'),
      );
      expect(military.ketQuaKyKiepSatNguonQ11).toBe('KY_KIEP_SAT_KHOP_GOC');
      expect(military.phepDieuChinh).toBe('GIU_NGUYEN_KY_KIEP_SAT_CHO_QUAN_SU_Y_TE');
      expect(military.duocBoRiengKyKiepSatQ11).toBe(false);
      expect(military.kyKiepSatVanGiuTheoQ10).toBe(true);
      expect(military.ketQuaKyThuNhatNguonQ11).toBe('KY_THU_KHOP_GOC');
      expect(military.duocBoRiengKyThuNhatQ11).toBe(true);
    }
    const scoped = dieuChinhKyKiepSatNgayThuNguonQ10(b, 'Q11:SECTION_58');
    expect(scoped.ketQuaKyKiepSatNguonQ11).toBe('KY_KIEP_SAT_KHOP_GOC');
    expect(scoped.phepDieuChinh).toBe('CHUA_KHOA_PHAM_VI_VIEC_CON');
    expect(scoped.duocBoRiengKyKiepSatQ11).toBe(false);
    expect(scoped.duocBoRiengKyThuNhatQ11).toBe(false);
    const ritual = dieuChinhKyKiepSatNgayThuNguonQ10(b, 'Q11:SECTION_01');
    expect(ritual.ketQuaKyKiepSatNguonQ11).toBe('MUC_KHONG_CO_KY_KIEP_SAT');
    expect(ritual.duocBoRiengKyKiepSatQ11).toBe(false);
  });

  it('731 actual 2026/2028 dates: only stable Thu in Dần/Thân may remove EXACT Kiếp Sát Ji, no whole-day verdict', () => {
    let removed = 0,
      retainedCount = 0,
      uncertain = 0;
    for (const [start, count] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const)
      for (let i = 0; i < count; i++) {
        const b = day(congNgayDanSu(start, i));
        const stable = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0;
        const eligible =
          stable &&
          b.q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.THU &&
          [DiaChi.DAN, DiaChi.THAN].includes(b.q10.ngay.chiThangTaiGiuaNgay);
        const trade = dieuChinhKyKiepSatNgayThuNguonQ10(b, 'Q11:SECTION_51');
        const troops = dieuChinhKyKiepSatNgayThuNguonQ10(b, 'Q11:SECTION_20');
        const leaf = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
          (x) => x.chuHan === '劫煞',
        )!;
        const actual = eligible && leaf.ketQuaDieuKien === 'KHOP_DIEU_KIEN';
        expect(trade.duocBoRiengKyKiepSatQ11).toBe(actual);
        expect(troops.kyKiepSatVanGiuTheoQ10).toBe(actual);
        expect(trade.duocPhepBoKyKhac).toBe(false);
        expect(trade.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (actual) {
          removed++;
          retainedCount++;
        }
        if (!stable) {
          expect(trade.trangThaiNgay).toBe('THAY_DOI_THANG_TIET_KHONG_CHUNG_MINH_CA_NGAY');
          expect(trade.duocBoRiengKyKiepSatQ11).toBe(false);
          uncertain++;
        }
      }
    expect(removed).toBeGreaterThan(6);
    expect(retainedCount).toBe(removed);
    expect(uncertain).toBeGreaterThan(10);
  }, 30000);

  it('direct source tampering or false Q11 leaf is rejected; can never promote a date', () => {
    const b = day('2026-02-06');
    expect(() => dieuChinhKyKiepSatNgayThuNguonQ10(b, 'Q11:SECTION_00')).toThrow('Q10 Kiếp Sát');
    const forged = structuredClone(b);
    const leaf = forged.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
      (x) => x.chuHan === '劫煞',
    )!;
    Object.assign(leaf, { maYeuTo: 'NGUYET_SAT' });
    expect(() => dieuChinhKyKiepSatNgayThuNguonQ10(forged, 'Q11:SECTION_51')).toThrow(
      'Q10 Kiếp Sát',
    );
  });
});

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { CAP_NGAY_PC31_BAN_VIET } from '../sources/hiep-ky-q10-pho-chu';
import { doiChieuUngVienNguonPC29PC31TheoNgay } from './q10-pc29-pc31-source-candidates';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const zones = [zone, 'America/Los_Angeles', 'Pacific/Auckland'] as const;
const unknown = 'CHUA_DU_CHUNG_CU';
const negative = 'KHONG_KHOP_DIEU_KIEN';
const q10Day = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, factors, rules);

// Independent transcription of original Hán WYG_010-77a: eight MONTH/DAY
// tuples but exactly SIX distinct day CanChi. Original Việt printed p837
// omits ONLY 七月戊申. This list is NOT a calendar-annotation oracle.
const hanRows: readonly (readonly [string, ThienCan, DiaChi])[] = [
  ['二月甲戌', ThienCan.GIAP, DiaChi.TUAT],
  ['四月丙申', ThienCan.BINH, DiaChi.THAN],
  ['六月甲子', ThienCan.GIAP, DiaChi.TY],
  ['七月戊申', ThienCan.MAU, DiaChi.THAN],
  ['八月庚辰', ThienCan.CANH, DiaChi.THIN],
  ['九月辛夘', ThienCan.TAN, DiaChi.MAO],
  ['十月甲子', ThienCan.GIAP, DiaChi.TY],
  ['十二月甲子', ThienCan.GIAP, DiaChi.TY],
];

const hanDayPairsSix = ['甲戌', '丙申', '甲子', '戊申', '庚辰', '辛夘'] as const;

function candidateFromSource(date: string) {
  const day = tinhCanChiNgay(date);
  return hanRows.filter((r) => r[1] === day.can && r[2] === day.chi).map((r) => r[0]);
}

function sourceStatus(rows: readonly string[]) {
  return rows.length ? unknown : negative;
}

describe('Q10 PC31 eight original Hán vs seven Vietnamese: day-CanChi NECESSARY negative only', () => {
  it('independently pins exact Hán archive SHA + WYG folio, and original Việt omission seen on T1 PDF844', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const raw = bytes.toString('utf8');
    const folio = raw.slice(
      raw.indexOf('<pb:KR3g0051_WYG_010-77a>'),
      raw.indexOf('<pb:KR3g0051_WYG_010-77b>'),
    );
    const normalized = folio.replace(/[¶\s\u3000]/g, '');
    const transcribed = hanRows.map((r) => r[0]).join('');
    expect(normalized).toContain(transcribed + '徳合與赦願所㑹之辰諸事不忌');
    expect(normalized).toContain('凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日');
    expect(CAP_NGAY_PC31_BAN_VIET.map((r) => r.doiChieuHan)).toEqual(
      hanRows.filter((r) => r[0] !== '七月戊申').map((r) => r[0]),
    );
    // Human read from user scan: 7 months are 二/四/六/八/九/十/十二.
    expect(CAP_NGAY_PC31_BAN_VIET.map((r) => r.soThang)).toEqual([2, 4, 6, 8, 9, 10, 12]);
    expect(hanDayPairsSix).toHaveLength(6);
  });

  it('12 solar-month positions × 60 real CanChi days: 54 Hán and 55 Việt necessary-negatives each, no positive Ji', () => {
    for (const monthBranch of DIA_CHI_THEO_THU_TU) {
      let missingHan = 0,
        missingViet = 0,
        possibleHan = 0;
      const witnessed = new Set<string>();
      for (let offset = 0; offset < 60; offset++) {
        const date = congNgayDanSu('1949-10-01', offset);
        const cc = tinhCanChiNgay(date);
        const result = doiChieuUngVienNguonPC29PC31TheoNgay(date, monthBranch, cc.chi, false);
        const expected = candidateFromSource(date);
        const expectedViet = expected.filter((h) => h !== '七月戊申');
        expect(result.pc31.cacCapChiTrungCanChiNgay).toEqual(expected);
        expect(result.pc31.cacCapChiTrungCanChiNgayTrongCaHaiBan).toEqual(expectedViet);
        expect(result.pc31.ketQuaCanChiCanThietHan).toBe(sourceStatus(expected));
        expect(result.pc31.ketQuaCanChiCanThietViet).toBe(sourceStatus(expectedViet));
        expect(result.pc31.nguonCanChiHan).toBe('Q10:WYG_010-77a');
        expect(result.pc31.nguonCanChiViet).toBe('T1_Q10_IN837_PDF844');
        expect(result.pc31.phamViLoaiTru).toBe(
          'CHI_LOAI_TRU_CAN_CHI_NGOAI_DANH_SACH_PC31_KHONG_PHAI_PHEP_CAN_HOAC_PHO_CHU',
        );
        expect(result.pc31.duocBoTatCaKy).toBe(false);
        expect(result.duocKetLuanNgay).toBe(false);
        if (!expected.length) missingHan++;
        else {
          possibleHan++;
          for (const row of expected) witnessed.add(row);
        }
        if (!expectedViet.length) missingViet++;
        // 七月戊申 can be source-negative only for the printed Việt pair
        // list, NEVER for Hán or the unresolved bilingual exception.
        if (expected.includes('七月戊申')) {
          expect(result.pc31.ketQuaCanChiCanThietHan).toBe(unknown);
          expect(result.pc31.ketQuaCanChiCanThietViet).toBe(negative);
        }
      }
      expect(missingHan).toBe(54);
      expect(missingViet).toBe(55);
      expect(possibleHan).toBe(6);
      expect([...witnessed].sort()).toEqual(hanRows.map((r) => r[0]).sort());
    }
  });

  it('731 actual civil dates including leap year; day-only necessary-negative is invariant under solar month and Jie', () => {
    let excluded = 0,
      uncertain = 0,
      divergence = 0;
    for (const [start, length] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < length; i++) {
        const date = congNgayDanSu(start, i);
        const chi = tinhCanChiNgay(date).chi;
        const sourceMatches = candidateFromSource(date);
        const expectedViet = sourceMatches.filter((r) => r !== '七月戊申');
        for (const withJie of [false, true]) {
          const month = DIA_CHI_THEO_THU_TU[i % 12]!;
          const got = doiChieuUngVienNguonPC29PC31TheoNgay(date, month, chi, withJie);
          expect(got.pc31.ketQuaCanChiCanThietHan).toBe(sourceStatus(sourceMatches));
          expect(got.pc31.ketQuaCanChiCanThietViet).toBe(sourceStatus(expectedViet));
          expect(got.pc31.thangAm).toBe('CHUA_CO_CHUNG_CU_THANG_AM_VA_THANG_NHUAN');
          expect(got.pc31.ducHopXaNguyen).toBe('CHUA_CO_ORACLE_DONG_HOI');
          expect(got.pc31.duocBoTatCaKy).toBe(false);
        }
        if (sourceMatches.length) uncertain++;
        else excluded++;
        if (sourceMatches.length && !expectedViet.length) divergence++;
      }
    }
    expect(excluded + uncertain).toBe(731);
    expect(excluded).toBeGreaterThan(600);
    expect(uncertain).toBeGreaterThan(50);
    expect(divergence).toBeGreaterThan(5);
  });

  it('12 Jie month-changing days ×3 IANA: day-CanChi exclusion survives but no month- or day-verdict', () => {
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
    for (const tz of zones) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = q10Day(date, tz);
        const pc = b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc31;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(pc.ketQuaCanChiCanThietHan).toBe(sourceStatus(candidateFromSource(date)));
        expect(pc.ketQuaCanChiCanThietViet).toBe(
          sourceStatus(candidateFromSource(date).filter((x) => x !== '七月戊申')),
        );
        expect(pc.duocBoTatCaKy).toBe(false);
        expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
      }
    }
  }, 90000);

  it('29 date↔activity Q11 queries retain one factor pass/date alongside independent PC31 day-only check', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2028-02-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_72',
    );
    expect(spy).toHaveBeenCalledTimes(29);
    for (let i = 0; i < dates.length; i++) {
      const date = dates[i]!;
      const b = dual.theoViec!.chiTietChungCuTheoNgay[i]!;
      const chiNgay = tinhCanChiNgay(date).chi;
      // Q11 dual view owns its one factor calculation. The PC31 source-only
      // day predicate uses NO new factor pass or additional calendar service.
      const pc = doiChieuUngVienNguonPC29PC31TheoNgay(date, DiaChi.DAN, chiNgay, false).pc31;
      expect(b.mucNguon.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
      expect(pc.ketQuaCanChiCanThietHan).toBe(sourceStatus(candidateFromSource(date)));
      expect(pc.ketQuaCanChiCanThietViet).toBe(
        sourceStatus(candidateFromSource(date).filter((x) => x !== '七月戊申')),
      );
      expect(pc.duocBoTatCaKy).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(date);
    }
  }, 90000);

  it('fail-closed: neither source-negative nor candidate UNKNOWN may be forged into a PC31 Ji waiver', () => {
    for (const date of ['1949-10-01', '2026-11-29']) {
      const b = q10Day(date);
      const cc = lich.tinhCanChiNgay(date);
      const f = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: cc.can,
        chiNgay: cc.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, cc, f, lich)).not.toThrow();
      const pc = b.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc31;
      const attacks: readonly object[] = [
        { ketQuaCanChiCanThietHan: pc.ketQuaCanChiCanThietHan === negative ? unknown : negative },
        { ketQuaCanChiCanThietViet: pc.ketQuaCanChiCanThietViet === negative ? unknown : negative },
        { nguonCanChiHan: 'Q10:WYG_010-76b' },
        { nguonCanChiViet: 'HAN:WYG_010-77a' },
        { phamViLoaiTru: 'KET_LUAN_NGAY_DA_KHOA' },
        { duocBoTatCaKy: true },
        { cacCapChiTrungCanChiNgay: ['七月戊申'] },
        { saiKhacVietHan: 'DA_DONG_THUAN_8_CAP' },
      ];
      for (const attack of attacks) {
        const forged = structuredClone(b);
        Object.assign(forged.nguonSauKhoanConLaiQ10.ungVienPC29PC31.pc31, attack);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, cc, f, lich)).toThrow();
      }
    }
  });
});

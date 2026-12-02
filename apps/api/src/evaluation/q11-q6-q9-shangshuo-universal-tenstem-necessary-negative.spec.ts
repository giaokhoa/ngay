import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import {
  layBangThuongSocQ9GhimNguon,
  phuDinhThuongSocNgoaiMuoiCanNamQ6Q9,
  lapChungCuThuongSocQ6Q9TheoNgay,
} from './q11-q6-q9-shangshuo-original-source';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const FALSE = 'KHONG_KHOP_DIEU_KIEN';
const UNKNOWN = 'CHUA_DU_CHUNG_CU';
const get = (d: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, z, calendar, factors, rules);

// INDEPENDENT transcription from source Hán Q9 WYG_009-33a..33b,
// not from production table or Q6 factor algorithm.
const ORIGINAL_TEN = [
  [ThienCan.GIAP, ThienCan.QUY, DiaChi.HOI],
  [ThienCan.AT, ThienCan.KY, DiaChi.TI],
  [ThienCan.BINH, ThienCan.AT, DiaChi.HOI],
  [ThienCan.DINH, ThienCan.TAN, DiaChi.TI],
  [ThienCan.MAU, ThienCan.DINH, DiaChi.HOI],
  [ThienCan.KY, ThienCan.QUY, DiaChi.TI],
  [ThienCan.CANH, ThienCan.KY, DiaChi.HOI],
  [ThienCan.TAN, ThienCan.AT, DiaChi.TI],
  [ThienCan.NHAM, ThienCan.TAN, DiaChi.HOI],
  [ThienCan.QUY, ThienCan.DINH, DiaChi.TI],
] as const;

describe('D4 Q6/Q9 上朔: necessary-negative outside ALL TEN original year-stem day pairs, even Jan/Feb', () => {
  it('pins THREE original Hán archives, exact 10 Q9 target CanChi, Q6 年干 scope, unbounded Q11 §2 等日', () => {
    for (const [file, sha] of [
      ['009', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
      ['006', 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const bytes = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + file + '.txt'),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
      const han = bytes.toString('utf8');
      if (file === '009') {
        expect(han).toContain('上朔　　　　　　甲年癸亥　乙年己巳　丙年乙亥');
        expect(han).toContain('丁年辛巳　戊年丁亥　己年癸巳');
        expect(han).toContain('庚年己亥　辛年乙巳　壬年辛亥');
        expect(han).toContain('癸年丁巳');
      }
      if (file === '006') {
        expect(han).toContain('陽¶\n年以年干加寅順數至亥隂年以年干加丑順數至巳');
      }
      if (file === '011') {
        expect(han).toContain('上朔等日');
      }
    }
    expect(layNguyenVanHanMucQ11('Q11:SECTION_02')!.kyHan).toContain('上朔等日');
    expect(ORIGINAL_TEN).toHaveLength(10);
  });

  it('exhaustive 60 valid day CanChi × ALL 10 year stems: EXACTLY 10 unique target pairs, 50 impossible independent of year rollover', () => {
    const book = layBangThuongSocQ9GhimNguon();
    expect(Object.keys(book)).toHaveLength(10);
    expect(new Set(ORIGINAL_TEN.map(([, can, chi]) => can + '/' + chi)).size).toBe(10);
    let necessarilyFalse = 0,
      undecided = 0;
    for (let i = 0; i < 60; i++) {
      const pair = {
        can: THIEN_CAN_THEO_THU_TU[i % 10]!,
        chi: DIA_CHI_THEO_THU_TU[i % 12]!,
      };
      const independent = ORIGINAL_TEN.filter(([, c, b]) => c === pair.can && b === pair.chi);
      expect(independent).toHaveLength(independent.length === 0 ? 0 : 1);
      const actual = phuDinhThuongSocNgoaiMuoiCanNamQ6Q9(pair);
      expect(actual.soCanNamTrongBangGoc).toBe(10);
      expect(actual.canNamCoTheKhop).toBe(independent[0]?.[0] ?? null);
      expect(actual.ketQuaCanChiCanThiet).toBe(independent.length === 0 ? FALSE : UNKNOWN);
      expect(actual.duocQuyetDinhCanNamGoc).toBe(false);
      expect(actual.duocKetLuanMenhDeKyQ11Muc02).toBe(false);
      expect(actual.duocPhepPhoChu).toBe(false);
      expect(actual.duocKetLuanNgay).toBe(false);
      for (const [yearCan, c, b] of ORIGINAL_TEN) {
        expect(book[yearCan]).toEqual({ can: c, chi: b });
      }
      if (independent.length === 0) necessarilyFalse++;
      else undecided++;
    }
    expect(necessarilyFalse).toBe(50);
    expect(undecided).toBe(10);
  });

  it('12 solar-months ×60 CanChi: 600 strong negatives, 120 candidate-only UNKNOWN, no invented actual annual stem', () => {
    let falseCount = 0,
      unknownCount = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let n = 0; n < 60; n++) {
        const pair = {
          can: THIEN_CAN_THEO_THU_TU[n % 10]!,
          chi: DIA_CHI_THEO_THU_TU[n % 12]!,
        };
        const proof = phuDinhThuongSocNgoaiMuoiCanNamQ6Q9(pair);
        expect(proof.phamVi).toBe(
          'CHI_PHU_DINH_CAN_CHI_NGOAI_MUOI_CAN_NAM_Q9_KHONG_DINH_MOC_NAM_HAY_CHU_KY_Q11',
        );
        expect(proof).not.toHaveProperty('thangNguonChon');
        expect(proof).not.toHaveProperty('duocKetLuanQ11');
        expect(proof).not.toHaveProperty('ngayTot');
        expect(month).toBeDefined();
        if (proof.ketQuaCanChiCanThiet === FALSE) falseCount++;
        else unknownCount++;
      }
    }
    expect(falseCount).toBe(12 * 50);
    expect(unknownCount).toBe(12 * 10);
  });

  it('731 real 2026/leap2028 civil dates verify independent Q9 TEN-stem necessary-negative and ALL Jan/Feb original source UNKNOWN, no repeated 73-section kernels', () => {
    let negative = 0,
      candidate = 0,
      janFeb = 0;
    for (const [start, count] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < count; i++) {
        const civil = congNgayDanSu(start, i);
        const pair = tinhCanChiNgay(civil);
        // 731 independent Q9 mathematical day predicates need NO expensive
        // 73-section source kernel. Prevent running an extra 731 * 73
        // original Q11 checks in parallel with the FULL 16k+ suite.
        const independent = phuDinhThuongSocNgoaiMuoiCanNamQ6Q9(pair);
        expect(independent.canChiNgay).toEqual(pair);
        expect(independent.duocQuyetDinhCanNamGoc).toBe(false);
        expect(independent.duocKetLuanMenhDeKyQ11Muc02).toBe(false);
        expect(independent.duocPhepPhoChu).toBe(false);
        expect(independent.duocKetLuanNgay).toBe(false);
        if (civil.slice(5, 7) === '01' || civil.slice(5, 7) === '02') {
          janFeb++;
          // During the UNCERTAIN annual-stem epoch, verify the actual
          // ORIGINAL Q6/Q9 source certificate too, not just the helper:
          // only the single source object, NEVER all 73 book headings.
          const source = lapChungCuThuongSocQ6Q9TheoNgay(civil, zone, pair, calendar);
          expect(source.phuDinhNgoaiMuoiCanNam).toEqual(independent);
          expect(source.ketQuaDieuKien).toBe(UNKNOWN);
          expect(source.canNamTheoLapXuan).toBeNull();
          expect(source.canChiThuongSocTuBangQ9).toBeNull();
          expect(source.phuChuGocQ11Muc02).toBe(UNKNOWN);
          expect(source.duocPhepPhoChu).toBe(false);
          expect(source.duocKetLuanNgay).toBe(false);
        }
        if (independent.ketQuaCanChiCanThiet === FALSE) negative++;
        else candidate++;
      }
    }
    expect(negative + candidate).toBe(731);
    expect(negative).toBeGreaterThan(550);
    expect(candidate).toBeGreaterThan(75);
    expect(janFeb).toBe(59 + 60);
  }, 30_000);

  it('201 years ×3 IANA: January/February and exact Lap Xuan keep ORIGINAL epoch UNKNOWN despite universal necessary negatives', () => {
    let checked = 0,
      refuted = 0,
      candidate = 0;
    for (let year = 1900; year <= 2100; year++) {
      for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
        const lap = tinhNgayDanSuTaiMuiGio(calendar.tinhThoiDiemTietKhi(year, TietKhi.LAP_XUAN), z);
        for (const civil of [
          year + '-01-15',
          congNgayDanSu(lap, -1),
          lap,
          congNgayDanSu(lap, 1),
          year + '-02-20',
        ]) {
          const pair = calendar.tinhCanChiNgay(civil);
          const actual = lapChungCuThuongSocQ6Q9TheoNgay(civil, z, pair, calendar);
          const possible = phuDinhThuongSocNgoaiMuoiCanNamQ6Q9(pair);
          expect(actual.phuDinhNgoaiMuoiCanNam).toEqual(possible);
          expect(actual.ketQuaDieuKien).toBe(UNKNOWN);
          expect(actual.phuChuGocQ11Muc02).toBe(UNKNOWN);
          expect(actual.duocKetLuanNgay).toBe(false);
          if (possible.ketQuaCanChiCanThiet === FALSE) refuted++;
          else candidate++;
          checked++;
        }
      }
    }
    expect(checked).toBe(201 * 3 * 5);
    expect(refuted).toBeGreaterThan(2400);
    expect(candidate).toBeGreaterThan(300);
  }, 120_000);

  it('29 same-date source queries perform ONE factor pass; candidate/negative cannot become a Q11 §2 day Ji', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    for (let i = 0; i < 29; i++) {
      const civil = congNgayDanSu('2028-02-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(civil, zone, calendar, { tinh: spy }, rules);
      expect(b.thuongSocQ6Q9.ketQuaDieuKien).toBe(UNKNOWN);
      expect(b.thuongSocQ6Q9.phuDinhNgoaiMuoiCanNam.ketQuaCanChiCanThiet).not.toBe(
        'KHOP_DIEU_KIEN',
      );
      expect(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 60_000);

  it('integrity gate rejects changing the 10-stem necessary negative even if original Jan/Feb UNKNOWN is preserved', () => {
    for (const civil of ['2026-01-01', '2026-02-04', '2026-06-20', '2028-02-29']) {
      const b = get(civil);
      const pair = calendar.tinhCanChiNgay(civil);
      const snapshot = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, snapshot, calendar)).not.toThrow();
      const original = b.thuongSocQ6Q9.phuDinhNgoaiMuoiCanNam;
      const bad = [
        { soCanNamTrongBangGoc: 9 },
        { chuHan: '上元' },
        { canNamCoTheKhop: original.canNamCoTheKhop === ThienCan.GIAP ? null : ThienCan.GIAP },
        { ketQuaCanChiCanThiet: original.ketQuaCanChiCanThiet === UNKNOWN ? FALSE : UNKNOWN },
        { duocQuyetDinhCanNamGoc: true },
        { duocKetLuanMenhDeKyQ11Muc02: true },
        { duocPhepPhoChu: true },
        { duocKetLuanNgay: true },
        { phamVi: 'DA_GAN_DUOC_CAN_NAM_GOC' },
      ];
      for (const mutation of bad) {
        const forged = structuredClone(b);
        Object.assign(forged.thuongSocQ6Q9.phuDinhNgoaiMuoiCanNam, mutation);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, snapshot, calendar)).toThrow();
      }
    }
  }, 30_000);
});

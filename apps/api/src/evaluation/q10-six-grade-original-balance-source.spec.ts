import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DungSuService } from '../activities/activities.service';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  LOI_DAN_SAU_DANG_Q10_HAN,
  lapChungCuSauDangNguonQ10,
  type NghiaChuNguonQ10,
} from './q10-six-grade-original-balance-source';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const date = (day: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, zone, calendar, factors, rules);
const upper = 'TU_NEN_KHONG_TU_KY';
const both = 'TU_NEN_LAN_TU_KY';
const lower = 'TU_KY_KHONG_TU_NEN';
const allJi = 'MOI_VIEC_DEU_KY';
const unknownWithoutDe = 'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC';

describe('D4 Q10 source-only SIX grades WYG_010-33b..34a: not an actual day-tier oracle', () => {
  it('verifies the immutable Q10 Hán archive SHA and the EXACT cross-folio six-grade paragraph, preserving glyph variants', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const archive = bytes.toString('utf8');
    expect(archive).toContain('<pb:KR3g0051_WYG_010-33b>');
    expect(archive).toContain('<pb:KR3g0051_WYG_010-34a>');
    expect(archive).toContain('無庸分别外餘分為六等');
    expect(archive).toContain('最下凶叠大凶遇德仍諸事皆忌');
    const archiveText = archive.replace(/<pb:[^>]+>/g, '').replace(/[\s¶\u3000]/g, '');
    expect(archiveText).toContain(LOI_DAN_SAU_DANG_Q10_HAN);
    const witness = lapChungCuSauDangNguonQ10();
    expect(witness.maNguon).toBe('Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a');
    expect(witness.trangHan).toEqual(['33b', '34a']);
    expect(witness.ngoaiPhamViNguonHan).toBe('除建破等日條例簡易及專忌之日無庸分别');
    expect(witness.cauKhungSauDangHan).toBe('餘分為六等');
    // The original Hán DOES NOT give a universally applicable numeric
    // ranking/score to map any real calendar date to one of six grades.
    expect(witness).not.toHaveProperty('diemCatHung');
    expect(witness).not.toHaveProperty('heSoSao');
    expect(witness).not.toHaveProperty('ngayTot');
    expect(witness).not.toHaveProperty('maMucNguonVietQ10GiongHetSauDang');
  });

  it('six original sections appear EXACTLY once, in original book order, with lexical substrings/positions inside source', () => {
    const certificate = lapChungCuSauDangNguonQ10();
    expect(certificate.cauNguonNghiepVu).toHaveLength(6);
    expect(certificate.cauNguonNghiepVu.map((r) => r.bac)).toEqual([
      'THUONG_GI_THANG_HUNG',
      'THUONG_THU_GI_DU_SUC_CHONG_HUNG',
      'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG',
      'TRUNG_THU_HUNG_THANG_GI',
      'HA_HUNG_LAI_GAP_HUNG',
      'HA_NHAT_HUNG_CHONG_DAI_HUNG',
    ]);
    let prior = certificate.ngoaiPhamViNguonHan.length + 1 + certificate.cauKhungSauDangHan.length;
    for (const row of certificate.cauNguonNghiepVu) {
      expect(row.viTriTrongNguonHan).toBe(prior);
      expect(LOI_DAN_SAU_DANG_Q10_HAN.slice(prior, prior + row.chuHanChinhXac.length)).toBe(
        row.chuHanChinhXac,
      );
      expect(LOI_DAN_SAU_DANG_Q10_HAN.split(row.chuHanChinhXac)).toHaveLength(2);
      expect(row.phamVi).toBe('CHI_GIAI_NGHIA_CHU_NGUON_Q10_KHONG_LUAN_NGAY');
      expect(row.duocPhepGanDangChoNgay).toBe(false);
      expect(row.duocPhepPhoChu).toBe(false);
      prior += row.chuHanChinhXac.length;
    }
    expect(prior).toBe(LOI_DAN_SAU_DANG_Q10_HAN.length);
  });

  it('exact six-grade × two virtue ORIGINAL meaning matrix: do not count stars or erase the distinctions “both Yi/Ji” vs “all Ji”', () => {
    const original = lapChungCuSauDangNguonQ10().cauNguonNghiepVu;
    const expected: readonly (readonly [NghiaChuNguonQ10, NghiaChuNguonQ10])[] = [
      [upper, upper],
      [upper, both],
      [upper, lower],
      [both, lower],
      [lower, allJi],
      [allJi, unknownWithoutDe],
    ];
    expect(original.map((r) => [r.khiGapDuc, r.khiKhongGapDuc])).toEqual(expected);
    // Distinguish the explicit "遇德" and "不遇" book branches, not
    // fabricated claims about actual solar-month virtue.
    for (const [i, row] of original.entries()) {
      if (i > 0) expect(row.chuHanChinhXac).toContain('遇德');
      if (i >= 1 && i <= 4) expect(row.chuHanChinhXac).toContain('不遇');
      if (i === 0 || i === 5) expect(row.chuHanChinhXac).not.toContain('不遇');
    }
    expect(original[5]!.khiKhongGapDuc).toBe(unknownWithoutDe);
    // An absent explicit 不遇 clause MUST NOT be silently "completed".
    expect(original[5]!.chuHanChinhXac).toBe('最下凶叠大凶遇德仍諸事皆忌');
    expect(original[4]!.chuHanChinhXac).toContain('不遇諸事皆忌');
    expect(original[1]!.chuHanChinhXac).toContain('不遇從宜亦從忌');
    expect(original[3]!.chuHanChinhXac).toContain('遇德始相抵從宜亦從忌');
  });

  it('all 12 conditional source table cells remain NON executable without source proof of the DAY grade, virtue, special taboo and per-action balance', () => {
    const original = lapChungCuSauDangNguonQ10();
    expect(original.ketQuaPhanDangTrongNgay).toBe('CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG');
    expect(original.ketQuaDucNgayTheoNguon).toBe('CHUA_CO_ORACLE_DUC_AP_DUNG_CHO_SAU_DANG');
    expect(original.chuaKhoaNgoaiLeTheoViec).toBe(true);
    expect(original.duocPhepPhoChu).toBe(false);
    expect(original.duocKetLuanNgay).toBe(false);
    for (const source of original.cauNguonNghiepVu) {
      expect(source.duocPhepGanDangChoNgay).toBe(false);
      expect(source.duocPhepPhoChu).toBe(false);
      expect(source.chuHanChinhXac).not.toContain('日柱');
    }
    // The special Jian/Po/專忌 exclusions are part of the book grammar
    // and an unresolved day-specific prerequisite, not a zero score.
    expect(original.ngoaiPhamViNguonHan).toContain('建破');
    expect(original.ngoaiPhamViNguonHan).toContain('專忌');
  });

  it('same immutable six-grade ORIGINAL source ledger is part of PC01 for real 2026 and leap-2028 source days, NEVER a date verdict', () => {
    let witnessed = 0;
    for (const [start, count] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < count; i++) {
        const b = date(congNgayDanSu(start, i));
        const ledger = b.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon;
        expect(ledger).toEqual(lapChungCuSauDangNguonQ10());
        expect(ledger.ketQuaPhanDangTrongNgay).toBe('CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG');
        expect(ledger.duocPhepPhoChu).toBe(false);
        expect(ledger.duocKetLuanNgay).toBe(false);
        expect(b.nguonSauKhoanConLaiQ10.pc01.daKhoaPhepCanCuoi).toBe(false);
        expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        witnessed++;
      }
    }
    expect(witnessed).toBe(731);
  }, 120_000);

  it('single shared source-day kernel: 29 date→work and work→dates Q11 queries do not gain a Q10 grade oracle or second factor pass', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    let total = 0;
    for (let i = 0; i < 29; i++) {
      const b = lapBoChungCuNguonQ10Q11TheoNgay(
        congNgayDanSu('2026-11-01', i),
        'Asia/Ho_Chi_Minh',
        calendar,
        { tinh: spy },
        rules,
      );
      expect(b.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.cauNguonNghiepVu).toHaveLength(6);
      expect(b.q11.theoMuc).toHaveLength(73);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.nguonSauKhoanConLaiQ10.pc01.daKhoaPhepCanCuoi).toBe(false);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
      total++;
    }
    expect(spy).toHaveBeenCalledTimes(total);
    expect(total).toBe(29);
  }, 60_000);

  it('mutating any original Q10 grade/exclusion/virtue/result or BOTH per-use flags and source table fails the existing PC01 integrity gate', () => {
    for (const day of ['2026-02-04', '2026-11-29', '2028-02-29']) {
      const b = date(day);
      const pair = calendar.tinhCanChiNgay(day);
      const snapshot = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, snapshot, calendar)).not.toThrow();
      for (const change of [
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
            cauKhungSauDangHan: '餘分為七等',
          }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
            ketQuaPhanDangTrongNgay: 'THUONG_GI_THANG_HUNG',
          }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
            ketQuaDucNgayTheoNguon: 'DA_GAP_DUC',
          }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, { duocPhepPhoChu: true }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
            chuaKhoaNgoaiLeTheoViec: false,
          }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
            ngoaiPhamViNguonHan: '除專忌之日',
          }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.cauNguonNghiepVu[4]!, {
            khiKhongGapDuc: upper,
          }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.cauNguonNghiepVu[5]!, {
            khiKhongGapDuc: allJi,
          }),
        (x: typeof b) =>
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.cauNguonNghiepVu[2]!, {
            duocPhepGanDangChoNgay: true,
          }),
        (x: typeof b) => {
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
            duocKetLuanNgay: true,
          });
          Object.assign(x.nguonSauKhoanConLaiQ10.pc01, { daKhoaPhepCanCuoi: true });
        },
      ]) {
        const forged = structuredClone(b);
        change(forged);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, snapshot, calendar)).toThrow();
      }
    }
  }, 30_000);
});

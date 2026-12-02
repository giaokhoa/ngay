import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc, THAP_NHI_TRUC_THEO_THU_TU } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapChungCuNgayKhaiPC27 } from './q10-calendar-evidence';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  doiChieuLoaiTruKienPhaSauDangQ10,
  lapChungCuSauDangNguonQ10,
} from './q10-six-grade-original-balance-source';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const UNKNOWN = 'CHUA_DU_CHUNG_CU';
const EXCLUDED = 'DA_CHUNG_MINH_NGOAI_SAU_DANG_DO_KIEN_PHA';

describe('D4 original Q10 six-grade: Q4 建/破 exclusion is proof-only, never a grade or an annotated Ji', () => {
  it('pins EXACT archived Hán Q10 commentary SHA, folio and original exclusions; no manufactured Vietnamese translation', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const han = bytes.toString('utf8');
    expect(han).toContain('<pb:KR3g0051_WYG_010-33b>');
    expect(han).toContain('<pb:KR3g0051_WYG_010-34a>');
    const source = han.replace(/<pb:[^>]+>/g, '').replace(/[\s¶\u3000]/g, '');
    expect(source).toContain('今㕘互較量除建破等日條例簡易及專忌之日無庸分别外餘分為六等');
    expect(lapChungCuSauDangNguonQ10().ngoaiPhamViNguonHan).toBe(
      '除建破等日條例簡易及專忌之日無庸分别',
    );
  });

  it('12 Q4 months ×12 day branches: only exact 建/破 yield a stable-day exclusion, never any other Q4 officer', () => {
    let excluded = 0;
    let unresolved = 0;
    for (let month = 0; month < 12; month++) {
      for (let day = 0; day < 12; day++) {
        const officer = THAP_NHI_TRUC_THEO_THU_TU[(day - month + 12) % 12]!;
        const proof = doiChieuLoaiTruKienPhaSauDangQ10(
          DIA_CHI_THEO_THU_TU[month]!,
          DIA_CHI_THEO_THU_TU[day]!,
          officer,
          false,
        );
        const shouldExclude = day === month || day === (month + 6) % 12;
        expect(proof.ketQuaLoaiTru).toBe(shouldExclude ? EXCLUDED : UNKNOWN);
        expect(proof.trucTaiGiuaNgay).toBe(officer);
        expect(proof.vanConCacTruongHopEtcVaChuyenKy).toBe(true);
        expect(proof.duocPhepGanDangChoNgay).toBe(false);
        expect(proof.duocPhepPhoChu).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (shouldExclude) excluded++;
        else unresolved++;
      }
    }
    expect([excluded, unresolved]).toEqual([24, 120]);
    expect(
      doiChieuLoaiTruKienPhaSauDangQ10(DiaChi.TY, DiaChi.TY, ThapNhiTruc.KIEN, false).ketQuaLoaiTru,
    ).toBe(EXCLUDED);
    expect(
      doiChieuLoaiTruKienPhaSauDangQ10(DiaChi.TY, DiaChi.NGO, ThapNhiTruc.PHA, false).ketQuaLoaiTru,
    ).toBe(EXCLUDED);
  });

  it('all 144 exact Kiến/Phá/other positions on changing-month Jie remain UNKNOWN; no noon full-day proof', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (const day of DIA_CHI_THEO_THU_TU) {
        const monthIndex = DIA_CHI_THEO_THU_TU.indexOf(month);
        const dayIndex = DIA_CHI_THEO_THU_TU.indexOf(day);
        const officer = THAP_NHI_TRUC_THEO_THU_TU[(dayIndex - monthIndex + 12) % 12]!;
        const result = doiChieuLoaiTruKienPhaSauDangQ10(month, day, officer, true);
        expect(result.ketQuaLoaiTru).toBe(UNKNOWN);
        expect(result.coGiaoTietDoiChiThang).toBe(true);
      }
    }
  });

  it('rejects forged Trực incompatible with independent Q4 month/day-branch formula', () => {
    expect(() =>
      doiChieuLoaiTruKienPhaSauDangQ10(DiaChi.DAN, DiaChi.DAN, ThapNhiTruc.PHA, false),
    ).toThrow('Trực ngày');
    expect(() =>
      doiChieuLoaiTruKienPhaSauDangQ10(DiaChi.DAN, DiaChi.THAN, ThapNhiTruc.KIEN, true),
    ).toThrow('Trực ngày');
  });

  it('731 real 2026 + leap-2028 calendar dates: Q4 stable-day exclusions, never six-grade membership or day selection', () => {
    let excluded = 0,
      unknown = 0,
      jie = 0;
    for (const [start, total] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < total; i++) {
        const date = congNgayDanSu(start, i);
        const fact = lapChungCuNgayKhaiPC27(date, zone, calendar);
        const proof = doiChieuLoaiTruKienPhaSauDangQ10(
          fact.chiThangTaiGiuaNgay,
          fact.chiNgay,
          fact.trucTaiGiuaNgay,
          fact.tietKhiDoiChiThangTrongNgay.length > 0,
        );
        const crosses = fact.tietKhiDoiChiThangTrongNgay.length > 0;
        if (crosses) jie++;
        const isKienPha = [ThapNhiTruc.KIEN, ThapNhiTruc.PHA].includes(fact.trucTaiGiuaNgay);
        expect(proof.ketQuaLoaiTru).toBe(!crosses && isKienPha ? EXCLUDED : UNKNOWN);
        if (proof.ketQuaLoaiTru === EXCLUDED) excluded++;
        else unknown++;
        expect(proof.duocKetLuanNgay).toBe(false);
      }
    }
    expect(excluded).toBeGreaterThan(95);
    expect(unknown).toBeGreaterThan(500);
    expect(jie).toBeGreaterThan(15);
    expect(excluded + unknown).toBe(731);
  }, 90_000);

  it('29 actual two-way Q10/Q11 source days: one factor calculation each; PC01 only adds exclusion witness', () => {
    const spy = vi.fn((args: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(args));
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2026-11-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, { tinh: spy }, rules);
      const fact = b.q10.ngay;
      const proof = b.nguonSauKhoanConLaiQ10.pc01.loaiTruSauDangKienPha;
      expect(proof).toEqual(
        doiChieuLoaiTruKienPhaSauDangQ10(
          fact.chiThangTaiGiuaNgay,
          fact.chiNgay,
          fact.trucTaiGiuaNgay,
          fact.tietKhiDoiChiThangTrongNgay.length > 0,
        ),
      );
      expect(b.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.ketQuaPhanDangTrongNgay).toBe(
        'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG',
      );
      expect(b.nguonSauKhoanConLaiQ10.pc01.daKhoaPhepCanCuoi).toBe(false);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 90_000);

  it('PC01 original-source gate rejects forging no-exclusion, Ji/day permission or false year/midday officer', () => {
    const sample = ['2026-02-04', '2026-11-29', '2028-02-29'];
    for (const date of sample) {
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);
      const pair = calendar.tinhCanChiNgay(date);
      const snapshot = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, snapshot, calendar)).not.toThrow();
      for (const fake of [
        { ketQuaLoaiTru: EXCLUDED },
        { ketQuaLoaiTru: UNKNOWN },
        {
          coGiaoTietDoiChiThang:
            !b.nguonSauKhoanConLaiQ10.pc01.loaiTruSauDangKienPha.coGiaoTietDoiChiThang,
        },
        { trucTaiGiuaNgay: ThapNhiTruc.BE },
        { vanConCacTruongHopEtcVaChuyenKy: false },
        { duocPhepPhoChu: true },
        { duocPhepGanDangChoNgay: true },
        { duocKetLuanNgay: true },
      ]) {
        const altered = structuredClone(b);
        Object.assign(altered.nguonSauKhoanConLaiQ10.pc01.loaiTruSauDangKienPha, fake);
        const unchanged =
          JSON.stringify(altered.nguonSauKhoanConLaiQ10.pc01.loaiTruSauDangKienPha) ===
          JSON.stringify(b.nguonSauKhoanConLaiQ10.pc01.loaiTruSauDangKienPha);
        if (!unchanged) {
          expect(() => kiemTraTinhNhatQuanNguonQ10Q11(altered, pair, snapshot, calendar)).toThrow();
        }
      }
    }
  }, 90_000);
});

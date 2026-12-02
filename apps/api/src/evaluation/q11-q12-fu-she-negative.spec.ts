import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { doiChieuHaiXaNguonQ12 } from '../calendar/q12-two-she-source-proof';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import {
  phuDinhPhucXaNgoaiKhoangNguonQ12,
  ngayCanhThuBaTinhTuHaChiNguonQ12,
} from './q11-q12-fu-she-negative';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factors, rules);
const negative = 'KHONG_KHOP_DIEU_KIEN';
const unknown = 'CHUA_DU_CHUNG_CU';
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

describe('Q12 source-only FU/SHE overinclusive nonmatching window for Q11 §33 伏社 Ji', () => {
  it('rechecks pinned Q12 WYG_012-10b ORIGINAL sha and exact Fu/She prescriptions; no positive dates', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_012.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb',
    );
    const raw = bytes.toString('utf8');
    expect(raw).toContain('<pb:KR3g0051_WYG_012-10b>');
    expect(raw).toContain('二社¶\n　歴例曰二分前後近戊為社');
    expect(raw).toContain('三伏¶\n　夏至後三庚為初伏四庚為中伏立秋後初庚為末¶');
    expect(raw).toContain('伏如庚日夏至即為初庚庚日立秋即為末伏');
    const twin = doiChieuHaiXaNguonQ12(2026, tz, solar);
    expect(twin.haiXa[0]!.cacNgayMauGanNhat).toEqual(['2026-03-15', '2026-03-25']);
    expect(twin.haiXa[0]!.doiChieuLichHienTai).toBe('CHUA_KET_LUAN_KHI_HAI_NGAY_GAN_NHU_NHAU');
    const around = phuDinhPhucXaNgoaiKhoangNguonQ12('2026-03-20', tz, lich);
    expect(around.canNgay).not.toBe(ThienCan.MAU);
    expect(around.trongMotKhoangCoTheXa).toBe(true);
    expect(around.ketQuaDieuKien).toBe(negative);
    expect(around).not.toHaveProperty('ngayXaDuocChon');
    expect(around.duocKetLuanNgay).toBe(false);
  });

  it('hard-coded noncandidate winter dates FALSE, mid-summer/equinox dates UNKNOWN (no Ji TRUE)', () => {
    for (const [day, expected] of [
      ['2026-01-01', negative],
      ['2026-01-25', negative],
      ['2026-01-27', negative], // Tân, no Mậu She, and outside Fu
      ['2026-02-04', negative], // Kỷ: both Hán and Vietnamese She require Mậu
      ['2026-02-12', negative], // Đinh, not Mậu She
      ['2026-02-13', negative], // outside source regions
      ['2026-02-28', negative],
      ['2026-03-15', unknown],
      ['2026-03-20', negative], // Quý equinox amidst Mậu tie, NOT Mậu
      ['2026-03-25', unknown],
      ['2026-05-01', negative],
      ['2026-07-20', unknown],
      ['2026-08-07', unknown],
      ['2026-09-21', unknown],
      ['2026-09-23', unknown],
      ['2026-10-01', unknown],
      ['2026-11-29', negative],
      ['2026-12-31', negative],
    ] as const) {
      const p = phuDinhPhucXaNgoaiKhoangNguonQ12(day, tz, lich);
      expect(p.ketQuaDieuKien).toBe(expected);
      expect(p.phamVi).toBe('CHI_PHU_DINH_NGOAI_MOI_KHOANG_Q12_KHONG_XAC_NHAN_NGAY_PHUC_XA');
      const b = bundle(day);
      expect(b.phuDinhPhucXaQ12).toEqual(p);
      expect(b.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(
        expected,
      );
      expect(b.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
    }
  });

  it('overinclusive windows contain every Q12 Fu named Canh and all equinox near-Mau source candidates across years/zones', () => {
    for (const year of [2000, 2001, 2020, 2026, 2027, 2030]) {
      for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
        const p = phuDinhPhucXaNgoaiKhoangNguonQ12(year + '-11-29', zone, lich);
        const fu = lich.tinhCacNgayPhucXa(year, zone);
        const twoShe = doiChieuHaiXaNguonQ12(year, zone, solar);
        for (const date of [fu.soPhuc, fu.trungPhuc, fu.matPhuc]) {
          expect(soSanhNgayDanSu(p.khoangCoThePhuc.tuNgay, date)).toBeLessThanOrEqual(0);
          expect(soSanhNgayDanSu(date, p.khoangCoThePhuc.denNgay)).toBeLessThanOrEqual(0);
        }
        for (const [index, she] of twoShe.haiXa.entries()) {
          const interval = index === 0 ? p.khoangCoTheXuanXa : p.khoangCoTheThuXa;
          for (const date of she.cacNgayMauGanNhat) {
            expect(soSanhNgayDanSu(interval.tuNgay, date)).toBeLessThanOrEqual(0);
            expect(soSanhNgayDanSu(date, interval.denNgay)).toBeLessThanOrEqual(0);
          }
        }
      }
    }
  });

  it('365 genuine dates and twelve Jie×3 IANA: never a positive Ji, no extra factor pass, source day UNKNOWN within windows', () => {
    let neg = 0,
      unclear = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const proof = b.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!;
      expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(b.phuDinhPhucXaQ12.ketQuaDieuKien);
      expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      if (b.phuDinhPhucXaQ12.ketQuaDieuKien === negative) neg++;
      else unclear++;
    }
    expect(neg).toBeGreaterThan(150);
    // Canonical Q12 third-Geng FU start now excludes ~20 early-summer
    // pre-FU days; the old overly broad >100 expectation was invalid.
    expect(unclear).toBeGreaterThan(70);
    expect(unclear).toBeLessThan(100);
    expect(neg).toBeGreaterThan(200);
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(
          b.phuDinhPhucXaQ12.ketQuaDieuKien,
        );
        expect(b.phuDinhPhucXaQ12.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      }
    }
  }, 90000);

  it('original Hán Q12 main 二分 rule and the Vietnamese EDITORIAL Lập alternative stay separate, never silent correction', () => {
    // Main original text and its SHA are source-verified above; the
    // translator/editor's separate parenthesis is transcribed directly
    // from the uploaded Vietnamese PDF877 (printed p870), NOT Hán.
    const originalHan = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_012.txt'),
      'utf8',
    );
    expect(originalHan).toContain('二社¶\n　歴例曰二分前後近戊為社');
    expect(originalHan).not.toContain('日立春');
    const vietPageAnnotatedContent = [
      'Hai xã',
      'trước sau hai phân (Xuân phân, Thu phân) gần ngày Mậu là Xã',
      'Có chú thích của Thiên Chủ',
      'Ngày Mậu trước sau ngày Lập Xuân năm ngày là Xuân Xã',
      'ngày Mậu sau ngày Lập Thu năm ngày gọi là Thu Xã',
      'Cần khảo cứu thêm ND',
    ] as const;
    expect(vietPageAnnotatedContent).toHaveLength(6);
    const proof = phuDinhPhucXaNgoaiKhoangNguonQ12('2026-02-03', tz, lich);
    expect(proof.nguonChuThichViet).toBe('T1_Q12_870_PDF877_CHU_THICH_THIEN_CHU');
    expect(proof.tinhTrangChuThichHaiXa).toBe('CHU_THICH_VIET_KHAC_CHINH_VAN_HAN_CHUA_PHAN_XU');
    expect(proof.canNgay).toBe(ThienCan.MAU);
    expect(proof.ketQuaDieuKien).toBe(unknown);
    expect(proof.duocKetLuanNgay).toBe(false);
    expect(proof).not.toHaveProperty('ngayXaDuocChon');
    expect(proof).not.toHaveProperty('xacNhanNgayXa');
  });

  it('do NOT falsely certify source-NEGATIVE around Lập Xuân despite being outside Xuân Phân main window; 3 IANA zones', () => {
    let novelUnknown = 0;
    for (const year of [1900, 1949, 2000, 2001, 2021, 2023, 2026, 2028, 2030, 2099, 2100]) {
      for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
        const l = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, TietKhi.LAP_XUAN), zone);
        const r = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, TietKhi.LAP_THU), zone);
        const eq = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, TietKhi.XUAN_PHAN), zone);
        const proof = phuDinhPhucXaNgoaiKhoangNguonQ12(year + '-11-29', zone, lich);
        expect(proof.khoangChuThichVietXuanXaGanLapXuan).toEqual({
          tuNgay: congNgayDanSu(l, -8),
          denNgay: congNgayDanSu(l, 8),
        });
        expect(proof.khoangChuThichVietThuXaGanLapThu).toEqual({
          tuNgay: congNgayDanSu(r, -8),
          denNgay: congNgayDanSu(r, 8),
        });
        for (let offset = -8; offset <= 8; offset++) {
          const date = congNgayDanSu(l, offset);
          // The main Hán equinox region does not cover dates around Lập Xuân.
          expect(soSanhNgayDanSu(date, congNgayDanSu(eq, -8))).toBeLessThan(0);
          const onDay = phuDinhPhucXaNgoaiKhoangNguonQ12(date, zone, lich);
          const expected =
            onDay.trongKhoangCoThePhuc || tinhCanChiNgay(date).can === ThienCan.MAU
              ? unknown
              : negative;
          expect(onDay.ketQuaDieuKien).toBe(expected);
          expect(onDay.duocKetLuanNgay).toBe(false);
          if (expected === unknown) novelUnknown++;
        }
        // Even if the annotation's "five days" means 5th-Wu after
        // Lập Xuân / Lập Thu rather than ±5 civil days, the existing
        // ±8 equinox window envelops BOTH legacy fifth-Wu candidates.
        const legacy = lich.tinhCacNgayPhucXa(year, zone);
        expect(soSanhNgayDanSu(proof.khoangCoTheXuanXa.tuNgay, legacy.xuanXa)).toBeLessThanOrEqual(
          0,
        );
        expect(soSanhNgayDanSu(legacy.xuanXa, proof.khoangCoTheXuanXa.denNgay)).toBeLessThanOrEqual(
          0,
        );
        expect(soSanhNgayDanSu(proof.khoangCoTheThuXa.tuNgay, legacy.thuXa)).toBeLessThanOrEqual(0);
        expect(soSanhNgayDanSu(legacy.thuXa, proof.khoangCoTheThuXa.denNgay)).toBeLessThanOrEqual(
          0,
        );
      }
    }
    expect(novelUnknown).toBeGreaterThan(0);
    expect(novelUnknown).toBeLessThan(11 * 3 * 17);
  }, 30000);

  it('2026 and leap 2028 every real civil date: four distinct uncertainty guards only, never true Ji / day decision', () => {
    let annotationOnly = 0;
    let confirmedOutside = 0;
    for (const [start, n] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < n; i++) {
        const day = congNgayDanSu(start, i);
        const p = phuDinhPhucXaNgoaiKhoangNguonQ12(day, tz, lich);
        const inside = (window: { tuNgay: string; denNgay: string }) =>
          soSanhNgayDanSu(window.tuNgay, day) <= 0 && soSanhNgayDanSu(day, window.denNgay) <= 0;
        const legacyThree = [p.khoangCoThePhuc, p.khoangCoTheXuanXa, p.khoangCoTheThuXa];
        const annotated = [
          p.khoangChuThichVietXuanXaGanLapXuan,
          p.khoangChuThichVietThuXaGanLapThu,
        ];
        const shouldBeUnknown =
          inside(p.khoangCoThePhuc) ||
          (tinhCanChiNgay(day).can === ThienCan.MAU &&
            [...legacyThree.slice(1), ...annotated].some(inside));
        expect(p.ketQuaDieuKien).toBe(shouldBeUnknown ? unknown : negative);
        expect(p.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(p.duocKetLuanNgay).toBe(false);
        if (annotated.some(inside) && !legacyThree.some(inside)) annotationOnly++;
        if (!shouldBeUnknown) confirmedOutside++;
      }
    }
    expect(annotationOnly).toBeGreaterThan(25);
    expect(confirmedOutside).toBeGreaterThan(300);
  }, 30000);

  it('29 February day→§33 full-source certificates reuse exact note guard and ONE factor pass, no full-day Ji claim', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-02-01', i));
    const spy = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(input));
    const dual = traChungCuHaiChieuQ11(
      dates,
      tz,
      {
        lich,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      'Q11:SECTION_33',
    );
    expect(spy).toHaveBeenCalledTimes(29);
    let undecided = 0;
    for (const [i, date] of dates.entries()) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const one = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const direct = phuDinhPhucXaNgoaiKhoangNguonQ12(date, tz, lich);
      expect(cert).toBe(one.chungNhanTronMenhDeNguon);
      expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(direct.ketQuaDieuKien);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(date);
      if (direct.ketQuaDieuKien === unknown) undecided++;
    }
    // Near Lập Xuân, the She uncertainty now survives only exact Mậu
    // stem days. The overinclusive Fu summer window remains untouched.
    expect(undecided).toBeGreaterThan(0);
    expect(undecided).toBeLessThan(5);
  }, 45000);

  it('29 day→work / work→dates share EXACT same source certificate, one factor pass/day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(input));
    const bi = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_33',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const cert = bi.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(bi.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(cert);
      expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(negative);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(bi.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 45000);

  it('Q12 both original Hán/Việt She variants REQUIRE Mậu, but ambiguity of WHICH Mậu and Fu duration remains', () => {
    const samples = [
      ['2026-02-03', ThienCan.MAU, unknown],
      ['2026-02-04', ThienCan.KY, negative],
      ['2026-03-15', ThienCan.MAU, unknown],
      ['2026-03-20', ThienCan.QUY, negative],
      ['2026-03-25', ThienCan.MAU, unknown],
      ['2026-07-20', tinhCanChiNgay('2026-07-20').can, unknown],
      ['2026-09-21', ThienCan.MAU, unknown],
      ['2026-09-23', ThienCan.CANH, unknown], // Fu broad summer envelope overrides She stem.
      ['2026-11-29', tinhCanChiNgay('2026-11-29').can, negative],
    ] as const;
    let extraNegative = 0;
    for (const [date, stem, answer] of samples) {
      const p = phuDinhPhucXaNgoaiKhoangNguonQ12(date, tz, lich);
      expect(p.canNgay).toBe(stem);
      expect(p.ketQuaCanMauCanThietChoXa).toBe(
        stem === ThienCan.MAU
          ? 'CAN_MAU_CHI_DU_DIEU_KIEN_CAN_THIET_CHUA_XAC_NHAN_XA'
          : 'KHONG_PHAI_CAN_MAU_KHONG_THE_LA_XA',
      );
      expect(p.ketQuaDieuKien).toBe(answer);
      const inAny = p.trongKhoangCoThePhuc || p.trongMotKhoangCoTheXa;
      if (inAny && p.ketQuaDieuKien === negative) {
        expect(p.canNgay).not.toBe(ThienCan.MAU);
        expect(p.trongKhoangCoThePhuc).toBe(false);
        extraNegative++;
      }
      expect(p.duocKetLuanNgay).toBe(false);
      expect(p).not.toHaveProperty('ngayXaDuocChon');
      expect(p).not.toHaveProperty('coKyDuocPhepChu');
    }
    expect(extraNegative).toBeGreaterThanOrEqual(2);
    const equinox = bundle('2026-03-20');
    const sec33 = equinox.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!;
    expect(sec33.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(negative);
    expect(sec33.duocKetLuanNgay).toBe(false);
    expect(equinox.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.duocQuyetDinhChuNenKy).toBe(
      false,
    );
    expect(equinox.soLanTinhYeuToNgay).toBe(1);
  });

  it('731 genuine days 2026 and leap 2028: measure NEW safe negative She leaves, keeping all FU period risk UNKNOWN', () => {
    let oldUnknownButNowNegative = 0;
    let possibleFu = 0;
    let remainingMau = 0;
    let negativeCount = 0;
    for (const [start, days] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < days; i++) {
        const date = congNgayDanSu(start, i);
        const source = phuDinhPhucXaNgoaiKhoangNguonQ12(date, tz, lich);
        const previouslyUncertain = source.trongKhoangCoThePhuc || source.trongMotKhoangCoTheXa;
        if (source.trongKhoangCoThePhuc) {
          expect(source.ketQuaDieuKien).toBe(unknown);
          possibleFu++;
        }
        if (
          source.trongMotKhoangCoTheXa &&
          !source.trongKhoangCoThePhuc &&
          source.canNgay !== ThienCan.MAU
        ) {
          expect(source.ketQuaDieuKien).toBe(negative);
          expect(previouslyUncertain).toBe(true);
          oldUnknownButNowNegative++;
        }
        if (
          source.trongMotKhoangCoTheXa &&
          !source.trongKhoangCoThePhuc &&
          source.canNgay === ThienCan.MAU
        ) {
          expect(source.ketQuaDieuKien).toBe(unknown);
          remainingMau++;
        }
        if (source.ketQuaDieuKien === negative) negativeCount++;
        expect(source.duocKetLuanNgay).toBe(false);
      }
    }
    expect(oldUnknownButNowNegative).toBeGreaterThan(40);
    expect(remainingMau).toBeGreaterThan(2);
    // 2026 + leap 2028 protected FU envelopes begin only at earliest
    // source-provable third Geng, not on solstice itself.
    expect(possibleFu).toBeGreaterThan(150);
    expect(possibleFu).toBeLessThan(200);
    expect(negativeCount).toBeGreaterThan(350);
  });

  it('201 years × 3 IANA: necessary Mậu is negative-only outside Fu, retains every She Mậu candidate and all Fu uncertainty', () => {
    const solarMarkers = [
      TietKhi.LAP_XUAN,
      TietKhi.XUAN_PHAN,
      TietKhi.LAP_THU,
      TietKhi.THU_PHAN,
    ] as const;
    let newlyRefuted = 0;
    let unresolvedMau = 0;
    let protectedFu = 0;
    let cases = 0;
    const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'];
    for (let year = 1900; year <= 2100; year++) {
      for (const zone of zones) {
        for (const marker of solarMarkers) {
          const key = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, marker), zone);
          // Fixed stem day is independent of Jie monthly/Trực uncertainty.
          // One sample per side plus the solar-term date catches boundary misuse.
          for (const offset of [-7, -2, 0, 2, 7]) {
            const date = congNgayDanSu(key, offset);
            const p = phuDinhPhucXaNgoaiKhoangNguonQ12(date, zone, lich);
            const isWu = tinhCanChiNgay(date).can === ThienCan.MAU;
            expect(p.canNgay).toBe(tinhCanChiNgay(date).can);
            expect(
              p.ketQuaCanMauCanThietChoXa.startsWith(isWu ? 'CAN_MAU_' : 'KHONG_PHAI_CAN_MAU_'),
            ).toBe(true);
            expect(p.duocKetLuanNgay).toBe(false);
            expect(p.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
            if (p.trongKhoangCoThePhuc) {
              expect(p.ketQuaDieuKien).toBe(unknown);
              protectedFu++;
            } else if (p.trongMotKhoangCoTheXa && isWu) {
              expect(p.ketQuaDieuKien).toBe(unknown);
              unresolvedMau++;
            } else {
              expect(p.ketQuaDieuKien).toBe(negative);
              if (p.trongMotKhoangCoTheXa) newlyRefuted++;
            }
            cases++;
          }
        }
      }
    }
    expect(cases).toBe(201 * 3 * 4 * 5);
    expect(newlyRefuted).toBeGreaterThan(1000);
    expect(unresolvedMau).toBeGreaterThan(100);
    expect(protectedFu).toBeGreaterThan(2000);
  }, 120_000);

  it('original Hán third-Geng inclusive solstice rule: 201 years × 3 IANA zones × 3 local-day hypotheticals, only negative before earliest', () => {
    let candidates = 0,
      removedOverbroadEarlySummer = 0,
      protectedEarlyFu = 0;
    for (let year = 1900; year <= 2100; year++) {
      for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
        const haChi = tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, TietKhi.HA_CHI), zone);
        const original = phuDinhPhucXaNgoaiKhoangNguonQ12(haChi, zone, lich);
        const expected: string[] = [];
        for (const offset of [-1, 0, 1]) {
          const hypothetical = congNgayDanSu(haChi, offset);
          const third = ngayCanhThuBaTinhTuHaChiNguonQ12(hypothetical);
          expect(tinhCanChiNgay(third).can).toBe(ThienCan.CANH);
          const days = Array.from({ length: 31 }, (_, i) => congNgayDanSu(hypothetical, i));
          const firstThree = days
            .filter((x) => tinhCanChiNgay(x).can === ThienCan.CANH)
            .slice(0, 3);
          expect(firstThree).toHaveLength(3);
          expect(firstThree[2]).toBe(third);
          expect(firstThree[1]).toBe(congNgayDanSu(firstThree[0]!, 10));
          expect(firstThree[2]).toBe(congNgayDanSu(firstThree[1]!, 10));
          expected.push(third);
          candidates++;
        }
        expect(original.chuNguonCanhThuBa).toBe('夏至後三庚為初伏');
        expect(original.ngayHaChiNguon).toBe(haChi);
        expect(original.baUngVienNgayCanhThuBa).toEqual(expected);
        const earliest = [...expected].sort()[0]!;
        expect(original.ngayCanhThuBaSomNhat).toBe(earliest);
        expect(original.khoangCoThePhuc.tuNgay).toBe(congNgayDanSu(earliest, -1));
        expect(original.ketQuaDieuKien).toBe(negative);
        expect(original.duocKetLuanNgay).toBe(false);
        // On Ha Chi and Ha Chi + 12 the THIRD Geng has not yet
        // occurred under ANY of the three local-day hypotheses.
        const definitelyBefore = congNgayDanSu(haChi, 12);
        const safe = phuDinhPhucXaNgoaiKhoangNguonQ12(definitelyBefore, zone, lich);
        expect(safe.trongKhoangCoThePhuc).toBe(false);
        expect(safe.ketQuaDieuKien).toBe(negative);
        removedOverbroadEarlySummer++;
        // A potential first Fu day cannot be negatively adjudicated;
        // source text still does NOT tell us length or exact locale.
        const during = phuDinhPhucXaNgoaiKhoangNguonQ12(earliest, zone, lich);
        expect(during.trongKhoangCoThePhuc).toBe(true);
        expect(during.ketQuaDieuKien).toBe(unknown);
        expect(during.duocKetLuanNgay).toBe(false);
        protectedEarlyFu++;
      }
    }
    expect(candidates).toBe(201 * 3 * 3);
    expect(removedOverbroadEarlySummer).toBe(201 * 3);
    expect(protectedEarlyFu).toBe(201 * 3);
  }, 120_000);

  it('731 civil dates in 2026 + leap 2028 refute old broad Fu early-July UNKNOWN without inventing late summer end', () => {
    let newlyNegative = 0,
      possibleFu = 0,
      possibleShe = 0;
    for (const [start, count] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const) {
      for (let i = 0; i < count; i++) {
        const date = congNgayDanSu(start, i);
        const year = Number(date.slice(0, 4));
        const oldSummerSolstice = tinhNgayDanSuTaiMuiGio(
          lich.tinhThoiDiemTietKhi(year, TietKhi.HA_CHI),
          tz,
        );
        const oldFuStart = congNgayDanSu(oldSummerSolstice, -1);
        const p = phuDinhPhucXaNgoaiKhoangNguonQ12(date, tz, lich);
        if (
          soSanhNgayDanSu(oldFuStart, date) <= 0 &&
          soSanhNgayDanSu(date, p.khoangCoThePhuc.tuNgay) < 0
        ) {
          // Old overly broad summer range would have returned UNKNOWN
          // solely due to Fu, but first Fu cannot start before third Geng.
          expect(p.trongKhoangCoThePhuc).toBe(false);
          expect(p.trongMotKhoangCoTheXa).toBe(false);
          expect(p.ketQuaDieuKien).toBe(negative);
          newlyNegative++;
        }
        if (p.trongKhoangCoThePhuc) {
          expect(p.ketQuaDieuKien).toBe(unknown);
          possibleFu++;
        } else if (p.trongMotKhoangCoTheXa && p.canNgay === ThienCan.MAU) {
          expect(p.ketQuaDieuKien).toBe(unknown);
          possibleShe++;
        }
        expect(p.duocKetLuanNgay).toBe(false);
      }
    }
    expect(newlyNegative).toBeGreaterThan(30);
    expect(possibleFu).toBeGreaterThan(150);
    expect(possibleShe).toBeGreaterThan(2);
  });

  it('anti-forgery THIRD Geng early-summer source fields and Q11 Ji leaf cannot become a new good/bad day', () => {
    for (const date of ['2026-06-22', '2026-07-03', '2026-07-20']) {
      const b = bundle(date);
      const dayPair = lich.tinhCanChiNgay(date);
      const sourceFactors = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: dayPair.can,
        chiNgay: dayPair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, dayPair, sourceFactors, lich)).not.toThrow();
      const original = b.phuDinhPhucXaQ12;
      const changes = [
        { chuNguonCanhThuBa: '夏至後二庚為初伏' },
        { ngayHaChiNguon: '2026-06-01' },
        { baUngVienNgayCanhThuBa: ['2026-06-20', '2026-07-05', '2026-07-09'] },
        { ngayCanhThuBaSomNhat: '2026-06-21' },
        { khoangCoThePhuc: { ...original.khoangCoThePhuc, tuNgay: '2026-06-20' } },
        { nguonRanTruocPhuc: 'DA_XAC_NHAN_NGAY_KY_PHUC' },
        { ketQuaDieuKien: original.ketQuaDieuKien === unknown ? negative : unknown },
        { ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
        { duocKetLuanNgay: true },
      ];
      for (const change of changes) {
        if (
          Object.entries(change).every(
            ([key, val]) =>
              JSON.stringify((original as unknown as Record<string, unknown>)[key]) ===
              JSON.stringify(val),
          )
        )
          continue;
        const forged = structuredClone(b);
        Object.assign(forged.phuDinhPhucXaQ12, change);
        if ('ketQuaDieuKien' in change) {
          forged.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
            change.ketQuaDieuKien as typeof original.ketQuaDieuKien;
        }
        expect(() =>
          kiemTraTinhNhatQuanNguonQ10Q11(forged, dayPair, sourceFactors, lich),
        ).toThrow();
      }
    }
  }, 30_000);

  it('Q12 necessary-Wu witness and Ji result cannot be forged even by editing BOTH proof and Q11 certificate', () => {
    for (const civil of ['2026-02-04', '2026-03-20', '2026-03-15', '2026-07-20']) {
      const b = bundle(civil);
      const canChi = lich.tinhCanChiNgay(civil);
      const sourceFactors = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: canChi.can,
        chiNgay: canChi.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, canChi, sourceFactors, lich)).not.toThrow();
      const originalResult = b.phuDinhPhucXaQ12.ketQuaDieuKien;
      const flip = originalResult === negative ? unknown : negative;
      for (const change of [
        { canNgay: ThienCan.MAU },
        { ketQuaCanMauCanThietChoXa: 'CAN_MAU_CHI_DU_DIEU_KIEN_CAN_THIET_CHUA_XAC_NHAN_XA' },
        { trongKhoangCoThePhuc: false },
        { trongMotKhoangCoTheXa: false },
        { ketQuaDieuKien: flip },
        { ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
        { ketQuaDieuKien: flip, duocKetLuanNgay: true },
      ]) {
        const wrong = structuredClone(b);
        Object.assign(wrong.phuDinhPhucXaQ12, change);
        // If a fixed value is coincidentally unchanged for one test sample,
        // skip it; another date is independently checked and mutated.
        const changed = Object.entries(change).some(
          ([field, v]) => (b.phuDinhPhucXaQ12 as unknown as Record<string, unknown>)[field] !== v,
        );
        if (!changed) continue;
        if ('ketQuaDieuKien' in change) {
          wrong.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
            change.ketQuaDieuKien as typeof originalResult;
        }
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(wrong, canChi, sourceFactors, lich)).toThrow();
      }
    }
  }, 30_000);

  it('anti-tamper early February: cannot forge annotation-UNKNOWN into source-negative Ji absence or Q10 date permission', () => {
    const actual = bundle('2026-02-03');
    const expected = actual.phuDinhPhucXaQ12;
    expect(expected.ketQuaDieuKien).toBe(unknown);
    expect(actual.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(
      unknown,
    );
    const pair = lich.tinhCanChiNgay('2026-02-03');
    const snapshot = factors.tinh({
      chiThang: actual.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: actual.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(actual, pair, snapshot, lich)).not.toThrow();
    for (const poison of [
      (x: typeof actual) => {
        Object.assign(x.phuDinhPhucXaQ12, { ketQuaDieuKien: negative });
      },
      (x: typeof actual) => {
        x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien = negative;
      },
      (x: typeof actual) => {
        Object.assign(x.phuDinhPhucXaQ12, { duocKetLuanNgay: true });
      },
      (x: typeof actual) => {
        Object.assign(x.phuDinhPhucXaQ12, { ngayXaDuocChon: '2026-02-03' });
      },
      (x: typeof actual) => {
        Object.assign(x.phuDinhPhucXaQ12, { canNgay: ThienCan.KY });
      },
      (x: typeof actual) => {
        Object.assign(x.phuDinhPhucXaQ12, { trongMotKhoangCoTheXa: false });
      },
      (x: typeof actual) => {
        Object.assign(x.phuDinhPhucXaQ12, {
          ketQuaCanMauCanThietChoXa: 'KHONG_PHAI_CAN_MAU_KHONG_THE_LA_XA',
        });
      },
    ]) {
      const forged = structuredClone(actual);
      poison(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, pair, snapshot, lich)).toThrow();
    }
  }, 30000);

  it('rejects tampered envelope, both forged proof and certificate, fake Phuc/Xa Ji and false Q10 verdict', () => {
    const b = bundle('2026-11-29');
    const canChi = lich.tinhCanChiNgay('2026-11-29');
    const sourceFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, canChi, sourceFactors, lich)).not.toThrow();
    for (const mutant of [
      (x: ReturnType<typeof bundle>) => {
        x.phuDinhPhucXaQ12.khoangCoThePhuc.tuNgay = '2026-11-01';
      },
      (x: ReturnType<typeof bundle>) => {
        x.phuDinhPhucXaQ12.khoangChuThichVietXuanXaGanLapXuan.tuNgay = '2026-01-01';
      },
      (x: ReturnType<typeof bundle>) => {
        x.phuDinhPhucXaQ12.khoangChuThichVietThuXaGanLapThu.denNgay = '2026-12-31';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.phuDinhPhucXaQ12, { nguonChuThichViet: 'HÁN_DO_TÔI_BỊA' });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.phuDinhPhucXaQ12, { tinhTrangChuThichHaiXa: 'DA_HOA_GIAI' });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.phuDinhPhucXaQ12, { ketQuaDieuKien: unknown });
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.phuDinhPhucXaQ12, { ketQuaDieuKien: unknown });
        x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien = unknown;
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const forged = structuredClone(b);
      mutant(forged);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChi, sourceFactors, lich)).toThrow();
    }
  });
});

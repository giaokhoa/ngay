import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { doiChieuHaiXaNguonQ12 } from '../calendar/q12-two-she-source-proof';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { phuDinhPhucXaNgoaiKhoangNguonQ12 } from './q11-q12-fu-she-negative';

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
    expect(around.ketQuaDieuKien).toBe(unknown);
    expect(around).not.toHaveProperty('ngayXaDuocChon');
    expect(around.duocKetLuanNgay).toBe(false);
  });

  it('hard-coded noncandidate winter dates FALSE, mid-summer/equinox dates UNKNOWN (no Ji TRUE)', () => {
    for (const [day, expected] of [
      ['2026-01-01', negative],
      ['2026-02-28', negative],
      ['2026-03-15', unknown],
      ['2026-03-20', unknown],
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
    expect(unclear).toBeGreaterThan(100);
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

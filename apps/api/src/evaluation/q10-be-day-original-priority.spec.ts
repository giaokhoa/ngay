import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { doiChieuBeNhatNguonQ10TheoViec } from './q10-be-day-original-priority';
import { xetLoaiTruSauDangQ10TheoViec } from './q10-six-grade-source-admission-day';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factor = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factor, activities);

const MONTH: Readonly<Record<DiaChi, readonly [string, string]>> = {
  DAN: ['BE_THEO_NGUYET_SAT', '月煞'],
  MAO: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  THIN: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
  TI: ['BE_THEO_NGUYET_SAT', '月煞'],
  NGO: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  MUI: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
  THAN: ['BE_THEO_NGUYET_SAT', '月煞'],
  DAU: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  TUAT: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
  HOI: ['BE_THEO_NGUYET_SAT', '月煞'],
  TY: ['BE_THEO_VUONG_NHAT_CHUA_KHOA_DUC', '王日'],
  SUU: ['BE_THEO_QUAN_NHAT_THIEN_LAI_CHUA_KHOA_DUC', '官日天吏'],
};
describe('Q10 閉日/血支 original 12 month conditions and acupuncture §38', () => {
  it('exact source is locked to WYG_010-37a..38a and original Hán snippets', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const han = bytes.toString('utf8').replace(/¶\n\s*/g, '');
    for (const s of [
      '閉日(血支/)',
      '又為血支專忌針刺',
      '子午夘酉月值王日',
      '辰戌丑未月值官日天吏',
      '寅申巳亥月值月煞從月煞論',
      '凡所忌者則不註宜所宜者亦不註忌',
    ])
      expect(han).toContain(s);
    expect(han).toContain('<pb:KR3g0051_WYG_010-37b>');
    expect(han).toContain('<pb:KR3g0051_WYG_010-38a>');
    expect(Object.keys(MONTH)).toHaveLength(12);
  });

  it('731 real days 2026/2028: correct monthly source group, actual 月煞 original Q11 leaf, no verdict', () => {
    let be = 0,
      other = 0,
      ji = 0;
    const covered = new Set<DiaChi>();
    for (const [start, size] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const)
      for (let i = 0; i < size; i++) {
        const b = day(congNgayDanSu(start, i));
        const p = doiChieuBeNhatNguonQ10TheoViec(b, 'Q11:SECTION_51');
        expect(p.duocKetLuanNgay).toBe(false);
        expect(p.daKhoaDucNgoaiLe).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
          expect(p.trangThai).toBe('BE_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY');
          expect(p.nhanToCanXet).toBeNull();
          continue;
        }
        if (b.q10.ngay.trucTaiGiuaNgay !== ThapNhiTruc.BE) {
          expect(p.trangThai).toBe('KHONG_PHAI_NGAY_BE');
          expect(p.nhanToCanXet).toBeNull();
          other++;
          continue;
        }
        be++;
        const month = b.q10.ngay.chiThangTaiGiuaNgay;
        covered.add(month);
        expect(p.trangThai).toBe(MONTH[month]![0]);
        expect(p.nhanToCanXet).toBe(MONTH[month]![1]);
        expect(p.kyHuyetChiChuyenKham).toBe(false);
        if (p.nhanToCanXet === '月煞') {
          const leaf = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.filter(
            (x) => x.chuHan === '月煞',
          );
          expect(leaf).toHaveLength(1);
          const status = leaf[0]!.ketQuaDieuKien;
          expect(p.ketQuaNguonTheoViec).toBe(
            status === 'KHOP_DIEU_KIEN'
              ? 'KHOP_KY_Q11'
              : status === 'KHONG_KHOP_DIEU_KIEN'
                ? 'KHONG_KHOP_KY_Q11'
                : 'CHUA_KHOA_KY_Q11',
          );
          if (p.ketQuaNguonTheoViec === 'KHOP_KY_Q11') ji++;
        } else expect(p.ketQuaNguonTheoViec).toBe('CHUA_CO_ORACLE_DUC_GHEP_NEN_KY');
      }
    expect(covered.size).toBe(12);
    expect(be).toBeGreaterThan(40);
    expect(other).toBeGreaterThan(600);
    expect(ji).toBeGreaterThan(10);
  }, 30000);

  it('every verified 閉 day makes original Q11 §38 血支 Ji true for acupuncture ONLY', () => {
    let matched = 0;
    for (let i = 0; i < 95; i++) {
      const b = day(congNgayDanSu('2026-03-01', i));
      if (
        b.q10.ngay.trucTaiGiuaNgay !== ThapNhiTruc.BE ||
        b.q10.ngay.tietKhiDoiChiThangTrongNgay.length
      )
        continue;
      const rit = doiChieuBeNhatNguonQ10TheoViec(b, 'Q11:SECTION_38');
      expect(rit.kyHuyetChiChuyenKham).toBe(true);
      expect(rit.chungCuHuyetChiQ11).toBe('KHOP_KY_GOC');
      expect(rit.duocPhepBoKyHuyetChi).toBe(false);
      const excluded = xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_38');
      expect(excluded.nhanToKyChuyenBietTrungNgay).toContain('血支');
      expect(excluded.lyDoLoTrinhSauDangBiChan).toContain('KY_CHUYEN_BIET_GAP_DUC_VAN_KY');
      expect(excluded.duocPhepBoKyChuyenBiet).toBe(false);
      expect(tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_38').cacNhanhGiaDinh).toHaveLength(
        0,
      );
      expect(rit.duocKetLuanNgay).toBe(false);
      expect(
        xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_51').nhanToKyChuyenBietTrungNgay,
      ).not.toContain('血支');
      expect(doiChieuBeNhatNguonQ10TheoViec(b, 'Q11:SECTION_51').kyHuyetChiChuyenKham).toBe(false);
      matched++;
    }
    expect(matched).toBeGreaterThan(4);
  }, 16000);

  it('12 Jie × three IANA keep no all-day Bế special Ji', () => {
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
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const iso = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(iso, tz);
        const p = doiChieuBeNhatNguonQ10TheoViec(b, 'Q11:SECTION_38');
        expect(p.trangThai).toBe('BE_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY');
        expect(p.nhanToCanXet).toBeNull();
        expect(p.kyHuyetChiChuyenKham).toBe(false);
      }
  }, 18000);

  it('fake §38 血支 or different use rejected instead of borrowed Ji', () => {
    const b = day('2026-03-03');
    expect(() => doiChieuBeNhatNguonQ10TheoViec(b, 'Q11:SECTION_00')).toThrow('Q10 Bế');
    // Search one real Be date, then alter exactly one verified Q11 leaf.
    for (let i = 0; i < 24; i++) {
      const x = day(congNgayDanSu('2026-03-01', i));
      if (
        x.q10.ngay.trucTaiGiuaNgay !== ThapNhiTruc.BE ||
        x.q10.ngay.tietKhiDoiChiThangTrongNgay.length
      )
        continue;
      const fake = structuredClone(x);
      const leaf = fake.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
        (r) => r.chuHan === '血支',
      )!;
      Object.assign(leaf, { ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' });
      expect(() => doiChieuBeNhatNguonQ10TheoViec(fake, 'Q11:SECTION_38')).toThrow('Q10 Bế');
      return;
    }
    throw new Error('không tìm được ngày Bế để kiểm giả mệnh đề');
  });
});

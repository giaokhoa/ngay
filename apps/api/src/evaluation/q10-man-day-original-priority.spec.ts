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
import { doiChieuManNhatQ10TheoViec } from './q10-man-day-original-priority';
import { xetLoaiTruSauDangQ10TheoViec } from './q10-six-grade-source-admission-day';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';

const terms = new TinhTietKhiService();
const calendar = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, activities);
const month: Readonly<Record<DiaChi, readonly [string, string]>> = {
  DAN: ['MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU', '守日'],
  MAO: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  THIN: ['MAN_THEO_TAI_SAT', '災煞'],
  TI: ['MAN_THEO_NGUYET_YEM', '月厭'],
  NGO: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  MUI: ['MAN_THEO_TAI_SAT', '災煞'],
  THAN: ['MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU', '守日'],
  DAU: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  TUAT: ['MAN_THEO_TAI_SAT', '災煞'],
  HOI: ['MAN_THEO_NGUYET_YEM', '月厭'],
  TY: ['MAN_CO_TUONG_NHAT_VA_NGOAI_LE_DUC_CHUA_KHOA_DU', '相日'],
  SUU: ['MAN_THEO_TAI_SAT', '災煞'],
};
describe('Q10 满日: priority TaiSat/NguyetYem and non-waivable TianGou for ritual §1', () => {
  it('exact Hán WYG_010-36b..37a original 12 month clauses and explicit 申-month sacrifice exception', () => {
    const book = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(book).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const source = book.toString('utf8').replace(/¶\n\s*/g, '');
    for (const han of [
      '滿日(天狗/)',
      '寅申月值守日',
      '子午夘酉月值相日',
      '辰戌丑未月值災煞從災煞論',
      '己亥月值月厭從月厭論',
      '申月又為天狗忌祭祀與德合併猶忌',
      '天赦天願不/得與滿日併',
    ])
      expect(source).toContain(han);
  });

  it('731 real dates 2026/2028: all 12 original 满 month-specific drivers, no fake Yi, no selected day', () => {
    const covered = new Set<DiaChi>();
    let man = 0,
      others = 0,
      jiMatched = 0;
    for (const [start, count] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const)
      for (let i = 0; i < count; i++) {
        const b = day(congNgayDanSu(start, i)),
          p = doiChieuManNhatQ10TheoViec(b, 'Q11:SECTION_51');
        expect(p.duocPhepPhoChu).toBe(false);
        expect(p.duocKetLuanNgay).toBe(false);
        expect(p.kyTeTuThienCauGapDucVanKy).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
          expect(p.trangThai).toBe('MAN_GIAO_TIET_CHUA_KHOA_CA_NGAY');
          expect(p.nhanToCanXet).toBeNull();
          continue;
        }
        if (b.q10.ngay.trucTaiGiuaNgay !== ThapNhiTruc.MAN) {
          expect(p.trangThai).toBe('KHONG_PHAI_NGAY_MAN');
          others++;
          continue;
        }
        man++;
        const chi = b.q10.ngay.chiThangTaiGiuaNgay;
        covered.add(chi);
        expect(p.trangThai).toBe(month[chi][0]);
        expect(p.nhanToCanXet).toBe(month[chi][1]);
        const cert = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
        if (
          chi === DiaChi.TI ||
          chi === DiaChi.HOI ||
          [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI].includes(chi)
        ) {
          const leaves = cert.cacMenhDeKy.filter((x) => x.chuHan === p.nhanToCanXet);
          expect(leaves).toHaveLength(1);
          expect(p.ketQuaNguonTheoViec).toBe(
            leaves[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
              ? 'KHOP_KY_Q11'
              : leaves[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
                ? 'KHONG_KHOP_KY_Q11'
                : 'CHUA_KHOA_KY_Q11',
          );
          if (p.ketQuaNguonTheoViec === 'KHOP_KY_Q11') jiMatched++;
        } else {
          expect(p.ketQuaNguonTheoViec).toBe('CHUA_CO_ORACLE_NEN_GOC_DU_THANG');
        }
      }
    expect(covered.size).toBe(12);
    expect(man).toBeGreaterThan(40);
    expect(others).toBeGreaterThan(600);
    expect(jiMatched).toBeGreaterThan(10);
  }, 30000);

  it('16/08/2026 and 28/08/2026: 申月滿日=戌日=Q4 天狗; Q10 says 祭祀 still Ji even with Đức', () => {
    for (const iso of ['2026-08-16', '2026-08-28']) {
      const b = day(iso);
      const result = doiChieuManNhatQ10TheoViec(b, 'Q11:SECTION_01');
      expect(result.trangThai).toBe('MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU');
      expect(result.nhanToCanXet).toBe('守日');
      expect(b.q10.ngay.chiThangTaiGiuaNgay).toBe(DiaChi.THAN);
      expect(b.q10.ngay.chiNgay).toBe(DiaChi.TUAT);
      expect(result.chungCuThienCauQ11).toBe('KHOP_KY_GOC');
      expect(result.kyTeTuThienCauGapDucVanKy).toBe(true);
      expect(result.duocPhepBoKyTeTu).toBe(false);
      const grade = xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_01');
      expect(grade.nhanToKyChuyenBietTrungNgay).toContain('天狗');
      expect(grade.lyDoLoTrinhSauDangBiChan).toContain('KY_CHUYEN_BIET_GAP_DUC_VAN_KY');
      expect(grade.duocPhepBoKyChuyenBiet).toBe(false);
      const real = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_01');
      expect(real.cacNhanhGiaDinh).toHaveLength(0);
      expect(real.manNhatChuDaoTheoViec.kyTeTuThienCauGapDucVanKy).toBe(true);
      expect(real.duocKetLuanNgay).toBe(false);
      expect(result.duocKetLuanNgay).toBe(false);
      // Same day other activity must NOT inherit sacrifice Ji.
      expect(doiChieuManNhatQ10TheoViec(b, 'Q11:SECTION_51').kyTeTuThienCauGapDucVanKy).toBe(false);
      expect(
        xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_51').nhanToKyChuyenBietTrungNgay,
      ).not.toContain('天狗');
    }
  });

  it('36 Jie boundaries ×3 IANA: no fixed month Full-day TianGou or other month factor', () => {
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
        const iso = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(iso, tz);
        const p = doiChieuManNhatQ10TheoViec(b, 'Q11:SECTION_01');
        expect(p.trangThai).toBe('MAN_GIAO_TIET_CHUA_KHOA_CA_NGAY');
        expect(p.nhanToCanXet).toBeNull();
        expect(p.kyTeTuThienCauGapDucVanKy).toBe(false);
      }
  }, 20000);

  it('rejects invented §1 TianGou, different Q11 use, and incorrect ritual source', () => {
    const b = day('2026-08-16');
    expect(() => doiChieuManNhatQ10TheoViec(b, 'Q11:SECTION_00')).toThrow('Q10 Mãn');
    const forged = structuredClone(b);
    Object.assign(forged.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!, {
      ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
    });
    expect(() => doiChieuManNhatQ10TheoViec(forged, 'Q11:SECTION_01')).toThrow('Q10 Mãn');
  });
});

import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { apDungNguyetHinhTiBinhDucNguyenQ10 } from './q10-nguyet-hinh-ti-binh-virtue-waiver';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';
const t = new TinhTietKhiService(),
  cal = new TinhLichService(t, new TinhThoVuongService(t)),
  f = new TinhYeuToNgayService(),
  a = new DungSuService();
const day = (date: string) => lapBoChungCuNguonQ10Q11TheoNgay(date, 'Asia/Ho_Chi_Minh', cal, f, a);
describe('Q10 月刑 (Nguyet Hinh) WYG43b-44b on actual Ti/Binh month + Q5 virtue', () => {
  it('22/05/2026 §51 has source 平日 and 月刑; TianDucHop Q5 waives ONLY 月刑', () => {
    const b = day('2026-05-22');
    const p = apDungNguyetHinhTiBinhDucNguyenQ10(b, 'Q11:SECTION_51');
    expect(p.trangThaiNgay).toBe('BINH_THANG_TI_TUONG_NHAT_LUC_HOP');
    expect(p.thienDucHopQ5).toBe('KHOP_DIEU_KIEN');
    expect(p.nguyetDucQ5).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(p.thienNguyenQ5).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(p.ketQuaKyNguyetHinhQ11).toBe('NGUYET_HINH_KHOP_GOC');
    expect(p.duocBoRiengKyNguyetHinhQ11).toBe(true);
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    const ledger = q.bangKyQ11SauNgoaiLeKiepSatQ10;
    expect(ledger.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual(['平日', '月刑']);
    expect(ledger.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual(['月刑']);
    expect(ledger.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan)).toEqual(['平日']);
    expect(q.duocKetLuanNgay).toBe(false);
    for (const n of [20, 21, 22, 36]) {
      const m = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(m.ngoaiLeNguyetHinhTiBinhQ10TheoViec.phepDieuChinh).toBe('GIU_KY_QUAN_SU_Y_TE');
      expect(
        m.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('月刑');
    }
  });
  it('10/05/2026 Ti/Binh but none of three Q5 sources match: retain 月刑', () => {
    const p = tinhNhanhSauDangGiaDinhQ10TheoNgay(day('2026-05-10'), 'Q11:SECTION_51');
    expect(p.ngoaiLeNguyetHinhTiBinhQ10TheoViec.trangThaiNgay).toBe(
      'BINH_THANG_TI_TUONG_NHAT_LUC_HOP',
    );
    expect(p.ngoaiLeNguyetHinhTiBinhQ10TheoViec.coDucNguyenKhop).toBe(false);
    expect(
      p.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('月刑');
    expect(p.duocKetLuanNgay).toBe(false);
  });
  it('Q5 TianDucHop or TianYuan disagreement and altered original 月刑 factor are refused', () => {
    const b = day('2026-05-22');
    const forged = structuredClone(b);
    const row = forged.bonYeuToNguonQ5ChoPC31.cacYeuTo.find((x) => x.ma === 'THIEN_DUC_HOP')!;
    Object.assign(row, { ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' });
    expect(() => apDungNguyetHinhTiBinhDucNguyenQ10(forged, 'Q11:SECTION_51')).toThrow('trái nhau');
    const wrong = structuredClone(b);
    const ji = wrong.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
      (x) => x.chuHan === '月刑',
    )!;
    Object.assign(ji, { maYeuTo: 'NGUYET_SAT' });
    expect(() => apDungNguyetHinhTiBinhDucNguyenQ10(wrong, 'Q11:SECTION_51')).toThrow(
      'Q10 Nguyệt Hình',
    );
  });
});

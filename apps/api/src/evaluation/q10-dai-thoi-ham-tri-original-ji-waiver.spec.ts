import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { apDungDaiThoiHamTriNguonQ10 } from './q10-dai-thoi-ham-tri-original-ji-waiver';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';
const t = new TinhTietKhiService(),
  cal = new TinhLichService(t, new TinhThoVuongService(t)),
  f = new TinhYeuToNgayService(),
  a = new DungSuService();
const day = (date: string) => lapBoChungCuNguonQ10Q11TheoNgay(date, 'Asia/Ho_Chi_Minh', cal, f, a);
describe('Q10 大時(大敗)(咸池) WYG_010-52b..53b, original Q5 官日 and Q11 六合', () => {
  it('10/02/2026 Dần/Trừ/Quan Nhật Q5 matches without Đức: §27 marriage, §36 medical, §66 fishing waive only 大時/咸池; military retains', () => {
    const b = day('2026-02-10');
    for (const [n, raw] of [
      [27, '大時'],
      [36, '大時'],
      [66, '咸池'],
      [67, '咸池'],
    ] as const) {
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      const e = q.ngoaiLeDaiThoiHamTriQ10TheoViec;
      expect(e.trangThaiNguon).toBe('TRU_NGAY_QUAN_NHAT_BON_THANG_MANH');
      expect(e.ketQuaQuanNhatQ5).toBe('KHOP_DIEU_KIEN');
      expect(e.ketQuaNguonNgayPC29).toBe('KHONG_KHOP_DIEU_KIEN');
      expect(e.baNgoaiLeTuBaiQ5Q4).toEqual([]);

      expect(e.coMotTrongHaiDucQ5Khop).toBe(false);
      expect(e.chuHanKyNguon).toBe(raw);
      expect(e.duocBoRiengKyDaiThoiHamTriQ11).toBe(true);
      expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toContain(
        raw,
      );
      expect(q.duocKetLuanNgay).toBe(false);
    }
    for (const n of [20, 21, 22]) {
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.phepDieuChinh).toBe('GIU_KY_QUAN_SU');
      expect(
        q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('大時');
    }
  });
  it('17/04/2026 Thìn/Chấp/Lục Hợp but Q10 PC29 四廢 overrides: retain BOTH 大時 and 四廢', () => {
    const b = day('2026-04-17'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_27');
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.trangThaiNguon).toBe(
      'CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT',
    );
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaLucHopQ4Q11).toBe('KHOP_DIEU_KIEN');
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.coMotTrongHaiDucQ5Khop).toBe(false);
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.maNgoaiLePhoChu29Q10).toBe('Q10:PHO_CHU_29');
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.baNgoaiLeTuBaiQ5Q4).toEqual(['四廢']);
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaNguonNgayPC29).toBe('KHOP_DIEU_KIEN');
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.duocBoRiengKyDaiThoiHamTriQ11).toBe(false);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '大時',
      '四廢',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([]);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['大時', '四廢']);
  });
  it('01/06 and 10/11/2026: 嵗薄 Q4 overrides otherwise waived Q5 官日 / 大時, without even a separate 四廢 Ji', () => {
    for (const date of ['2026-06-01', '2026-11-10']) {
      const b = day(date);
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_27');
      const e = q.ngoaiLeDaiThoiHamTriQ10TheoViec;
      expect(e.trangThaiNguon).toBe('TRU_NGAY_QUAN_NHAT_BON_THANG_MANH');
      expect(e.ketQuaQuanNhatQ5).toBe('KHOP_DIEU_KIEN');
      expect(e.baNgoaiLeTuBaiQ5Q4).toEqual(['嵗薄']);
      expect(e.ketQuaNguonNgayPC29).toBe('KHOP_DIEU_KIEN');
      expect(e.duocBoRiengKyDaiThoiHamTriQ11).toBe(false);
      expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toContain(
        '大時',
      );
      expect(
        q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan),
      ).not.toContain('大時');
      expect(
        q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('大時');
      expect(q.duocKetLuanNgay).toBe(false);
    }
  });
  it('2026-01-08 Sửu/Chấp has Lục Hại but no two 德 Q5: no Q10 大時 waiver', () => {
    const b = day('2026-01-08'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_27');
    const e = q.ngoaiLeDaiThoiHamTriQ10TheoViec;
    expect(e.trangThaiNguon).toBe('CHAP_NGAY_LUC_HAI_SUU_MUI_KHONG_DUC');
    expect(e.ketQuaLucHaiQ4Q11).toBe('KHOP_DIEU_KIEN');
    expect(e.coMotTrongHaiDucQ5Khop).toBe(false);
    expect(e.duocBoRiengKyDaiThoiHamTriQ11).toBe(false);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('大時');
  });
  it('Q11 original alias identity cannot be swapped; no date verdict', () => {
    const b = day('2026-02-10');
    const fake = structuredClone(b);
    const j = fake.q11.theoMuc[65]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
      (x) => x.chuHan === '咸池',
    )!;
    Object.assign(j, { maYeuTo: 'CHIEU_DIEU' });
    expect(() => apDungDaiThoiHamTriNguonQ10(fake, 'Q11:SECTION_66')).toThrow('đánh tráo');
    const yes = apDungDaiThoiHamTriNguonQ10(b, 'Q11:SECTION_36');
    expect(yes.duocBoRiengKyDaiThoiHamTriQ11).toBe(true);
    expect(yes.duocKetLuanNgay).toBe(false);
  });
});

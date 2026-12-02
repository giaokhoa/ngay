import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';
import { apDungTuKhiBonDucNguyetYemQ10 } from './q10-tu-khi-virtue-yem-source-waiver';

const t = new TinhTietKhiService(),
  cal = new TinhLichService(t, new TinhThoVuongService(t)),
  f = new TinhYeuToNgayService(),
  a = new DungSuService();
const day = (iso: string) => lapBoChungCuNguonQ10Q11TheoNgay(iso, 'Asia/Ho_Chi_Minh', cal, f, a);

describe('Q10 死氣 WYG_010-55a..56a: four 德 vs overriding 月厭', () => {
  it('2026-01-31 Sửu: Q5 two matched 德合, Q11 §32 解 除 waives ONLY 死氣', () => {
    const b = day('2026-01-31');
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_32');
    const e = q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec;
    expect(e.trangThaiNgoaiLe).toBe('KHONG_PHAM_NGUYET_YEM_THEO_Q10');
    expect(
      e.ducQ5.filter((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN').map((x) => x.chuHanQ11),
    ).toEqual(['天徳合', '月徳合']);
    expect(e.duocBoRiengKyTuKhiQ11).toBe(true);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '死氣',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '死氣',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat).toEqual([]);
    expect(q.duocKetLuanNgay).toBe(false);
    for (const n of [20, 21, 22, 36]) {
      const id = 'Q11:SECTION_' + n,
        army = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, id);
      expect(army.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.phepDieuChinh).toBe('GIU_KY_QUAN_SU_Y_TE');
      expect(
        army.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('死氣');
    }
  });
  it('2026-04-28 Thìn: both Q5 德 matched BUT Q11 §9 月厭 matched, keep BOTH 月厭 and 死氣 for §32', () => {
    const b = day('2026-04-28'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_32');
    const e = q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec;
    expect(
      e.ducQ5.filter((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN').map((x) => x.chuHanQ11),
    ).toEqual(['天徳', '月徳']);
    expect(e.ketQuaNguyetYemQ11).toBe('KHOP_DIEU_KIEN');
    expect(e.trangThaiNgoaiLe).toBe('THIN_TUAT_GAP_NGUYET_YEM_VAN_KY');
    expect(e.phepDieuChinh).toBe('GIU_KY_NGUYET_YEM_DU_CO_DUC');
    expect(e.duocBoRiengKyTuKhiQ11).toBe(false);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '月厭',
      '死氣',
    ]);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['月厭', '死氣']);
  });
  it('2026-05-11 Tị: YueDeHop Q5 permits only 死氣 waiver for 解除 §32 while medical §36 remains', () => {
    const b = day('2026-05-11'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_32');
    expect(
      q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.ducQ5.find((x) => x.chuHanQ11 === '月徳合')
        ?.ketQuaNguon,
    ).toBe('KHOP_DIEU_KIEN');
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '死氣',
    ]);
    const medicine = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_36');
    expect(
      medicine.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('死氣');
  });
  it('Reject Q11 original 死氣 identity forgery and Q5 德合 conflicting witness, preserve original unknown', () => {
    const b = day('2026-01-31');
    const bad = structuredClone(b);
    Object.assign(
      bad.q11.theoMuc[31]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find((x) => x.chuHan === '死氣')!,
      { maYeuTo: 'NGUYET_YEM' },
    );
    expect(() => apDungTuKhiBonDucNguyetYemQ10(bad, 'Q11:SECTION_32')).toThrow('Tử Khí');
    const wrong = structuredClone(b);
    Object.assign(
      wrong.bonYeuToNguonQ5ChoPC31.cacYeuTo.find((x) => x.ma === 'THIEN_DUC_HOP')!,
      { ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' },
    );
    expect(() => apDungTuKhiBonDucNguyetYemQ10(wrong, 'Q11:SECTION_32')).toThrow('Đức Hợp');
  });
});

import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { apDungNgoaiLeNguyetSatDucNguyenQ10 } from './q10-nguyet-sat-nguyet-duc-thien-nguyen-waiver';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';

const term = new TinhTietKhiService(),
  calendar = new TinhLichService(term, new TinhThoVuongService(term));
const f = new TinhYeuToNgayService(),
  a = new DungSuService();
const day = (d: string) => lapBoChungCuNguonQ10Q11TheoNgay(d, 'Asia/Ho_Chi_Minh', calendar, f, a);

describe('Q10 月煞(月虛/) WYG_010-41b..42b real Ji waiver with Q5 月徳/天願', () => {
  it('28/09/2028 月煞: Q5 天願 true on Dậu Nguy, Q10 removes only this Ji for §51', () => {
    const b = day('2028-09-28');
    const p = apDungNgoaiLeNguyetSatDucNguyenQ10(b, 'Q11:SECTION_51');
    expect(p.trangThaiNgay).toBe('MAO_DAU_NGUY_LUC_HOP');
    expect(p.nguyetDucQ5).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(p.thienNguyenQ5).toBe('KHOP_DIEU_KIEN');
    expect(p.coDucHoacNguyenNguonKhop).toBe(true);
    expect(p.ketQuaKyNguyetSatQ11).toBe('NGUYET_SAT_KHOP_GOC');
    expect(p.phepDieuChinh).toBe('BO_RIENG_KY_NGUYET_SAT');
    expect(p.duocBoRiengKyNguyetSatQ11).toBe(true);
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '月煞',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '月煞',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat).toEqual([]);
    expect(q.duocKetLuanNgay).toBe(false);
    const raw = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
    expect(raw.cacMenhDeKy.filter((x) => x.chuHan === '月煞')[0]!.ketQuaDieuKien).toBe(
      'KHOP_DIEU_KIEN',
    );
    for (const n of [20, 21, 22, 36]) {
      const id = 'Q11:SECTION_' + n;
      const military = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, id);
      expect(military.ngoaiLeNguyetSatDucNguyenQ10TheoViec.phepDieuChinh).toBe(
        'GIU_KY_QUAN_SU_Y_TE',
      );
      expect(military.ngoaiLeNguyetSatDucNguyenQ10TheoViec.duocBoRiengKyNguyetSatQ11).toBe(false);
      expect(
        military.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('月煞');
    }
  });
  it('No matching Q5 factors on 27/09/2026 keeps 月煞 and no final verdict', () => {
    const b = day('2026-09-27');
    const p = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    expect(p.ngoaiLeNguyetSatDucNguyenQ10TheoViec.trangThaiNgay).toBe('MAO_DAU_NGUY_LUC_HOP');
    expect(p.ngoaiLeNguyetSatDucNguyenQ10TheoViec.coDucHoacNguyenNguonKhop).toBe(false);
    expect(p.ngoaiLeNguyetSatDucNguyenQ10TheoViec.duocBoRiengKyNguyetSatQ11).toBe(false);
    expect(
      p.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('月煞');
    expect(p.duocKetLuanNgay).toBe(false);
  });
  it('A forged 天願 independent PC31 Q5 source is refused; no borrowed YueSha for other Q11 use', () => {
    const b = day('2028-09-28');
    const falseQ5 = structuredClone(b);
    const row = falseQ5.bonYeuToNguonQ5ChoPC31.cacYeuTo.find((x) => x.ma === 'THIEN_NGUYEN')!;
    Object.assign(row, { ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' });
    expect(() => apDungNgoaiLeNguyetSatDucNguyenQ10(falseQ5, 'Q11:SECTION_51')).toThrow('Q5');
    expect(() => apDungNgoaiLeNguyetSatDucNguyenQ10(b, 'Q11:SECTION_00')).toThrow('Q10 Nguyệt Sát');
  });
});

import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';
import { apDungNgoaiLeNguyetHaiHaiDucQ10 } from './q10-nguyet-hai-hai-duc-source-waiver';

const t = new TinhTietKhiService();
const cal = new TinhLichService(t, new TinhThoVuongService(t));
const f = new TinhYeuToNgayService(),
  a = new DungSuService();
const day = (iso: string) => lapBoChungCuNguonQ10Q11TheoNgay(iso, 'Asia/Ho_Chi_Minh', cal, f, a);

describe('Q10 月害 WYG_010-45b..46a + Q5 correct 守日, Q11 大時 and two 德', () => {
  it('2026-03-31 Mao/Tru, corrected guard Q5 and 月德: remove only 月害 Ji §51', () => {
    const b = day('2026-03-31');
    const proof = apDungNgoaiLeNguyetHaiHaiDucQ10(b, 'Q11:SECTION_51');
    expect(proof.trangThaiNgay).toBe('MAO_DAU_TRU_THU_NHAT');
    expect(proof.ketQuaThuNhatQ5).toBe('KHOP_DIEU_KIEN');
    expect(proof.nguyetDucQ5).toBe('KHOP_DIEU_KIEN');
    expect(proof.ketQuaKyNguyetHaiQ11).toBe('NGUYET_HAI_KHOP_GOC');
    expect(proof.phepDieuChinh).toBe('BO_RIENG_KY_NGUYET_HAI');
    expect(proof.duocBoRiengKyNguyetHaiQ11).toBe(true);
    const actual = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    const ledger = actual.bangKyQ11SauNgoaiLeKiepSatQ10;
    expect(ledger.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual(['月害']);
    expect(ledger.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual(['月害']);
    expect(ledger.cacKyConSauRiengNgoaiLeKiepSat).toEqual([]);
    expect(actual.duocKetLuanNgay).toBe(false);
    for (const n of [20, 21, 22, 36]) {
      const military = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(military.ngoaiLeNguyetHaiHaiDucQ10TheoViec.phepDieuChinh).toBe('GIU_KY_QUAN_SU_Y_TE');
      expect(
        military.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('月害');
    }
  });

  it('2026-03-19 Mao/Tru 守日 but neither 德: must retain 月害, not auto declare good', () => {
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(day('2026-03-19'), 'Q11:SECTION_51');
    expect(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.ketQuaThuNhatQ5).toBe('KHOP_DIEU_KIEN');
    expect(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.coMotTrongHaiDucKhop).toBe(false);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('月害');
    expect(q.duocKetLuanNgay).toBe(false);
  });

  it('2026-01-08 Suu/Chap §9 Đại Thời matches but no two-virtue, must retain all 月害 大時 小耗', () => {
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(day('2026-01-08'), 'Q11:SECTION_51');
    expect(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.trangThaiNgay).toBe('SUU_MUI_CHAP_DAI_THOI');
    expect(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.ketQuaDaiThoiQ11).toBe('KHOP_DIEU_KIEN');
    expect(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.coMotTrongHaiDucKhop).toBe(false);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['月害', '大時', '小耗']);
  });

  it('Rejects forged Q11 月害 code and corrected Q5 守日 mismatch; never promotes source to final Ji', () => {
    const b = day('2026-03-31');
    const f = structuredClone(b);
    const original = f.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
      (x) => x.chuHan === '月害',
    )!;
    Object.assign(original, { maYeuTo: 'NGUYET_SAT' });
    expect(() => apDungNgoaiLeNguyetHaiHaiDucQ10(f, 'Q11:SECTION_51')).toThrow('Nguyệt Hại');

    const changed = structuredClone(b);
    Object.assign(changed.q10.ngay, { chiNgay: DiaChi.DAU });
    const p = apDungNgoaiLeNguyetHaiHaiDucQ10(changed, 'Q11:SECTION_51');
    expect(p.ketQuaThuNhatQ5).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(p.duocBoRiengKyNguyetHaiQ11).toBe(false);
    expect(p.duocPhepPhoChu).toBe(false);
  });
});

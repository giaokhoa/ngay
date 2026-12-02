import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { apDungYemDoiChieuDieuGapDucXaQ10 } from './q10-yem-doi-chieu-dieu-five-virtues-waiver';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';
const t = new TinhTietKhiService(),
  c = new TinhLichService(t, new TinhThoVuongService(t)),
  f = new TinhYeuToNgayService(),
  a = new DungSuService();
const day = (date: string) => lapBoChungCuNguonQ10Q11TheoNgay(date, 'Asia/Ho_Chi_Minh', c, f, a);

describe('Q10 厭對(招摇) WYG_010-51b..52a independent Q11 per-use Ji + Q5 Đức/Xá', () => {
  it('2026-03-06 §27 marriage: Q4 厭對 Ji, Q5 月徳合 allows waiving exactly 厭對', () => {
    const b = day('2026-03-06');
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_27');
    expect(q.ngoaiLeYemDoiChieuDieuQ10TheoViec.chuHanKyNguon).toBe('厭對');
    expect(
      q.ngoaiLeYemDoiChieuDieuQ10TheoViec.ducNguonQ5.find((x) => x.chuHanQ11 === '月徳合')
        ?.ketQuaNguon,
    ).toBe('KHOP_DIEU_KIEN');
    expect(q.ngoaiLeYemDoiChieuDieuQ10TheoViec.duocBoRiengKyYemDoiChieuDieuQ11).toBe(true);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '厭對',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '厭對',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat).toEqual([]);
    expect(q.duocKetLuanNgay).toBe(false);
  });
  it('2026-03-06 §66 fishing: retain independent 月徳合 Ji while waiving 招搖; §67 boat only 招搖', () => {
    const b = day('2026-03-06');
    const fish = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_66');
    const boat = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_67');
    expect(fish.ngoaiLeYemDoiChieuDieuQ10TheoViec.chuHanKyNguon).toBe('招搖');
    expect(fish.ngoaiLeYemDoiChieuDieuQ10TheoViec.duocBoRiengKyYemDoiChieuDieuQ11).toBe(true);
    expect(fish.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '月徳合',
      '招搖',
    ]);
    expect(fish.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '招搖',
    ]);
    expect(
      fish.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['月徳合']);
    expect(boat.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '招搖',
    ]);
    expect(boat.duocKetLuanNgay).toBe(false);
    expect(
      b.q11.theoMuc[65]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.filter(
        (x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN',
      ).map((x) => x.chuHan),
    ).toEqual(['月徳合', '招搖']);
  });
  it('2026-05-04 TianShe §27 and §66: waive original 厭對/招搖 only; retain TianShe and SinhKhi fishing Ji', () => {
    const b = day('2026-05-04');
    const marriage = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_27');
    const fish = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_66');
    expect(
      marriage.ngoaiLeYemDoiChieuDieuQ10TheoViec.ducNguonQ5.find((x) => x.chuHanQ11 === '天赦')
        ?.ketQuaNguon,
    ).toBe('KHOP_DIEU_KIEN');
    expect(marriage.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual(
      ['厭對'],
    );
    expect(fish.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '天赦',
      '生氣',
      '招搖',
    ]);
    expect(fish.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '招搖',
    ]);
    expect(
      fish.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['天赦', '生氣']);
  });
  it('2026-07-01 month Ngo Q11 月破 and Q5 月徳 co-match, but Q10 尤忌 overrides the virtue', () => {
    const b = day('2026-07-01');
    for (const id of ['Q11:SECTION_27', 'Q11:SECTION_66', 'Q11:SECTION_67']) {
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, id);
      expect(q.ngoaiLeYemDoiChieuDieuQ10TheoViec.trangThaiGioiHan).toBe(
        'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY',
      );
      expect(
        q.ngoaiLeYemDoiChieuDieuQ10TheoViec.ducNguonQ5.find((x) => x.chuHanQ11 === '月徳')
          ?.ketQuaNguon,
      ).toBe('KHOP_DIEU_KIEN');
      expect(q.ngoaiLeYemDoiChieuDieuQ10TheoViec.duocBoRiengKyYemDoiChieuDieuQ11).toBe(false);
      expect(
        q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain(id === 'Q11:SECTION_27' ? '厭對' : '招搖');
      expect(q.duocKetLuanNgay).toBe(false);
    }
    const original = b.q11.theoMuc[26]!.chungNhanTronMenhDeNguon!;
    expect(original.cacMenhDeKy.find((x) => x.chuHan === '月破')?.ketQuaDieuKien).toBe(
      'KHOP_DIEU_KIEN',
    );
  });
  it('tamper Q5 Heavenly Pardon and a Q11 wedding Ji identity is rejected', () => {
    const b = day('2026-05-04');
    const fake = structuredClone(b);
    Object.assign(
      fake.bonYeuToNguonQ5ChoPC31.cacYeuTo.find((x) => x.ma === 'THIEN_XA')!,
      { ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' },
    );
    expect(() => apDungYemDoiChieuDieuGapDucXaQ10(fake, 'Q11:SECTION_27')).toThrow('Q5');
    const wrong = structuredClone(b);
    Object.assign(
      wrong.q11.theoMuc[26]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
        (x) => x.chuHan === '厭對',
      )!,
      { maYeuTo: 'CHIEU_DIEU' },
    );
    expect(() => apDungYemDoiChieuDieuGapDucXaQ10(wrong, 'Q11:SECTION_27')).toThrow('Yếm Đối');
  });
});

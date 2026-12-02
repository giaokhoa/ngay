import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { dieuChinhTaiSatGapDucQ10TheoViec } from './q10-tai-sat-virtue-source-waiver';

const term = new TinhTietKhiService(),
  calendar = new TinhLichService(term, new TinhThoVuongService(term));
const factor = new TinhYeuToNgayService(),
  activities = new DungSuService();
const day = (d: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, 'Asia/Ho_Chi_Minh', calendar, factor, activities);
describe('Q10 WYG_010-41a 災煞: Q5 four 德 and Q11 original Ji; no invented verdict', () => {
  it('07/02/2026: month Dần 開, TianDucHop Q5 matches; §51 may remove ONLY TaiSat Ji, 四耗 survives', () => {
    const b = day('2026-02-07');
    const source = dieuChinhTaiSatGapDucQ10TheoViec(b, 'Q11:SECTION_51');
    expect(source.trangThaiNgay).toBe('KHAI_THANG_DAN_THAN_TI_HOI');
    expect(source.ketQuaKyTaiSatQ11).toBe('TAI_SAT_KHOP_GOC');
    expect(source.ducNguonQ5.find((x) => x.chuHanQ11 === '天徳合')?.ketQuaNguon).toBe(
      'KHOP_DIEU_KIEN',
    );
    expect(source.ducNguonQ5).toHaveLength(4);
    expect(source.coDucKhopNguonTrongNgay).toBe(true);
    expect(source.phepDieuChinh).toBe('BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC');
    expect(source.duocBoRiengKyTaiSatQ11).toBe(true);
    expect(source.duocPhepBoKyKhac).toBe(false);
    expect(source.duocPhepPhoChu).toBe(false);
    expect(source.duocKetLuanNgay).toBe(false);
    expect(
      b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.filter(
        (x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN',
      ).map((x) => x.chuHan),
    ).toEqual(['災煞', '四耗']);
    for (const n of [20, 21, 22, 36]) {
      const military = dieuChinhTaiSatGapDucQ10TheoViec(b, 'Q11:SECTION_' + n);
      expect(military.ketQuaKyTaiSatQ11).toBe('TAI_SAT_KHOP_GOC');
      expect(military.phepDieuChinh).toBe('GIU_KY_QUAN_SU_Y_TE');
      expect(military.duocBoRiengKyTaiSatQ11).toBe(false);
    }
  });

  it('Mãn tháng Mùi on 03/08/2026 Q5 Đức/Hợp grants same waiver; other source month/year date cannot', () => {
    const valid = dieuChinhTaiSatGapDucQ10TheoViec(day('2026-08-03'), 'Q11:SECTION_51');
    expect(valid.trangThaiNgay).toBe('MAN_THANG_THIN_TUAT_SUU_MUI');
    expect(valid.duocBoRiengKyTaiSatQ11).toBe(true);
    const no = dieuChinhTaiSatGapDucQ10TheoViec(day('2026-02-06'), 'Q11:SECTION_51');
    expect(no.trangThaiNgay).toBe('KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG');
    expect(no.duocBoRiengKyTaiSatQ11).toBe(false);
    expect(no.duocKetLuanNgay).toBe(false);
  });

  it('Q5 original four-virtue witness and Q11 TaiSat source cannot be forged', () => {
    const b = day('2026-02-07');
    const f = structuredClone(b);
    const tai = f.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
      (x) => x.chuHan === '災煞',
    )!;
    Object.assign(tai, { maYeuTo: 'NGUYET_SAT' });
    expect(() => dieuChinhTaiSatGapDucQ10TheoViec(f, 'Q11:SECTION_51')).toThrow('Tai Sát');
    const g = structuredClone(b);
    const q5 = g.bonYeuToNguonQ5ChoPC31.cacYeuTo.find((x) => x.ma === 'THIEN_DUC_HOP')!;
    Object.assign(q5, { ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' });
    expect(() => dieuChinhTaiSatGapDucQ10TheoViec(g, 'Q11:SECTION_51')).toThrow('tứ Đức');
  });
});

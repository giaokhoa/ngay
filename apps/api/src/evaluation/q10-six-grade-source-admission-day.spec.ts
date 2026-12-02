import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { xetLoaiTruSauDangQ10TheoViec } from './q10-six-grade-source-admission-day';

const terms = new TinhTietKhiService();
const calendar = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (iso: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(iso, zone, calendar, factors, activities);

describe('Q10 six grades actual original exclusions before weighing (WYG_010-33b..34a+62b..63a)', () => {
  it('separate 兵禁, 大煞, 血忌 verified original source Ji cannot be canceled by a generic six-grade route', () => {
    const cases = [
      { iso: '2026-01-06', id: 'Q11:SECTION_20', factor: '兵禁' },
      { iso: '2026-01-06', id: 'Q11:SECTION_22', factor: '兵禁' },
      { iso: '2026-01-11', id: 'Q11:SECTION_21', factor: '大煞' },
      { iso: '2026-01-14', id: 'Q11:SECTION_38', factor: '血忌' },
    ];
    for (const { iso, id, factor } of cases) {
      const b = day(iso);
      const result = xetLoaiTruSauDangQ10TheoViec(b, id);
      expect(result.maNguon).toBe('Q10:WYG_010-33b..34a+62b..63a');
      expect(result.ngayDanSu).toBe(iso);
      expect(result.lyDoLoTrinhSauDangBiChan).toContain('KY_CHUYEN_BIET_GAP_DUC_VAN_KY');
      expect(result.nhanToKyChuyenBietTrungNgay).toContain(factor);
      expect(result.trangThai).toBe('DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG');
      expect(result.duocPhepDungSauDang).toBe(false);
      expect(result.duocPhepBoKyChuyenBiet).toBe(false);
      expect(result.duocKetLuanNgay).toBe(false);
      // Same day but an unrelated Q11 use has no "borrowed" military/acupuncture taboo.
      const other = xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_51');
      expect(other.nhanToKyChuyenBietTrungNgay).toHaveLength(0);
    }
  });

  it('actual whole-day 建/破 excludes the six grades; other stable officers remain UNKNOWN, not admitted', () => {
    let excluded = 0;
    let unknown = 0;
    for (let i = 0; i < 90; i++) {
      const iso = congNgayDanSu('2026-03-01', i);
      const b = day(iso);
      const result = xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_51');
      const eligibleToExclude =
        b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0 &&
        [ThapNhiTruc.KIEN, ThapNhiTruc.PHA].includes(b.q10.ngay.trucTaiGiuaNgay);
      expect(result.lyDoLoTrinhSauDangBiChan.includes('NGAY_KIEN_PHA_NGOAI_SAU_DANG')).toBe(
        eligibleToExclude,
      );
      expect(result.duocPhepDungSauDang).toBe(false);
      expect(result.duocKetLuanNgay).toBe(false);
      if (eligibleToExclude) excluded++;
      else unknown++;
    }
    expect(excluded).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
  }, 18000);

  it('Q10 source forgery, wrong source section, invented publication permission all fail closed', () => {
    const b = day('2026-01-06');
    expect(xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_22').nhanToKyChuyenBietTrungNgay).toEqual([
      '兵禁',
    ]);
    expect(() => xetLoaiTruSauDangQ10TheoViec(b, 'Q11:SECTION_00')).toThrow('Q10 sáu đẳng');
    const forgedGrade = structuredClone(b);
    Object.assign(forgedGrade.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
      duocPhepPhoChu: true,
    });
    expect(() => xetLoaiTruSauDangQ10TheoViec(forgedGrade, 'Q11:SECTION_22')).toThrow(
      'Q10 sáu đẳng',
    );
    const forgedSpecial = structuredClone(b);
    Object.assign(forgedSpecial.kyChuyenBietKhongHoaGiaiQ10.bonNhomViecVaBayDieuKien[2]!, {
      ketQuaKiemChungQ10: 'KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT',
    });
    expect(() => xetLoaiTruSauDangQ10TheoViec(forgedSpecial, 'Q11:SECTION_22')).toThrow(
      'Q10 sáu đẳng',
    );
    const forgedDay = structuredClone(b);
    Object.assign(forgedDay.kyChuyenBietKhongHoaGiaiQ10, { ngayDanSu: '2026-01-07' });
    expect(() => xetLoaiTruSauDangQ10TheoViec(forgedDay, 'Q11:SECTION_22')).toThrow('Q10 sáu đẳng');
  });
});

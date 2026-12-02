import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { kiemTraKetQuaLuanHiepKyTruocCongBo } from '../date-selection/selection-outcome';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapAdapterQ10A4KhongCongBo } from './q10-a4-canonical-shadow-adapter';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const day = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, activities);

describe('A4 M4 — Q10/Q11 same-bundle → canonical outcome SHADOW adapter, not wired to production', () => {
  it.each(['2026-11-29', '2028-02-29'] as const)(
    '%s: canonical admission accepts explicitly undecided source outcome',
    (date) => {
      const bundle = day(date);
      const adapter = lapAdapterQ10A4KhongCongBo(bundle);
      expect(adapter.ngayDanSu).toBe(date);
      expect(adapter.muiGio).toBe('Asia/Ho_Chi_Minh');
      expect(adapter.ketQuaCanonical.bangChung.gioiHanPhamVi).toContain('Asia/Ho_Chi_Minh');
      expect(adapter.maMucNguon).toBe('Q11:SECTION_36');
      expect(adapter.soKhoanQ10).toBe(31);
      expect(adapter.cheDo).toBe('SHADOW_ONLY_KHONG_NOI_PRODUCTION');
      expect(adapter.choPhepPhoChu).toBe(false);
      expect(adapter.choPhepChonNgay).toBe(false);
      expect(adapter.chanDoChuaOracle).toContain('Q10_PC01_CHUA_CO_BA_NGAY_ORACLE_NGUON_DOC_LAP');
      expect(adapter.chanDoChuaOracle).toContain('Q10_PC02_PC31_NGOAI_LE_CHUYEN_KY_CHUA_KHOA');
      expect(adapter.ketQuaCanonical.phoChu.loai).toBe('CHUA_KET_LUAN');
      expect(adapter.ketQuaCanonical.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
      expect(adapter.ketQuaCanonical.trangThaiChungMinh).toBe('CHUA_KHOA_NGUON');
      expect(kiemTraKetQuaLuanHiepKyTruocCongBo(adapter.ketQuaCanonical)).toEqual([]);
      expect(bundle.soLanTinhYeuToNgay).toBe(1);
    },
  );

  it('a Jie boundary preserves missing civil-day context rather than taking noon as source oracle', () => {
    const adapter = lapAdapterQ10A4KhongCongBo(day('2026-02-04'));
    expect(adapter.ketQuaCanonical.trangThaiChungMinh).toBe('THIEU_NGU_CANH');
    expect(adapter.chanDoChuaOracle).toContain('GIAO_TIET_CHUA_CHUNG_THUC_CA_NGAY');
    expect(adapter.choPhepPhoChu).toBe(false);
  });

  it.each(['UTC', 'America/Los_Angeles', 'Asia/Ho_Chi_Minh'])(
    'preserves timezone %s across M4 shadow canonical contract',
    (zone) => {
      const bundle = day('2026-02-04', zone);
      const adapter = lapAdapterQ10A4KhongCongBo(bundle);
      expect(adapter.muiGio).toBe(zone);
      expect(adapter.ketQuaCanonical.bangChung.gioiHanPhamVi).toContain(zone);
      expect(adapter.choPhepChonNgay).toBe(false);
      expect(adapter.choPhepPhoChu).toBe(false);
    },
  );

  it('source-only Q10 grade cannot forge a canonical Nên/Kị or chosen-day outcome', () => {
    const adapter = lapAdapterQ10A4KhongCongBo(day('2026-11-29'));
    const forbidden = {
      ...adapter.ketQuaCanonical,
      phoChu: { loai: 'NEN' as const, quyTacQ10: ['Q10:PHO_CHU_01'] },
      khaNangTuyenChon: 'DU_DIEU_KIEN_TRONG_PHAM_VI' as const,
    };
    const rejected = kiemTraKetQuaLuanHiepKyTruocCongBo(forbidden);
    expect(rejected.some((s) => s.includes('Chưa khóa chứng cứ'))).toBe(true);
    const fakedFull = {
      ...forbidden,
      trangThaiChungMinh: 'DA_KHOA_TRONG_PHAM_VI' as const,
      bangChung: {
        ...forbidden.bangChung,
        quyTacQ10: ['Q10:PHO_CHU_01'],
      },
    };
    const stillRejected = kiemTraKetQuaLuanHiepKyTruocCongBo(fakedFull);
    expect(stillRejected.some((s) => s.includes('Q10'))).toBe(true);
  });
});

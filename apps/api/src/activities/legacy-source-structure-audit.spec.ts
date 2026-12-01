import { describe, expect, it } from 'vitest';
import { DungSuService } from './activities.service';
import { LoaiCongViec, TacDongDungSu } from './activity-rule';
import { MaYeuTo } from '../factors/domain/factor-code';
import { kiemTraQuyTacDiSanTruocKhoiDong } from './legacy-source-structure-audit';

const real = new DungSuService();
const first = real.layQuyTac(LoaiCongViec.KHAI_TRUONG)[0]!;

describe('D1.7: structural integrity of real 38 legacy vertical source rules at startup', () => {
  it('the 38 native services have valid source IDs/shapes without gaining Q10 whole-day oracle', () => {
    const report = kiemTraQuyTacDiSanTruocKhoiDong(real);
    expect(report.soVerticalHienTai).toBe(38);
    expect(report.soVerticalDaKiemCauTruc).toBe(38);
    expect(report.soQuyTacDaKiemCauTruc).toBeGreaterThan(300);
    expect(report.phamVi).toBe('DI_SAN_CHI_KIEM_CAU_TRUC_KHONG_PHAI_ORACLE_Q10_Q11');
    expect(report.soQuyTacDuocCapOracleQ10).toBe(0);
    expect(report.loi).toEqual([]);
  });

  it('refuses any duplicate ID or a rule attached to the wrong vertical', () => {
    for (const extra of [first, { ...first, congViec: LoaiCongViec.AN_TANG }]) {
      const fake = {
        layQuyTac: (activity: LoaiCongViec) =>
          activity === LoaiCongViec.KHAI_TRUONG
            ? [...real.layQuyTac(activity), extra]
            : real.layQuyTac(activity),
      };
      expect(kiemTraQuyTacDiSanTruocKhoiDong(fake).loi.join(' ')).toContain('Rule ID');
    }
  });

  it('rejects a bogus factor, type, extra parameter, invalid lunar date or effect', () => {
    const broken = [
      { ...first, dieuKien: { loai: 'YEU_TO', ma: 'FAKE_FACTOR' as MaYeuTo } },
      { ...first, dieuKien: { loai: 'THO_VUONG', ma: 'INVENTED' } },
      { ...first, dieuKien: { loai: 'NGAY_AM', ngay: 31 } },
      { ...first, dieuKien: { loai: 'TRUC', truc: 'NGUY_BIEN_THE' } },
      { ...first, tacDong: 'TOT_NHAT' as TacDongDungSu },
    ];
    for (const rule of broken) {
      const fake = {
        layQuyTac: (activity: LoaiCongViec) =>
          activity === LoaiCongViec.KHAI_TRUONG
            ? [rule as typeof first, ...real.layQuyTac(activity).slice(1)]
            : real.layQuyTac(activity),
      };
      expect(kiemTraQuyTacDiSanTruocKhoiDong(fake).loi.length).toBeGreaterThan(0);
    }
  });

  it('rejects forged Hán source as Vietnamese, missing source or wrong volume/page', () => {
    const examples = [
      { ...first, nguon: [] },
      { ...first, nguon: [{ ...first.nguon[0]!, tap: 2 }] },
      { ...first, nguon: [{ ...first.nguon[0]!, quyen: 37 }] },
      { ...first, nguon: [{ ...first.nguon[0]!, trang: 0 }] },
      { ...first, nguon: [{ ...first.nguon[0]!, loaiNguon: 'FAKE' as never }] },
    ];
    for (const row of examples) {
      const fake = {
        layQuyTac: (activity: LoaiCongViec) =>
          activity === LoaiCongViec.KHAI_TRUONG
            ? [row, ...real.layQuyTac(activity).slice(1)]
            : real.layQuyTac(activity),
      };
      const report = kiemTraQuyTacDiSanTruocKhoiDong(fake);
      expect(report.loi.length).toBeGreaterThan(0);
    }
  });

  it('never treats an incomplete original-Q11 section audit as safe or full source closure', () => {
    const result = kiemTraQuyTacDiSanTruocKhoiDong();
    expect(result.phamVi).not.toContain('ORACLE_DAY_DU');
    expect(result.soQuyTacDuocCapOracleQ10).toBe(0);
    expect(result).not.toHaveProperty('quyTacChonNgay');
    expect(result).not.toHaveProperty('tiLeHoanThanhSach');
  });
});

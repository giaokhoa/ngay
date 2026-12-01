import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { LoaiNguon } from './source-reference';
import { taoPhienBanKhoNguonHiepKy } from './hiep-ky-source-build-revision';

const original = new DungSuService();

describe('D1.7 build sourceRegistryRevision: all 36-volume original source and existing 38 rule arrays', () => {
  it('is deterministic across independent instances/order, with canonical 36/31/73/60/4/38 axes', () => {
    const first = taoPhienBanKhoNguonHiepKy();
    const second = taoPhienBanKhoNguonHiepKy(original);
    expect(first).toEqual(second);
    expect(first).toMatchObject({
      schema: 'HIEP_KY_SOURCE_REGISTRY_V1',
      soQuyen: 36,
      soThanTheoTrucQ4: 22,
      soThangBatTuongQ4: 12,
      soCapHanBatTuongQ4: 150,
      soCapVietBatTuongQ4: 152,
      soSaiKhacBatTuongChuaKhoaQ4: 3,
      soDongGioQ32DaKhoaNguon: 60,
      soOGioQ32DaKhoaNguon: 720,
      soDongGioQ32DaRaSoatHaiBan: 58,
      soOQ32Dau5ChiCoVietHanThieuThan: 1,
      soOQ32Tiep5KhacChuThanHan: 1,
      soOQ32Ngay11Den15KhacChuThanHan: 1,
      soOQ32Ngay16Den20HanThieuBaoQuang: 1,
      soOQ32Ngay21Den25HanBoCucTach: 2,
      soOQ32Ngay26Den30HanBoCucTach: 3,
      soOQ32Ngay31Den35HanBoCucTach: 4,
      soOQ32Ngay31Den35HanThieuBaoQuang: 1,
      soOQ32Ngay37Den40HanBoCucTach: 3,
      soOQ32Ngay41Den45HanBoCucTach: 1,
      soOQ32Ngay46Den50HanBoCucTach: 3,
      soOQ32Ngay51Den55HanBoCucTach: 2,
      soOQ32Ngay51Den55HanGhiVuongDuong: 1,
      soOQ32Ngay56Den60HanBoCucTach: 6,
      soOQ32Ngay56Den60HanThieuNgocDuong: 1,
      soOQ32Ngay46Den50HanKhacThan: 2,
      soOQ32Ngay46Den50HanThieuThan: 1,
      soOQ32Ngay46Den50HanGhiLaVu: 1,
      soNguonMauThuongQ5CoRanhNgayBiChan: 1,
      soOracleNgayMauThuongQ5: 0,
      soKhoanQ10: 31,
      soMucQ11: 73,
      soCapTuongChuQ33: 60,
      soMenhDeTruocBangQ33: 4,
      soMenhDeTuTaoQ33: 8,
      soVerticalDiSan: 38,
      duocPhepKetLuanNgay: false,
    });
    expect(first.fingerprintSha256).toMatch(/^[0-9a-f]{64}$/);
    expect(first.maPhienBan).toBe('HIEP_KY_SOURCE_REGISTRY_V1:' + first.fingerprintSha256);
    expect(first.maPhienBan).not.toContain('DOB');
  });

  it('different ORIGINAL legacy rule definitions change build hash, never fake a complete source oracle', () => {
    const originalRevision = taoPhienBanKhoNguonHiepKy(original);
    const edited = {
      layQuyTac: (vertical: LoaiCongViec) => {
        const rules = original.layQuyTac(vertical);
        return vertical === LoaiCongViec.KHAI_TRUONG
          ? [{ ...rules[0]!, moTa: 'NOOP' }, ...rules.slice(1)]
          : rules;
      },
    };
    // Structural fields remain valid and all sources identical;
    // the content still changes the revision (NOOP is an extra code key).
    const patched = taoPhienBanKhoNguonHiepKy(edited);
    expect(patched.maPhienBan).not.toBe(originalRevision.maPhienBan);
    expect(patched.duocPhepKetLuanNgay).toBe(false);
    expect(patched.soKhoanQ10).toBe(31);
  });

  it('cannot create a verified build revision for fake source-volume/crosswalk/unnamed rule', () => {
    const bad = {
      layQuyTac: (vertical: LoaiCongViec) => {
        const rules = original.layQuyTac(vertical);
        return vertical === LoaiCongViec.KHAI_TRUONG
          ? [{ ...rules[0]!, ma: 'FAKE Q10 RULE' }, ...rules.slice(1)]
          : rules;
      },
    };
    expect(() => taoPhienBanKhoNguonHiepKy(bad)).toThrow('Không thể tạo sourceRegistryRevision');
    const wrongSource = {
      layQuyTac: (vertical: LoaiCongViec) => {
        const rules = original.layQuyTac(vertical);
        return vertical === LoaiCongViec.KHAI_TRUONG
          ? [
              {
                ...rules[0]!,
                nguon: [
                  {
                    loaiNguon: LoaiNguon.BAN_VIET,
                    tap: 2,
                    quyen: 11,
                    trang: 123,
                    daXacMinh: true,
                  },
                ],
              },
              ...rules.slice(1),
            ]
          : rules;
      },
    };
    expect(() => taoPhienBanKhoNguonHiepKy(wrongSource)).toThrow('sourceRegistryRevision');
  });

  it('an extra legacy rule with a valid source must change the hash but not enable Q10', () => {
    const extra = {
      layQuyTac: (vertical: LoaiCongViec) => {
        const rules = original.layQuyTac(vertical);
        return vertical === LoaiCongViec.KHAI_TRUONG
          ? [...rules, { ...rules[0]!, ma: 'SOURCE_ONLY_EXTRA_TEST' }]
          : rules;
      },
    };
    const revision = taoPhienBanKhoNguonHiepKy(extra);
    expect(revision).not.toEqual(taoPhienBanKhoNguonHiepKy(original));
    expect(revision.duocPhepKetLuanNgay).toBe(false);
  });

  it('the revision is purely static source and does not read personal year, timezone or a civil day', () => {
    const record = taoPhienBanKhoNguonHiepKy();
    expect(record).not.toHaveProperty('ngayDanSu');
    expect(record).not.toHaveProperty('namSinh');
    expect(record).not.toHaveProperty('muiGio');
    expect(record).not.toHaveProperty('ruleRevisionQ10DaKhoa');
    expect(record.duocPhepKetLuanNgay).toBe(false);
  });
});

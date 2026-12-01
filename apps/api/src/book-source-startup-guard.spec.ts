import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from './bootstrap';
import { xacNhanRegistryHiepKyTruocKhoiDong } from './book-source-startup-guard';
import { lapBaoCaoCauTrucHiepKy } from './sources/hiep-ky-rule-admission';

describe('D1.7: one Hiệp Kỷ source registry is ACTUALLY checked before HTTP boot', () => {
  const genuine = lapBaoCaoCauTrucHiepKy();

  it('checks actual source registry of 36 books, 31 Q10, 73 Q11 and 60 Q33 rows', () => {
    expect(genuine.loi).toEqual([]);
    expect(genuine).toMatchObject({
      soQuyen: 36,
      soKhoanPhoChuDaDinhVi: 31,
      soMucDungSuNguonQ11: 73,
      soCapTuongChuQ33DaDocViet: 60,
      soCapTuongChuQ33DaDoiChieuHan: 60,
      soCapTuongChuQ33ChuaDoiChieuHan: 0,
      soCapTuongChuQ33DuocPhepKetLuanNgay: 0,
      soMenhDeMoBangQ33DaDoiChieu: 4,
      soMenhDeMoBangQ33DuocPhepKetLuanNgay: 0,
    });
    expect(() => xacNhanRegistryHiepKyTruocKhoiDong()).not.toThrow();
    expect(() => xacNhanRegistryHiepKyTruocKhoiDong(genuine)).not.toThrow();
  });

  it('fails loud before Nest app boot on a missing/unknown source dependency', () => {
    expect(() =>
      xacNhanRegistryHiepKyTruocKhoiDong({
        ...genuine,
        loi: ['Q33:TRUOC_BANG:FAKE không thuộc nguồn đã đọc'],
      }),
    ).toThrow('BOOK_SOURCE_REGISTRY_STARTUP_BLOCKED: Q33:TRUOC_BANG:FAKE');
  });

  it('does not allow a 36-volume source registry silently drop or duplicate volumes', () => {
    for (const count of [35, 37, 0]) {
      expect(() =>
        xacNhanRegistryHiepKyTruocKhoiDong({
          ...genuine,
          soQuyen: count,
        }),
      ).toThrow('Sai số quyển');
    }
  });

  it('does not allow 31 Q10 or 73 Q11 source clauses to be advertised without their identities', () => {
    for (const count of [0, 30, 32]) {
      expect(() =>
        xacNhanRegistryHiepKyTruocKhoiDong({
          ...genuine,
          soKhoanPhoChuDaDinhVi: count,
        }),
      ).toThrow('31 khoản');
    }
    for (const count of [0, 72, 74]) {
      expect(() =>
        xacNhanRegistryHiepKyTruocKhoiDong({
          ...genuine,
          soMucDungSuNguonQ11: count,
        }),
      ).toThrow('73 mục');
    }
  });

  it('does not permit a forged Han/Viet coverage equation or false full-day oracle coverage', () => {
    for (const bad of [
      { soCapTuongChuQ33DaDoiChieuHan: 59 },
      { soCapTuongChuQ33ChuaDoiChieuHan: 1 },
      { soCapTuongChuQ33DuocPhepKetLuanNgay: 61 },
      { soMenhDeMoBangQ33DuocPhepKetLuanNgay: 5 },
    ]) {
      expect(() =>
        xacNhanRegistryHiepKyTruocKhoiDong({
          ...genuine,
          ...bad,
        }),
      ).toThrow('BOOK_SOURCE_REGISTRY_STARTUP_BLOCKED');
    }
  });

  it('pre-start gate rejects an injected corrupted legacy rule catalog', () => {
    const structural = {
      soVerticalHienTai: 38,
      soVerticalDaKiemCauTruc: 38,
      soQuyTacDaKiemCauTruc: 500,
      phamVi: 'DI_SAN_CHI_KIEM_CAU_TRUC_KHONG_PHAI_ORACLE_Q10_Q11' as const,
      soQuyTacDuocCapOracleQ10: 0 as const,
      loi: ['Rule ID trùng, sai tên hoặc sai vertical AN_TANG'],
    };
    expect(() => xacNhanRegistryHiepKyTruocKhoiDong(genuine, structural)).toThrow(
      'BOOK_SOURCE_REGISTRY_STARTUP_BLOCKED: Rule ID trùng',
    );
    const clean = { ...structural, loi: [] };
    expect(() => xacNhanRegistryHiepKyTruocKhoiDong(genuine, clean)).not.toThrow();
    expect(() =>
      xacNhanRegistryHiepKyTruocKhoiDong(genuine, {
        ...clean,
        soVerticalHienTai: 37,
      }),
    ).toThrow('Sai phạm vi hoặc số nghiệp vụ');
    expect(() =>
      xacNhanRegistryHiepKyTruocKhoiDong(genuine, {
        ...clean,
        soQuyTacDuocCapOracleQ10: 1 as never,
      }),
    ).toThrow('Sai phạm vi hoặc số nghiệp vụ');
  });

  it('does not claim source coverage means Q10 final Yi/Ji completeness', () => {
    expect(genuine.soCapTuongChuQ33DaDoiChieuHan).toBe(60);
    expect(genuine.soCapTuongChuQ33DuocPhepKetLuanNgay).toBe(0);
    expect(genuine.soMenhDeMoBangQ33DuocPhepKetLuanNgay).toBe(0);
  });
});

describe('D1.7 source gate is in actual Nest bootstrap', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });

  it('boots with real registry and still exposes Q33 source-only results, no date verdict', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const response = await fetch((await app.getUrl()) + '/book/volumes/33/source-evidence');
    expect(response.status).toBe(200);
    const result = (await response.json()) as {
      quyen: number;
      duocPhepKetLuanNgay: boolean;
      soDongDuocPhepKetLuanNgay: number;
    };
    expect(result.quyen).toBe(33);
    expect(result.duocPhepKetLuanNgay).toBe(false);
    expect(result.soDongDuocPhepKetLuanNgay).toBe(0);
  }, 30000);
});

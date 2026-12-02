/**
 * A5 #444 D-M4-01/D-M4-02 — EXECUTABLE expected-failure QA acceptance.
 *
 * "it.fails" means the desired security property is CURRENTLY BROKEN.
 * Vitest reports these expected failures as handled, NOT as a production pass.
 * Once the integrator fixes the public helpers, remove ".fails" and
 * rerun, then mark the M4 source-ingress gate ACCEPT.
 *
 * Pinned source revisions come from independently opened ORIGINAL Hán
 * Q10 WYG_010-73b..77a and Q11 WYG_011-6a..25b; they are not produced by
 * source-pages.ts nor by a sibling agent implementation.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  taoDuongDanTraNguonTheoNgay,
  taoDuongDanTraNguonTheoViecTrongNgay,
} from './source-deep-links';
import { layTrangChungCuNguonQ11 } from './source-pages';

const DAY = '2028-02-29';
const WORK = 'Q11:SECTION_36';
const ZONE = 'America/Los_Angeles';
const Q10_SHA = '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5';
const Q11_SHA = 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';
const PINNED = `Q10:${Q10_SHA};Q11:${Q11_SHA}`;

function sourcePage() {
  return {
    maMucNguonQ11: WORK,
    tuNgay: DAY,
    denNgay: DAY,
    muiGio: ZONE,
    soDong: 1,
    conTroTiepTheo: null,
    ketLuanToanKhoang: 'CHUA_DU_ORACLE_Q10_Q11',
    duocPhepXepHangNgay: false,
    ngayDaDuocChon: [],
    dong: [
      {
        ngayIso: DAY,
        phamVi: 'CHUNG_CU_NGUON_CHUA_DU_PHO_CHU',
        chungCuNguon: {
          trangThaiMucDaChonPC01: {
            maMucNguon: WORK,
            daKhoaVanBanNguonQ11: true,
            soMenhDeGocChuaDinhNguonTrongNgay: 1,
            duDieuKienNguonQ11TheoNgay: false,
            daKhoaCanCatHungQ10: false,
            duocKetLuanNgay: false,
          },
          trangThaiNguonNgayPC01: {
            soMucQ11DaKhoaVanBan: 73,
            soMucQ11DaKhoaDieuKienTrongNgay: 37,
            soMucQ11ChuaKhoaDieuKienTrongNgay: 36,
            soMenhDeGocChuaKhoaDieuKienTrongNgay: 56,
            soNhomMenhDeGocChuaKhoa: 0,
            namNhomMenhDeGocChuaKhoaXuatHienNhieu: [],
            daKhoaCanCatHungVaNgoaiLeQ10: false,
            duocQuyetDinhChuNenKy: false,
          },
          soDieuKienNenNguonKhop: 0,
          soDieuKienKyNguonKhop: 1,
          lyDoChan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
          duocKetLuanNgay: false,
        },
        ketQua: {
          maDungSu: WORK,
          ngayIso: DAY,
          ruleRevision: PINNED,
          trangThaiChungMinh: 'CHUA_KHOA_NGUON',
          phoChu: { loai: 'CHUA_KET_LUAN' },
          khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
          bangChung: { gioiHanPhamVi: 'SOURCE_ONLY_NO_FINAL_Q10_DAY_ORACLE' },
        },
      },
    ],
  };
}

function mockApi(page: unknown) {
  const fake = vi.fn(async () => ({ ok: true, json: async () => page }));
  vi.stubGlobal('fetch', fake);
  return fake;
}

afterEach(() => vi.unstubAllGlobals());

describe('A5 M4 reproducible defects: expected failure until integrator fixes', () => {
  it('accepts original pinned source with UNKNOWN outcome (baseline for corruption tests)', async () => {
    const fake = mockApi(sourcePage());
    const result = await layTrangChungCuNguonQ11(WORK, DAY, DAY, ZONE, undefined, 1);
    expect(result.dong[0]?.ketQua.ruleRevision).toBe(PINNED);
    expect(result.dong[0]?.ketQua.trangThaiChungMinh).toBe('CHUA_KHOA_NGUON');
    expect(result.duocPhepXepHangNgay).toBe(false);
    expect(fake).toHaveBeenCalledTimes(1);
  });

  it.fails('D-M4-01/J2: day→work source link MUST retain caller IANA', () => {
    // Contract for integrator: the third parameter must be the explicit zone.
    const link = (
      taoDuongDanTraNguonTheoViecTrongNgay as (day: string, section: string, zone: string) => string
    )(DAY, WORK, ZONE);
    const params = new URLSearchParams(link.split('?')[1]);
    expect(params.get('muiGio')).toBe(ZONE);
    expect(params.get('tuNgay')).toBe(DAY);
    expect(params.get('denNgay')).toBe(DAY);
  });

  it.fails('D-M4-01/J4: day→original source link MUST retain caller IANA', () => {
    const link = (
      taoDuongDanTraNguonTheoNgay as (day: string, section: string, zone: string) => string
    )(DAY, WORK, ZONE);
    const params = new URLSearchParams(link.split('?')[1]);
    expect(params.get('muiGio')).toBe(ZONE);
    expect(params.get('ngayDanSu')).toBe(DAY);
  });

  it.fails(
    'D-M4-02: page transport MUST reject forged Q10/Q11 SHA even if both are 64-hex',
    async () => {
      const page = sourcePage();
      page.dong[0]!.ketQua.ruleRevision = 'Q10:' + '0'.repeat(64) + ';Q11:' + 'f'.repeat(64);
      mockApi(page);
      await expect(layTrangChungCuNguonQ11(WORK, DAY, DAY, ZONE, undefined, 1)).rejects.toThrow();
    },
  );

  it.fails(
    'D-M4-02: page transport MUST reject legacy TOT as forged book proof status',
    async () => {
      const page = sourcePage();
      page.dong[0]!.ketQua.trangThaiChungMinh = 'TOT';
      mockApi(page);
      await expect(layTrangChungCuNguonQ11(WORK, DAY, DAY, ZONE, undefined, 1)).rejects.toThrow();
    },
  );
});

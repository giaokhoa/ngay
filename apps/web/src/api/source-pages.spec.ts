import { afterEach, describe, expect, it, vi } from 'vitest';
import { layTrangChungCuNguonQ11 } from './source-pages';

const maMucNguonQ11 = 'Q11:SECTION_51';
const tuNgay = '2028-02-28';
const denNgay = '2028-03-02';
const muiGio = 'Asia/Ho_Chi_Minh';
const revision =
  'Q10:48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5;Q11:b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';

function sample(conTro?: string) {
  const days = conTro === undefined ? ['2028-02-28', '2028-02-29'] : ['2028-03-01', '2028-03-02'];
  return {
    maMucNguonQ11,
    tuNgay,
    denNgay,
    muiGio,
    soDong: 2,
    conTroTiepTheo: conTro === undefined ? '2028-03-01' : null,
    ketLuanToanKhoang: 'CHUA_DU_ORACLE_Q10_Q11',
    duocPhepXepHangNgay: false,
    ngayDaDuocChon: [],
    dong: days.map((ngayIso) => ({
      ngayIso,
      phamVi: 'CHUNG_CU_NGUON_CHUA_DU_PHO_CHU',
      chungCuNguon: {
        trangThaiMucDaChonPC01: {
          maMucNguon: maMucNguonQ11,
          daKhoaVanBanNguonQ11: true,
          soMenhDeGocChuaDinhNguonTrongNgay: 2,
          duDieuKienNguonQ11TheoNgay: false,
          daKhoaCanCatHungQ10: false,
          duocKetLuanNgay: false,
        },
        trangThaiNguonNgayPC01: {
          soMucQ11DaKhoaVanBan: 73,
          soMucQ11DaKhoaDieuKienTrongNgay: 37,
          soMucQ11ChuaKhoaDieuKienTrongNgay: 36,
          soMenhDeGocChuaKhoaDieuKienTrongNgay: 56,
          soNhomMenhDeGocChuaKhoa: 21,
          namNhomMenhDeGocChuaKhoaXuatHienNhieu: [
            ['土王用事後', 'THO_VUONG', 15],
            ['母倉', 'YEU_TO', 4],
            ['臨日', 'CHUA_KHOA', 4],
            ['兵吉', 'CHUA_KHOA', 3],
            ['兵寶', 'CHUA_KHOA', 3],
          ].map(([chuHan, loai, count]) => ({
            chuHan,
            loai,
            soLanChuaKhoa: Number(count),
            soMucLienQuan: Number(count),
            mucLienQuan: Array.from({ length: Number(count) }, (_, i) => ({
              maMucNguon: 'Q11:SECTION_' + String(i + 1).padStart(2, '0'),
              trangHanMoDau: '16a',
              trangViet: 853,
            })),
          })),
          daKhoaCanCatHungVaNgoaiLeQ10: false,
          duocQuyetDinhChuNenKy: false,
        },
        soDieuKienNenNguonKhop: 0,
        soDieuKienKyNguonKhop: 1,
        lyDoChan: ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'],
        duocKetLuanNgay: false,
      },
      ketQua: {
        maDungSu: maMucNguonQ11,
        ngayIso,
        ruleRevision: revision,
        trangThaiChungMinh: 'CHUA_KHOA_NGUON',
        phoChu: { loai: 'CHUA_KET_LUAN' },
        khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
        bangChung: { gioiHanPhamVi: 'Q10 full-day oracle chưa đủ' },
      },
    })),
  };
}
function stubFetch(result: unknown) {
  const fetcher = vi.fn(async (input: string, init?: { signal?: AbortSignal }) => {
    if (!input || init?.signal?.aborted) throw new Error('Source request was aborted');
    return { ok: true, json: async () => result };
  });
  vi.stubGlobal('fetch', fetcher);
  return fetcher;
}
afterEach(() => vi.unstubAllGlobals());

describe('D5 web source pagination only; no good-day selection', () => {
  it('requests a source page with no birth date, accepts leap-day and keeps Q10 blocked', async () => {
    const fetcher = stubFetch(sample());
    const page = await layTrangChungCuNguonQ11(
      maMucNguonQ11,
      tuNgay,
      denNgay,
      muiGio,
      undefined,
      2,
    );
    expect(page.dong.map((x) => x.ngayIso)).toEqual(['2028-02-28', '2028-02-29']);
    expect(page.dong[0]?.chungCuNguon).toMatchObject({
      soDieuKienNenNguonKhop: 0,
      soDieuKienKyNguonKhop: 1,
      duocKetLuanNgay: false,
    });
    expect(page.dong[0]?.chungCuNguon.trangThaiNguonNgayPC01).toMatchObject({
      soMucQ11DaKhoaVanBan: 73,
      soMucQ11DaKhoaDieuKienTrongNgay: 37,
      soMucQ11ChuaKhoaDieuKienTrongNgay: 36,
      soNhomMenhDeGocChuaKhoa: 21,
      namNhomMenhDeGocChuaKhoaXuatHienNhieu: expect.arrayContaining([
        expect.objectContaining({ chuHan: '土王用事後', soMucLienQuan: 15 }),
      ]),
      daKhoaCanCatHungVaNgoaiLeQ10: false,
      duocQuyetDinhChuNenKy: false,
    });
    expect(page.duocPhepXepHangNgay).toBe(false);
    expect(page.ngayDaDuocChon).toEqual([]);
    expect(page.conTroTiepTheo).toBe('2028-03-01');
    const url = fetcher.mock.calls[0]![0] as unknown as string;
    expect(url).toContain('activity-source-pages?');
    expect(url).toContain('gioiHan=2');
    expect(url).not.toContain('namSinh');
    expect(page).not.toHaveProperty('ngayTot');
  });
  it('fetches the next page only at the returned date cursor, no duplicated month day', async () => {
    const fetcher = stubFetch(sample('2028-03-01'));
    const page = await layTrangChungCuNguonQ11(
      maMucNguonQ11,
      tuNgay,
      denNgay,
      muiGio,
      '2028-03-01',
      2,
    );
    expect(page.dong.map((x) => x.ngayIso)).toEqual(['2028-03-01', '2028-03-02']);
    expect(page.conTroTiepTheo).toBeNull();
    expect(fetcher.mock.calls[0]![0]).toContain('conTro=2028-03-01');
  });
  it('rejects invalid source ID, 367-day range, page size, cursor, or nonexistent dates locally', async () => {
    const fetcher = stubFetch(sample());
    for (const args of [
      ['Q11:SECTION_74', tuNgay, denNgay, muiGio, undefined, 2],
      [maMucNguonQ11, '2026-02-30', '2026-03-01', muiGio, undefined, 2],
      [maMucNguonQ11, '2026-01-01', '2027-01-03', muiGio, undefined, 2],
      [maMucNguonQ11, denNgay, tuNgay, muiGio, undefined, 2],
      [maMucNguonQ11, tuNgay, denNgay, muiGio, '2028-02-27', 2],
      [maMucNguonQ11, tuNgay, denNgay, muiGio, '2028-03-03', 2],
      [maMucNguonQ11, tuNgay, denNgay, muiGio, undefined, 0],
      [maMucNguonQ11, tuNgay, denNgay, muiGio, undefined, 32],
    ] as const) {
      await expect(
        layTrangChungCuNguonQ11(args[0], args[1], args[2], args[3], args[4], args[5]),
      ).rejects.toThrow();
    }
    expect(fetcher).not.toHaveBeenCalled();
  });
  it('rejects filtered, reordered and duplicated source dates instead of implying recommendation', async () => {
    for (const edit of [
      (r: ReturnType<typeof sample>) => {
        r.dong.pop();
      },
      (r: ReturnType<typeof sample>) => {
        r.dong.reverse();
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.ngayIso = '2028-02-28';
      },
      (r: ReturnType<typeof sample>) => {
        r.conTroTiepTheo = null;
      },
      (r: ReturnType<typeof sample>) => {
        r.soDong = 1;
      },
    ]) {
      const forged = sample();
      edit(forged);
      stubFetch(forged);
      await expect(
        layTrangChungCuNguonQ11(maMucNguonQ11, tuNgay, denNgay, muiGio, undefined, 2),
      ).rejects.toThrow('giả kết luận');
    }
  });
  it('rejects fake Q10 verdict and missing proof even if transport is successful', async () => {
    for (const edit of [
      (r: ReturnType<typeof sample>) => {
        Object.assign(r, { duocPhepXepHangNgay: true });
      },
      (r: ReturnType<typeof sample>) => {
        r.ngayDaDuocChon.push('2028-02-28' as never);
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.ketQua.phoChu.loai = 'NEN';
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.ketQua.khaNangTuyenChon = 'DU_DIEU_KIEN_TRONG_PHAM_VI';
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.ketQua.ruleRevision = 'FAKE';
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.ketQua.bangChung.gioiHanPhamVi = '';
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.soDieuKienNenNguonKhop = -1;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.soDieuKienKyNguonKhop = 2.5;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.lyDoChan = [];
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiMucDaChonPC01.maMucNguon = 'Q11:SECTION_20';
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiMucDaChonPC01.duDieuKienNguonQ11TheoNgay = true;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiMucDaChonPC01.daKhoaCanCatHungQ10 = true;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiMucDaChonPC01.duocKetLuanNgay = true;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiMucDaChonPC01.soMenhDeGocChuaDinhNguonTrongNgay = -1;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.duocKetLuanNgay = true;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaVanBan = 72;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay = 74;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay = -1;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.soMenhDeGocChuaKhoaDieuKienTrongNgay = 1;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.duocQuyetDinhChuNenKy = true;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.daKhoaCanCatHungVaNgoaiLeQ10 = true;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa = 0;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu[0]!.soMucLienQuan = 99;
      },
      (r: ReturnType<typeof sample>) => {
        r.dong[1]!.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu[0]!.mucLienQuan[0]!.maMucNguon =
          'Q11:SECTION_74';
      },
    ]) {
      const forged = sample();
      edit(forged);
      stubFetch(forged);
      await expect(
        layTrangChungCuNguonQ11(maMucNguonQ11, tuNgay, denNgay, muiGio, undefined, 2),
      ).rejects.toThrow('giả kết luận');
    }
  });
  it('propagates HTTP failures rather than silently pretending no dates match', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false, status: 503 })),
    );
    await expect(
      layTrangChungCuNguonQ11(maMucNguonQ11, tuNgay, denNgay, muiGio, undefined, 2),
    ).rejects.toThrow('HTTP 503');
  });

  it('rejects a SHA pair that looks valid but differs from the pinned Hán corpus', async () => {
    const forged = sample();
    forged.dong[0]!.ketQua.ruleRevision = 'Q10:' + '0'.repeat(64) + ';Q11:' + 'f'.repeat(64);
    stubFetch(forged);
    await expect(
      layTrangChungCuNguonQ11(maMucNguonQ11, tuNgay, denNgay, muiGio, undefined, 2),
    ).rejects.toThrow('giả kết luận');
  });

  it('rejects unknown, legacy and seemingly ready statuses in source-page ingress', async () => {
    for (const trangThai of ['TOT', 'DA_KHOA_TRONG_PHAM_VI', 'UNKNOWN', '']) {
      const forged = sample();
      Object.assign(forged.dong[0]!.ketQua, { trangThaiChungMinh: trangThai });
      stubFetch(forged);
      await expect(
        layTrangChungCuNguonQ11(maMucNguonQ11, tuNgay, denNgay, muiGio, undefined, 2),
      ).rejects.toThrow('giả kết luận');
    }
  });
});

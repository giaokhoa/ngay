import { INestApplication } from '@nestjs/common';
import { afterEach, describe, expect, it } from 'vitest';
import { taoUngDung } from '../bootstrap';
import type { ChungCuNguonQ11CongKhaiController } from './book-day-evidence.controller';

type TrangHttpNguon = Awaited<
  ReturnType<ChungCuNguonQ11CongKhaiController['xemTrangChungCuKhoangTheoViec']>
>;

/** Real Nest HTTP route: verifies controller registration, path and JSON contract. */
describe('D5 public HTTP common Q11 source evidence pagination (not a selected-day search)', () => {
  let app: INestApplication | undefined;
  afterEach(async () => {
    await app?.close();
    app = undefined;
  });

  it('GET paginates across February leap day; preserves every blocked day and does not request birth year', async () => {
    app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    const base = await app.getUrl();
    const uri =
      '/book/volumes/11/activity-source-pages?maMucNguon=Q11%3ASECTION_12&tuNgay=2028-02-28&denNgay=2028-03-02&gioiHan=2';
    expect(uri).not.toContain('namSinh');
    const response = await fetch(base + uri);
    expect(response.status).toBe(200);
    const first = (await response.json()) as TrangHttpNguon;
    expect(first).toMatchObject({
      maMucNguonQ11: 'Q11:SECTION_12',
      muiGio: 'Asia/Ho_Chi_Minh',
      soDong: 2,
      conTroTiepTheo: '2028-03-01',
      ketLuanToanKhoang: 'CHUA_DU_ORACLE_Q10_Q11',
      duocPhepXepHangNgay: false,
      ngayDaDuocChon: [],
    });
    expect(first.dong.map((row) => row.ngayIso)).toEqual(['2028-02-28', '2028-02-29']);
    expect(
      first.dong.every(
        (row) =>
          row.chungCuNguon.trangThaiMucDaChonPC01.maMucNguon === 'Q11:SECTION_12' &&
          row.chungCuNguon.trangThaiMucDaChonPC01.daKhoaVanBanNguonQ11 === true &&
          Number.isInteger(
            row.chungCuNguon.trangThaiMucDaChonPC01.soMenhDeGocChuaDinhNguonTrongNgay,
          ) &&
          row.chungCuNguon.trangThaiMucDaChonPC01.duDieuKienNguonQ11TheoNgay ===
            (row.chungCuNguon.trangThaiMucDaChonPC01.soMenhDeGocChuaDinhNguonTrongNgay === 0) &&
          row.chungCuNguon.trangThaiMucDaChonPC01.daKhoaCanCatHungQ10 === false &&
          row.chungCuNguon.trangThaiMucDaChonPC01.duocKetLuanNgay === false &&
          row.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa >= 0 &&
          row.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu.length ===
            Math.min(5, row.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa) &&
          row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaVanBan === 73 &&
          row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay +
            row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay ===
            73 &&
          row.chungCuNguon.trangThaiNguonNgayPC01.duocQuyetDinhChuNenKy === false &&
          row.chungCuNguon.trangThaiNguonNgayPC01.daKhoaCanCatHungVaNgoaiLeQ10 === false &&
          Number.isInteger(row.chungCuNguon.soDieuKienNenNguonKhop) &&
          Number.isInteger(row.chungCuNguon.soDieuKienKyNguonKhop) &&
          row.chungCuNguon.duocKetLuanNgay === false &&
          row.chungCuNguon.lyDoChan.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'),
      ),
    ).toBe(true);
    expect(
      first.dong.every(
        (row) =>
          row.ketQua.phoChu.loai === 'CHUA_KET_LUAN' &&
          row.ketQua.khaNangTuyenChon === 'CHUA_THE_KET_LUAN',
      ),
    ).toBe(true);
    expect(first).not.toHaveProperty('ngayTot');
    expect(first).not.toHaveProperty('ngayGoiY');
    const response2 = await fetch(base + uri + '&conTro=' + first.conTroTiepTheo);
    expect(response2.status).toBe(200);
    const next = (await response2.json()) as TrangHttpNguon;
    expect(next.dong.map((row) => row.ngayIso)).toEqual(['2028-03-01', '2028-03-02']);
    expect(next.conTroTiepTheo).toBeNull();
    expect([...first.dong, ...next.dong].map((row) => row.ngayIso)).toEqual([
      '2028-02-28',
      '2028-02-29',
      '2028-03-01',
      '2028-03-02',
    ]);

    // Exactly 366 civil dates are acceptable, but the server only evaluates one page.
    const longest = await fetch(
      base +
        '/book/volumes/11/activity-source-pages?maMucNguon=Q11%3ASECTION_12&tuNgay=2028-01-01&denNgay=2028-12-31&gioiHan=1',
    );
    expect(longest.status).toBe(200);
    const boundary = (await longest.json()) as TrangHttpNguon;
    expect(boundary.dong.map((row) => row.ngayIso)).toEqual(['2028-01-01']);
    expect(boundary.conTroTiepTheo).toBe('2028-01-02');

    for (const invalid of [
      '/book/volumes/11/activity-source-pages?maMucNguon=Q11%3ASECTION_74&tuNgay=2028-02-28&denNgay=2028-03-02',
      '/book/volumes/11/activity-source-pages?maMucNguon=Q11%3ASECTION_12&tuNgay=2026-01-01&denNgay=2027-01-02',
      '/book/volumes/11/activity-source-pages?maMucNguon=Q11%3ASECTION_12&tuNgay=2028-02-28&denNgay=2028-03-02&gioiHan=32',
      '/book/volumes/11/activity-source-pages?maMucNguon=Q11%3ASECTION_12&tuNgay=2028-02-28&denNgay=2028-03-02&muiGio=Mars%2FPhobos',
      '/book/volumes/11/activity-source-pages?maMucNguon=Q11%3ASECTION_12&tuNgay=2028-02-28&denNgay=2028-03-02&conTro=2028-04-01',
    ]) {
      const bad = await fetch(base + invalid);
      expect(bad.status, invalid).toBe(400);
    }
  }, 90000);
});

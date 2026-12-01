import { BadRequestException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { ChungCuNguonQ11CongKhaiController } from './book-day-evidence.controller';

const tiet = new TinhTietKhiService();
const lich = new TinhLichService(tiet, new TinhThoVuongService(tiet));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const make = () => new ChungCuNguonQ11CongKhaiController(lich, factors, rules);

/** D5 HTTP controller reuses its existing Q10/Q11 one-day source kernel. */
describe('D5 public Q11 evidence pages, common source route (no date selection)', () => {
  it('has ONE common route, not new activity-specific pages', () => {
    expect(
      Reflect.getMetadata(
        'path',
        ChungCuNguonQ11CongKhaiController.prototype.xemTrangChungCuKhoangTheoViec,
      ),
    ).toBe('activity-source-pages');
  });

  it('paginates across leap-February to March without dropping or ranking blocked days', async () => {
    const original = factors.tinh.bind(factors);
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => original(...args));
    const controller = new ChungCuNguonQ11CongKhaiController(
      lich,
      { tinh: spy } as TinhYeuToNgayService,
      rules,
    );
    const first = await controller.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_51',
      '2028-02-28',
      '2028-03-02',
      tz,
      undefined,
      '2',
    );
    expect(first).toMatchObject({
      maMucNguonQ11: 'Q11:SECTION_51',
      muiGio: tz,
      tuNgay: '2028-02-28',
      denNgay: '2028-03-02',
      soDong: 2,
      conTroTiepTheo: '2028-03-01',
      ketLuanToanKhoang: 'CHUA_DU_ORACLE_Q10_Q11',
      duocPhepXepHangNgay: false,
      ngayDaDuocChon: [],
    });
    expect(first.dong.map((row) => row.ngayIso)).toEqual(['2028-02-28', '2028-02-29']);
    const second = await controller.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_51',
      '2028-02-28',
      '2028-03-02',
      tz,
      first.conTroTiepTheo!,
      '2',
    );
    expect(second.dong.map((row) => row.ngayIso)).toEqual(['2028-03-01', '2028-03-02']);
    expect(second.conTroTiepTheo).toBeNull();
    expect(spy).toHaveBeenCalledTimes(4);
    // Reuses the SAME original one-day Q11 source proof, without a second factor pass.
    const baseline = make().xemChungCuNgay('2028-02-28', tz, 'Q11:SECTION_51');
    const cert0 = baseline.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    const unknown0 = [...cert0.cacMenhDeNen, ...cert0.cacMenhDeKy].filter(
      (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
    ).length;
    expect(first.dong[0]?.chungCuNguon).toEqual({
      trangThaiMucDaChonPC01: {
        maMucNguon: 'Q11:SECTION_51',
        daKhoaVanBanNguonQ11: true,
        soMenhDeGocChuaDinhNguonTrongNgay: unknown0,
        duDieuKienNguonQ11TheoNgay: unknown0 === 0,
        daKhoaCanCatHungQ10: false,
        duocKetLuanNgay: false,
      },
      trangThaiNguonNgayPC01: baseline.trangThaiNguonNgayPC01,
      soDieuKienNenNguonKhop: baseline.chiTietMucDaChon!.soDieuKienNenNguon,
      soDieuKienKyNguonKhop: baseline.chiTietMucDaChon!.soDieuKienKyNguon,
      lyDoChan: baseline.chiTietMucDaChon!.lyDoChuaDuKetLuan,
      duocKetLuanNgay: false,
    });
    expect(
      [...first.dong, ...second.dong].every(
        (row) =>
          row.ketQua.phoChu.loai === 'CHUA_KET_LUAN' &&
          row.ketQua.khaNangTuyenChon === 'CHUA_THE_KET_LUAN' &&
          row.phamVi === 'CHUNG_CU_NGUON_CHUA_DU_PHO_CHU',
      ),
    ).toBe(true);
  }, 90000);

  it('public Q11 military §20 prints distinct Q4 兵福/兵寶 positions, NOT verified military Yi', () => {
    const c = make();
    for (const [date, expected] of [
      ['2026-11-29', 'CONTEXT'],
      ['2026-02-04', 'CHUA_DU_CHUNG_CU'],
    ] as const) {
      const day = c.xemChungCuNgay(date, tz, 'Q11:SECTION_20');
      const cert = day.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
      expect(cert.maMucNguon).toBe('Q11:SECTION_20');
      for (const name of ['兵福', '兵寶'] as const) {
        const clause = cert.cacMenhDeNen.find((row) => row.chuHan === name)!;
        expect(clause.ketQuaDieuKien).toBe(
          expected === 'CHUA_DU_CHUNG_CU' ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(clause.viTriNguonQ4).toMatchObject({
          chuHan: name,
          folioHanQ4: 'WYG_004-1a',
          ketQuaNenQuanSuQ11: 'CHUA_DU_CHUNG_CU',
          duocKetLuanNgay: false,
        });
        if (expected === 'CHUA_DU_CHUNG_CU') {
          expect(clause.viTriNguonQ4!.ketQuaViTriQ4).toBe('CHUA_DU_CHUNG_CU');
        } else {
          expect(clause.viTriNguonQ4!.ketQuaViTriQ4).not.toBe('CHUA_DU_CHUNG_CU');
        }
      }
      expect(cert.cacMenhDeNen.find((row) => row.chuHan === '兵吉')?.viTriNguonQ4).toBeUndefined();
      expect(day.chiTietMucDaChon!.soDieuKienNenNguon).toBe(0);
      expect(day.duocKetLuanNgay).toBe(false);
      expect(day.chiTietMucDaChon!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
    }
  });

  it('PC01 follows the SELECTED original activity: §17 source complete, §20 incomplete on same day; neither is Q10-selected', async () => {
    const ctrl = make();
    for (const [section, expectedComplete] of [
      ['Q11:SECTION_17', true],
      ['Q11:SECTION_20', true],
    ] as const) {
      const row = ctrl.xemChungCuNgay('2026-11-29', tz, section);
      const page = await ctrl.xemTrangChungCuKhoangTheoViec(
        section,
        '2026-11-29',
        '2026-11-29',
        tz,
      );
      const detail = page.dong[0]!.chungCuNguon.trangThaiMucDaChonPC01;
      expect(detail.maMucNguon).toBe(section);
      expect(detail.daKhoaVanBanNguonQ11).toBe(true);
      expect(detail.duDieuKienNguonQ11TheoNgay).toBe(expectedComplete);
      expect(detail.soMenhDeGocChuaDinhNguonTrongNgay === 0).toBe(expectedComplete);
      expect(detail.daKhoaCanCatHungQ10).toBe(false);
      expect(detail.duocKetLuanNgay).toBe(false);
      expect(page.dong[0]!.ketQua.phoChu.loai).toBe('CHUA_KET_LUAN');
      expect(page.dong[0]!.ketQua.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
      expect(row.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay).toBe(52);
    }
    const jie = await ctrl.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_17',
      '2026-02-04',
      '2026-02-04',
      tz,
    );
    expect(jie.dong[0]!.chungCuNguon.trangThaiMucDaChonPC01.duDieuKienNguonQ11TheoNgay).toBe(false);
    expect(jie.dong[0]!.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay).toBe(
      0,
    );
  });

  it('public source pages distinguish 73 bilingual source texts from 0/73 Jie and 52/73 stable-day predicates', async () => {
    const c = make();
    const jie = c.xemChungCuNgay('2026-02-04', tz, 'Q11:SECTION_17');
    const stable = c.xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_17');
    expect(jie.trangThaiNguonNgayPC01).toMatchObject({
      soMucQ11DaKhoaVanBan: 73,
      soMucQ11DaKhoaDieuKienTrongNgay: 0,
      soMucQ11ChuaKhoaDieuKienTrongNgay: 73,
      daKhoaCanCatHungVaNgoaiLeQ10: false,
      duocQuyetDinhChuNenKy: false,
    });
    expect(stable.trangThaiNguonNgayPC01).toMatchObject({
      soMucQ11DaKhoaVanBan: 73,
      soMucQ11DaKhoaDieuKienTrongNgay: 52,
      soMucQ11ChuaKhoaDieuKienTrongNgay: 21,
      daKhoaCanCatHungVaNgoaiLeQ10: false,
      duocQuyetDinhChuNenKy: false,
    });
    const page = await c.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_17',
      '2026-02-04',
      '2026-02-04',
      tz,
    );
    expect(page.dong[0]?.chungCuNguon.trangThaiNguonNgayPC01).toEqual(jie.trangThaiNguonNgayPC01);
    expect(page.dong[0]?.ketQua.phoChu.loai).toBe('CHUA_KET_LUAN');
    expect(page.dong[0]?.ketQua.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
  });

  it('rejects forged PC01 original-text/day counts and any promoted book conclusion', async () => {
    const c = make();
    const original = c.xemChungCuNgay('2026-11-29', tz, 'Q11:SECTION_17');
    const forgeries = [
      { soMucQ11DaKhoaVanBan: 72 },
      { soMucQ11DaKhoaDieuKienTrongNgay: 73 },
      { soMucQ11ChuaKhoaDieuKienTrongNgay: -1 },
      { soMenhDeGocChuaKhoaDieuKienTrongNgay: 0 },
      { soNhomMenhDeGocChuaKhoa: 0 },
      { namNhomMenhDeGocChuaKhoaXuatHienNhieu: [] },
      {
        namNhomMenhDeGocChuaKhoaXuatHienNhieu: [
          {
            ...original.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu[0]!,
            soMucLienQuan: 99,
          },
        ],
      },
      { daKhoaCanCatHungVaNgoaiLeQ10: true },
      { duocQuyetDinhChuNenKy: true },
    ];
    for (const patch of forgeries) {
      vi.spyOn(c, 'xemChungCuNgay').mockImplementation((date) => ({
        ...original,
        ngayDanSu: date!,
        ketQuaLuanSachTheoMuc: { ...original.ketQuaLuanSachTheoMuc!, ngayIso: date! },
        trangThaiNguonNgayPC01: {
          ...original.trangThaiNguonNgayPC01,
          ...patch,
        } as unknown as typeof original.trangThaiNguonNgayPC01,
      }));
      await expect(
        c.xemTrangChungCuKhoangTheoViec('Q11:SECTION_17', '2026-11-29', '2026-11-29', tz),
      ).rejects.toThrow('Dấu vết Q11 trang nguồn sai scope');
      vi.restoreAllMocks();
    }
  });

  it('a source-only section without a legacy activity stays visible and undecided', async () => {
    const page = await make().xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_12',
      '2026-12-01',
      '2026-12-03',
      tz,
    );
    expect(page.dong.map((row) => row.ngayIso)).toEqual(['2026-12-01', '2026-12-02', '2026-12-03']);
    expect(page.dong.every((row) => row.ketQua.maDungSu === 'Q11:SECTION_12')).toBe(true);
    expect(page.duocPhepXepHangNgay).toBe(false);
    expect(page.ngayDaDuocChon).toEqual([]);
  }, 90000);

  it('the one-day source outcome equals the page outcome, with same pinned Q10/Q11 revision', async () => {
    const controller = make();
    const day = controller.xemChungCuNgay('2026-12-01', tz, 'Q11:SECTION_51');
    const page = await controller.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_51',
      '2026-12-01',
      '2026-12-01',
      tz,
    );
    expect(page.dong).toHaveLength(1);
    expect(page.dong[0]?.ketQua).toEqual(day.ketQuaLuanSachTheoMuc);
    const cert = day.chiTietMucDaChon!.chungNhanTronMenhDeNguon!;
    const unknown = [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].filter(
      (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
    ).length;
    expect(page.dong[0]?.chungCuNguon).toEqual({
      trangThaiMucDaChonPC01: {
        maMucNguon: 'Q11:SECTION_51',
        daKhoaVanBanNguonQ11: true,
        soMenhDeGocChuaDinhNguonTrongNgay: unknown,
        duDieuKienNguonQ11TheoNgay: unknown === 0,
        daKhoaCanCatHungQ10: false,
        duocKetLuanNgay: false,
      },
      trangThaiNguonNgayPC01: day.trangThaiNguonNgayPC01,
      soDieuKienNenNguonKhop: day.chiTietMucDaChon!.soDieuKienNenNguon,
      soDieuKienKyNguonKhop: day.chiTietMucDaChon!.soDieuKienKyNguon,
      lyDoChan: day.chiTietMucDaChon!.lyDoChuaDuKetLuan,
      duocKetLuanNgay: false,
    });
    expect(page.conTroTiepTheo).toBeNull();
  });

  it('rejects invalid source code, dates, calendar bounds, cursor and page size as HTTP 400', async () => {
    const controller = make();
    const original = vi.spyOn(controller, 'xemChungCuNgay');
    const requests: Parameters<typeof controller.xemTrangChungCuKhoangTheoViec>[] = [
      [undefined, '2026-12-01', '2026-12-02', tz],
      ['Q11:SECTION_74', '2026-12-01', '2026-12-02', tz],
      ['Q11:SECTION_51', '2026-02-30', '2026-03-02', tz],
      ['Q11:SECTION_51', '2026-12-31', '2026-12-01', tz],
      ['Q11:SECTION_51', '2026-01-01', '2027-01-02', tz],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', 'Mars/Phobos'],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', tz, '2026-11-30'],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', tz, '2026-12-03'],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', tz, '2026-12-09', '2'],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', tz, undefined, '0'],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', tz, undefined, '32'],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', tz, undefined, '1.5'],
      ['Q11:SECTION_51', '2026-12-01', '2026-12-02', tz, undefined, '01'],
    ];
    for (const args of requests) {
      await expect(controller.xemTrangChungCuKhoangTheoViec(...args)).rejects.toThrow(
        BadRequestException,
      );
    }
    expect(original).not.toHaveBeenCalled();
  });

  it('aborts the whole page if a forged original Q11 witness count changes', async () => {
    const c = make();
    const original = c.xemChungCuNgay('2026-12-01', tz, 'Q11:SECTION_51');
    vi.spyOn(c, 'xemChungCuNgay').mockImplementation((day) => ({
      ...original,
      ngayDanSu: day!,
      ketQuaLuanSachTheoMuc: { ...original.ketQuaLuanSachTheoMuc!, ngayIso: day! },
      chiTietMucDaChon: {
        ...original.chiTietMucDaChon!,
        soDieuKienNenNguon: original.chiTietMucDaChon!.soDieuKienNenNguon + 1,
      },
    }));
    await expect(
      c.xemTrangChungCuKhoangTheoViec('Q11:SECTION_51', '2026-12-01', '2026-12-03', tz),
    ).rejects.toThrow('giả quyền phô chú');
  });

  it('aborts a whole page if the day source tries to claim forged Nên/Kị', async () => {
    const c = make();
    const base = c.xemChungCuNgay('2026-12-01', tz, 'Q11:SECTION_51');
    const actual = base.ketQuaLuanSachTheoMuc!;
    vi.spyOn(c, 'xemChungCuNgay').mockImplementation((day) => ({
      ...base,
      ketQuaLuanSachTheoMuc: {
        ...actual,
        ngayIso: day!,
        phoChu: { loai: 'NEN', quyTacQ10: [] },
      },
    }));
    await expect(
      c.xemTrangChungCuKhoangTheoViec('Q11:SECTION_51', '2026-12-01', '2026-12-03', tz),
    ).rejects.toThrow('CHƯA_KẾT_LUẬN');
  });
});

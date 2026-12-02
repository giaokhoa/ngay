import { afterEach, describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { DINH_NGHIA_TIET_KHI_THEO_NAM } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { taoUngDung } from '../bootstrap';
import { traChungCuHaiChieuQ11 } from '../evaluation/q11-dual-source-query';
import { ChungCuNguonQ11CongKhaiController } from './book-day-evidence.controller';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'] as const;
const directional = [DiaChi.MAO, DiaChi.NGO, DiaChi.DAU, DiaChi.TY] as const;
const codes = ['THIEN_DUC_HOP', 'NGUYET_DUC_HOP', 'THIEN_XA', 'THIEN_NGUYEN'];

describe('D8 public Q11 one-day route projects Q10 PC31 original FOUR Q5 operands without a second factor engine', () => {
  let stop: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await stop?.();
    stop = undefined;
  });

  it('24 actual dates across three IANA zones: Q10 source Q5 has four factors, one factor pass and NO date verdict', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const controller = new ChungCuNguonQ11CongKhaiController(
      calendar,
      { tinh: spy } as TinhYeuToNgayService,
      rules,
    );
    let calls = 0,
      directionalSeen = 0,
      regularSeen = 0;
    for (const tz of zones) {
      for (const date of [
        '2026-02-20',
        '2026-03-20',
        '2026-04-20',
        '2026-06-20',
        '2026-08-20',
        '2026-09-20',
        '2026-11-20',
        '2026-12-20',
      ]) {
        const data = controller.xemChungCuNgay(date, tz, 'Q11:SECTION_17');
        calls++;
        const source = data.bonYeuToNguonQ5ChoPC31;
        expect(source.ngayDanSu).toBe(date);
        expect(source.muiGio).toBe(tz);
        expect(source.maKhoan).toBe('Q10:PHO_CHU_31');
        expect(source.cacYeuTo.map((x) => x.ma)).toEqual(codes);
        expect(source.cacYeuTo.map((x) => x.trangVietQ5)).toEqual([398, 400, 407, 411]);
        expect(source.chiThangTheoTiet).toBe(
          calendar.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, tz)),
        );
        expect(source.canChiNgay).toEqual(calendar.tinhCanChiNgay(date));
        if (directional.includes(source.chiThangTheoTiet as (typeof directional)[number])) {
          expect(source.cacYeuTo[0]!.coPhepDocNgayNguonQ5).toBe(false);
          expect(source.cacYeuTo[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          directionalSeen++;
        } else {
          expect(source.cacYeuTo[0]!.coPhepDocNgayNguonQ5).toBe(true);
          regularSeen++;
        }
        expect(source.duocXacNhanDongHoiTheoQ10).toBe(false);
        expect(source.duocBoTatCaKy).toBe(false);
        expect(source.duocKetLuanNgay).toBe(false);
        expect(data.duocKetLuanNgay).toBe(false);
        expect(data.chiTietMucDaChon?.duocKetLuanNgay).toBe(false);
        expect(data).not.toHaveProperty('ngayTot');
      }
    }
    expect(calls).toBe(24);
    expect(spy).toHaveBeenCalledTimes(calls);
    expect(directionalSeen).toBeGreaterThan(0);
    expect(regularSeen).toBeGreaterThan(0);
  }, 90000);

  it('12 changing-month Jie ×3 local IANA zones show four UNKNOWN factors from the existing Q10/Q11 witness', () => {
    let calls = 0;
    for (const tz of zones)
      for (const term of DINH_NGHIA_TIET_KHI_THEO_NAM.filter((x) => x.chiThangMoi !== undefined)) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term.tietKhi), tz);
        const data = new ChungCuNguonQ11CongKhaiController(calendar, factors, rules).xemChungCuNgay(
          date,
          tz,
        );
        expect(data.bonYeuToNguonQ5ChoPC31.cacYeuTo.map((x) => x.ketQuaDieuKien)).toEqual(
          Array(4).fill('CHUA_DU_CHUNG_CU'),
        );
        expect(data.bonYeuToNguonQ5ChoPC31.duocBoTatCaKy).toBe(false);
        expect(data.duocKetLuanNgay).toBe(false);
        calls++;
      }
    expect(calls).toBe(36);
  }, 90000);

  it('29 date→source and source→date queries share the very same Q5 source object, no second factor pass', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-03-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const b = traChungCuHaiChieuQ11(
      dates,
      zones[0],
      { lich: calendar, yeuTo: { tinh: spy }, quyTac: rules },
      'Q11:SECTION_72',
    );
    expect(b.theoNgay).toHaveLength(29);
    expect(b.theoViec?.chiTietChungCuTheoNgay).toHaveLength(29);
    expect(spy).toHaveBeenCalledTimes(29);
    for (let i = 0; i < dates.length; i++) {
      const row = b.theoNgay[i]!;
      expect(row.ngayDanSu).toBe(dates[i]);
      expect(row.bonYeuToNguonQ5ChoPC31.cacYeuTo).toHaveLength(4);
      expect(row.bonYeuToNguonQ5ChoPC31.duocBoTatCaKy).toBe(false);
      expect(b.theoViec?.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 90000);

  it('actual HTTP GET exposes the SAME day/zone bound Q5 PC31 source evidence; remains UNKNOWN/no Ji waiver', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    stop = () => app.close();
    const base = await app.getUrl();
    const params = new URLSearchParams({
      ngayDanSu: '2026-03-20',
      muiGio: zones[0],
      maMucNguon: 'Q11:SECTION_17',
    });
    const response = await fetch(
      base + '/book/volumes/11/day-source-evidence?' + params.toString(),
    );
    expect(response.status).toBe(200);
    const publicDay = (await response.json()) as ReturnType<
      ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
    >;
    const witness = publicDay.bonYeuToNguonQ5ChoPC31;
    expect(witness).toMatchObject({
      ngayDanSu: '2026-03-20',
      muiGio: zones[0],
      maKhoan: 'Q10:PHO_CHU_31',
      chiThangTheoTiet: 'MAO',
      duocXacNhanDongHoiTheoQ10: false,
      duocBoTatCaKy: false,
      duocKetLuanNgay: false,
    });
    expect(witness.cacYeuTo[0]).toMatchObject({
      ma: 'THIEN_DUC_HOP',
      tenGoc: '天德合',
      trangVietQ5: 398,
      coPhepDocNgayNguonQ5: false,
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
    });
    expect(publicDay.duocKetLuanNgay).toBe(false);
    expect(publicDay.maKhoanQ10BiChanNguon).toContain('Q10:PHO_CHU_31');
    expect(publicDay).not.toHaveProperty('ngayTot');
    expect(publicDay).not.toHaveProperty('ngayXau');
  }, 90000);
});

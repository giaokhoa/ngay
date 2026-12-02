import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { XemNgayService } from '../date-selection/date-selection.service';
import { lapChungCuGioNguonHepQ32A3 } from '../date-selection/q32-a3-civil-hour-source-proof';
import { DanhGiaNgayService } from './evaluation.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapChungCuMocLienQuyenQ9Q12 } from './q9-q12-day-context-source-proof';
import { lapChungCuHaiDieuKienLichQ11M36A3 } from './q11-section-36-shared-lunar-context';

describe('A3 read-only admission: shared date/hour source evidence must not mutate public day API', () => {
  it('same actual shared calendar/source snapshot, no new Yi/Ji or hour labels injected', () => {
    const solar = new TinhTietKhiService();
    const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
    const factors = new TinhYeuToNgayService();
    const rules = new DungSuService();
    const service = new XemNgayService(lich, factors, rules, new DanhGiaNgayService());
    const instant = new Date('2026-11-29T05:00:00.000Z');
    const zone = 'Asia/Ho_Chi_Minh';
    const day = '2026-11-29';

    const originalApi = service.xemCauYTriBenh(instant, zone);
    const immutableCopy = structuredClone(originalApi);
    const bundle = lapBoChungCuNguonQ10Q11TheoNgay(day, zone, lich, factors, rules);
    const phaseDay = lapChungCuHaiDieuKienLichQ11M36A3(day, zone, bundle, lich);
    const fuSheDay = lapChungCuMocLienQuyenQ9Q12(day, zone, bundle, lich, solar);
    const hour = lapChungCuGioNguonHepQ32A3(instant, zone);

    expect(phaseDay.maMucNguon).toBe('Q11:SECTION_36');
    expect(fuSheDay.maMucNguon).toBe('Q11:SECTION_33');
    expect(fuSheDay.ketQuaNguonQ11PhucXa).toBe(bundle.phuDinhPhucXaQ12.ketQuaDieuKien);
    expect(hour.ngayDanSuTaiMuiGio).toBe(day);
    expect(bundle.soLanTinhYeuToNgay).toBe(1);
    expect([phaseDay.duocKetLuanNgay, fuSheDay.duocKetLuanNgay, hour.duocKetLuanNgay]).toEqual([
      false,
      false,
      false,
    ]);
    expect(hour.duocPhepChonGio).toBe(false);
    // An audit adapter must not change or add an output field to the
    // existing product DTO even if the raw legacy UI has separate labels.
    expect(service.xemCauYTriBenh(instant, zone)).toEqual(immutableCopy);
    expect(originalApi).not.toHaveProperty('chungCuHaiDieuKienLichQ11M36A3');
    expect(originalApi).not.toHaveProperty('chungCuGioNguonHepQ32A3');
    expect(originalApi).not.toHaveProperty('chungCuMocLienQuyenQ9Q12');
  }, 60000);
});

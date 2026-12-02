import { afterEach, describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { taoUngDung } from '../bootstrap';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { ChungCuNguonQ11CongKhaiController } from './book-day-evidence.controller';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const controller = () => new ChungCuNguonQ11CongKhaiController(calendar, factors, rules);

/** Independently find a civil day satisfying original Hợi solar-month + 平日. */
function findHaiPing(): string {
  for (let i = 0; i < 35; i++) {
    const day = congNgayDanSu('2026-11-06', i);
    const month = calendar.tinhChiThangTaiThoiDiem(
      // select local noon instead of trusting the returned source certificate
      new Date(day + 'T05:00:00Z'),
    );
    const pair = calendar.tinhCanChiNgay(day);
    const officer = calendar.tinhTruc(month, pair.chi);
    if (
      month === DiaChi.HOI &&
      officer === ThapNhiTruc.BINH &&
      calendar.tinhTietKhiTrongNgay(day, zone).length === 0
    )
      return day;
  }
  throw new Error('Khảo sát Q10: không tìm được Hợi nguyệt Bình nhật 2026');
}

describe('Q10 original scoped Hợi-month 平日/死神: REAL API day and activity projection', () => {
  let stop: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await stop?.();
    stop = undefined;
  });

  it('day route exports exact Q10 factor-scope waiver and military/medical surviving Ji from one source pass', () => {
    const date = findHaiPing();
    const once = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) =>
      factors.tinh(...args),
    );
    const ctrl = new ChungCuNguonQ11CongKhaiController(
      calendar,
      { tinh: once } as TinhYeuToNgayService,
      rules,
    );
    const all = ctrl.xemChungCuNgay(date, zone);
    expect(once).toHaveBeenCalledTimes(1);
    const source = all.binhThangHoiCanKyQ10;
    expect(source.ngayDanSu).toBe(date);
    expect(source.phepCan).toBe('BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG');
    expect(source.chiThangTheoTiet).toBe(DiaChi.HOI);
    expect(source.trucTheoNgay).toBe(ThapNhiTruc.BINH);
    expect(source.soKyNhanToDuocGiaiRieng).toBeGreaterThan(10);
    expect(source.soKyNhanToVanGiu).toBeGreaterThan(3);
    expect(source.duocPhepKetLuanCaNgay).toBe(false);
    expect(source.duocPhepGhiNenKy).toBe(false);
    expect(all.duocKetLuanNgay).toBe(false);
    expect(all.chiTietMucDaChon).toBeNull();
    expect(all).not.toHaveProperty('ngayTot');
    const military = ctrl.xemChungCuNgay(date, zone, 'Q11:SECTION_20');
    expect(military.chiTietMucDaChon?.canBinhThangHoiQ10.soKyNguonVanGiu).toBeGreaterThan(0);
    expect(military.chiTietMucDaChon?.canBinhThangHoiQ10.soKyNguonDuocGiaiRieng).toBe(0);
    expect(military.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
    const medicine = ctrl.xemChungCuNgay(date, zone, 'Q11:SECTION_36');
    expect(medicine.chiTietMucDaChon?.canBinhThangHoiQ10.soKyNguonVanGiu).toBeGreaterThan(0);
    expect(medicine.duocKetLuanNgay).toBe(false);
    const commerce = ctrl.xemChungCuNgay(date, zone, 'Q11:SECTION_51');
    expect(commerce.chiTietMucDaChon?.canBinhThangHoiQ10.soKyNguonDuocGiaiRieng).toBeGreaterThan(0);
    expect(commerce.chiTietMucDaChon?.canBinhThangHoiQ10.soKyNguonVanGiu).toBe(0);
    // A Q10-only factor relaxation cannot certify that the market opening is auspicious.
    expect(commerce.chiTietMucDaChon?.duocKetLuanNgay).toBe(false);
    expect(commerce.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
  }, 90000);

  it('same Hợi/Bình day in the activity-range route returns exactly the one-use source branch', () => {
    const date = findHaiPing();
    const response = controller().xemChungCuKhoangTheoViec('Q11:SECTION_51', date, date, zone);
    expect(response.soNgay).toBe(1);
    expect(response.ngayDaDuocChon).toEqual([]);
    expect(response.theoNgay[0]?.canBinhThangHoiQ10.soKyNguonDuocGiaiRieng).toBeGreaterThan(0);
    expect(response.theoNgay[0]?.canBinhThangHoiQ10.soKyNguonVanGiu).toBe(0);
    expect(response.theoNgay[0]?.duocKetLuanNgay).toBe(false);
    const military = controller().xemChungCuKhoangTheoViec('Q11:SECTION_21', date, date, zone);
    expect(military.theoNgay[0]?.canBinhThangHoiQ10.soKyNguonVanGiu).toBeGreaterThan(0);
    expect(military.theoNgay[0]?.canBinhThangHoiQ10.soKyNguonDuocGiaiRieng).toBe(0);
  }, 90000);

  it('solar Jie day across 3 timezones never assigns whole-date Q10 factor relaxation', () => {
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland']) {
      const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_DONG), tz);
      const res = controller().xemChungCuNgay(day, tz, 'Q11:SECTION_51');
      expect(res.binhThangHoiCanKyQ10.phepCan).toBe('CHUA_DU_CHUNG_CU_GIAO_TIET');
      expect(res.binhThangHoiCanKyQ10.soKyNhanToDuocGiaiRieng).toBe(0);
      expect(res.chiTietMucDaChon?.canBinhThangHoiQ10.soKyNguonDuocGiaiRieng).toBe(0);
      expect(res.duocKetLuanNgay).toBe(false);
    }
  }, 90000);

  it('actual HTTP exposes exactly same Q10 factor-specific source day and same selected-work range, both blocked for final date', async () => {
    const date = findHaiPing();
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    stop = () => app.close();
    const base = await app.getUrl();
    const req = new URLSearchParams({
      ngayDanSu: date,
      muiGio: zone,
      maMucNguon: 'Q11:SECTION_51',
    });
    const one = await fetch(base + '/book/volumes/11/day-source-evidence?' + req.toString());
    expect(one.status).toBe(200);
    const data = (await one.json()) as ReturnType<
      ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
    >;
    expect(data.binhThangHoiCanKyQ10.phepCan).toBe('BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG');
    expect(data.chiTietMucDaChon?.canBinhThangHoiQ10.soKyNguonDuocGiaiRieng).toBeGreaterThan(0);
    expect(data.duocKetLuanNgay).toBe(false);
    const range = new URLSearchParams({
      maMucNguon: 'Q11:SECTION_51',
      tuNgay: date,
      denNgay: date,
      muiGio: zone,
    });
    const two = await fetch(base + '/book/volumes/11/activity-source-range?' + range.toString());
    expect(two.status).toBe(200);
    const activity = (await two.json()) as ReturnType<
      ChungCuNguonQ11CongKhaiController['xemChungCuKhoangTheoViec']
    >;
    expect(activity.theoNgay[0]?.canBinhThangHoiQ10).toEqual(
      data.chiTietMucDaChon?.canBinhThangHoiQ10,
    );
    expect(activity.duocKetLuanNgay).toBe(false);
    expect(activity.ngayDaDuocChon).toEqual([]);
    expect(activity).not.toHaveProperty('ngayTot');
  }, 90000);
});

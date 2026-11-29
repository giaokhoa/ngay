import { describe, expect, it } from 'vitest';

import { LichCongKhaiController } from '../calendar/calendar-public.controller';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';
import { lapChungCuNgayKhaiPC27 } from './q10-calendar-evidence';

const tietKhi = new TinhTietKhiService();
const lich = new TinhLichService(tietKhi, new TinhThoVuongService(tietKhi));
const publicFacts = new LichCongKhaiController(lich);
const zone = 'Asia/Ho_Chi_Minh';

const item = (n: number): DuKienPhoChuQ10 => ({
  maMucNguon: 'Q11:SECTION_' + String(n).padStart(2, '0'),
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: true,
  phepCan: 'CAT_THANG_HUNG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: false,
});

function allDatesOfNovember2026() {
  return Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
}

describe('Q10 PC27: lịch thực tế → chứng cứ ngày Khai → một shadow Q10 kernel', () => {
  it('dùng đúng Trực 12 thần từ lịch công khai, không xây bộ tính lịch thứ hai', () => {
    const dates = allDatesOfNovember2026();
    const actual = dates.map((date) => lapChungCuNgayKhaiPC27(date, zone, lich));
    const hasKhai = actual.filter(
      (day) => day.nguCan.ngayKhaiPC27?.tinhTrang === 'DA_XAC_MINH_NGAY_KHAI',
    );
    const notKhai = actual.filter(
      (day) => day.nguCan.ngayKhaiPC27?.tinhTrang === 'DA_XAC_MINH_KHONG_KHAI',
    );
    expect(hasKhai.length).toBeGreaterThanOrEqual(1);
    expect(notKhai.length).toBeGreaterThanOrEqual(1);
    for (const day of actual) {
      const old = publicFacts.xemNgay(day.ngayDanSu, zone);
      expect(day.trucTaiGiuaNgay).toBe(old.trucTaiGiuaNgay);
      expect(day.chiThangTaiGiuaNgay).toBe(old.canChiThangTaiGiuaNgay.chi);
      expect(day.chiNgay).toBe(old.canChiNgay.chi);
      expect(day.nguon).toEqual(['Q4:建除十二神', 'Q10:PHO_CHU_27']);
      expect(day.phamVi).toBe('CHUNG_CU_LICH_PC27_KHONG_PHAI_PHAN_QUYET_NGAY');
      expect(day).not.toHaveProperty('ngayTot');
    }
  });

  it('ngày có Trực Khai thật chỉ có phép không chú Nên, không chạm Kị', () => {
    const day = allDatesOfNovember2026()
      .map((date) => lapChungCuNgayKhaiPC27(date, zone, lich))
      .find((x) => x.nguCan.ngayKhaiPC27?.tinhTrang === 'DA_XAC_MINH_NGAY_KHAI');
    expect(day).toBeDefined();
    expect(day?.trucTaiGiuaNgay).toBe(ThapNhiTruc.KHAI);
    const rows = [item(71), item(72), item(73)];
    const old = JSON.stringify(rows);
    const output = thuKernelPhoChuQ10Shadow(rows, day!.nguCan);
    expect(output.trangThai.map((x) => x.chuNen)).toEqual([false, false, false]);
    expect(output.trangThai.map((x) => x.coNenGoc)).toEqual([true, true, true]);
    expect(output.trangThai.map((x) => x.chuKy)).toEqual([false, false, false]);
    expect(output.vetKhaiNhatPC27.map((x) => x.ketQua)).toEqual([
      'KHONG_CHU_NEN',
      'KHONG_CHU_NEN',
      'KHONG_CHU_NEN',
    ]);
    expect(JSON.stringify(rows)).toBe(old);
    expect(output).not.toHaveProperty('xepLoai');
    expect(output).not.toHaveProperty('ngayTot');
  });

  it('ngày không phải Trực Khai thật không được áp PC27', () => {
    const day = allDatesOfNovember2026()
      .map((date) => lapChungCuNgayKhaiPC27(date, zone, lich))
      .find((x) => x.nguCan.ngayKhaiPC27?.tinhTrang === 'DA_XAC_MINH_KHONG_KHAI');
    expect(day).toBeDefined();
    expect(day?.trucTaiGiuaNgay).not.toBe(ThapNhiTruc.KHAI);
    const output = thuKernelPhoChuQ10Shadow([item(71), item(72), item(73)], day!.nguCan);
    expect(output.trangThai.map((x) => x.chuNen)).toEqual([true, true, true]);
    expect(output.vetKhaiNhatPC27[0]?.ketQua).toBe('DA_XAC_MINH_KHONG_PHAI_KHAI');
  });

  it('ngày giao tiết đổi Chi tháng: không đoán Trực cả ngày từ nhãn chính ngọ', () => {
    for (const location of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(
        tietKhi.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN),
        location,
      );
      const evidence = lapChungCuNgayKhaiPC27(date, location, lich);
      expect(evidence.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      expect(evidence.nguCan.ngayKhaiPC27?.tinhTrang).toBe('CHUA_XAC_MINH');
      expect(publicFacts.xemNgay(date, location).trucTaiGiuaNgay).toBe(evidence.trucTaiGiuaNgay);
      const output = thuKernelPhoChuQ10Shadow([item(71), item(72), item(73)], evidence.nguCan);
      expect(output.trangThai.map((x) => x.chuNen)).toEqual([true, true, true]);
      expect(output.vetKhaiNhatPC27[0]?.ketQua).toBe('CHUA_XAC_MINH_NGAY_KHAI');
      const before = lapChungCuNgayKhaiPC27(congNgayDanSu(date, -1), location, lich);
      const after = lapChungCuNgayKhaiPC27(congNgayDanSu(date, 1), location, lich);
      expect(before.tietKhiDoiChiThangTrongNgay).toEqual([]);
      expect(after.tietKhiDoiChiThangTrongNgay).toEqual([]);
    }
  });

  it('Trung khí không đổi Chi tháng không tự biến ngày thành unknown', () => {
    const day = tinhNgayDanSuTaiMuiGio(tietKhi.tinhThoiDiemTietKhi(2026, TietKhi.VU_THUY), zone);
    const evidence = lapChungCuNgayKhaiPC27(day, zone, lich);
    expect(evidence.tietKhiDoiChiThangTrongNgay).toEqual([]);
    expect(evidence.nguCan.ngayKhaiPC27?.tinhTrang).not.toBe('CHUA_XAC_MINH');
  });

  it('lịch trả Trực mâu thuẫn thì không cấp verified cho PC27', () => {
    const badCalendar = {
      tinhCanChiNgay: () => ({ can: 'GIAP', chi: DiaChi.TY }),
      tinhChiThangTaiThoiDiem: () => DiaChi.DAN,
      tinhTruc: () => ThapNhiTruc.KIEN,
      tinhTietKhiTrongNgay: () => [],
    } as unknown as TinhLichService;
    expect(() => lapChungCuNgayKhaiPC27('2026-11-29', zone, badCalendar)).toThrow(
      'Lịch Trực không khớp quy tắc Kiến trừ Q4',
    );
  });

  it('ngày dân sự, múi giờ sai không có chứng cứ', () => {
    expect(() => lapChungCuNgayKhaiPC27('2026-02-30', zone, lich)).toThrow();
    expect(() => lapChungCuNgayKhaiPC27('2026-11-29', 'Asia/Nonexistent', lich)).toThrow();
    expect(() => lapChungCuNgayKhaiPC27('bad date', zone, lich)).toThrow();
  });
});

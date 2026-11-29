import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const yeuTo = new TinhYeuToNgayService();
const dungSu = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const dates = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const day = (date: string, location = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, location, lich, yeuTo, dungSu);
const section = (x: ReturnType<typeof day>, n: number) =>
  x.q11.theoMuc.find((r) => r.maMucNguon === 'Q11:SECTION_' + String(n).padStart(2, '0'))!;

describe('D4 Q10/Q11: một lượt tính thần sát cho hai cách đọc chứng cứ nguồn', () => {
  it('ngày thực: một factor-service call duy nhất, cùng Chi ngày/tháng, đúng 73 mục Q11', () => {
    const sourceCall = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => yeuTo.tinh(ctx));
    const result = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      lich,
      { tinh: sourceCall },
      dungSu,
    );
    expect(sourceCall).toHaveBeenCalledTimes(1);
    expect(result.soLanTinhYeuToNgay).toBe(1);
    expect(result.q11.theoMuc).toHaveLength(73);
    expect(result.q11.maMucChuaCoNguonRule).toHaveLength(35);
    expect(result.q10.ngay.ngayDanSu).toBe('2026-11-29');
    expect(result.q10.ngay.chiNgay).toBe(lich.tinhCanChiNgay('2026-11-29').chi);
    expect(result.q10.nguCan.ngayKhaiPC27?.maKhoan).toBe('Q10:PHO_CHU_27');
    expect(result.phamVi).toBe('D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT');
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('xepLoai');
    expect(result).not.toHaveProperty('coNenGoc');
  });

  it('ngày Nguyệt yếm: PC16 verified cùng nguồn Kị raw Q11 §72 nhưng KHÔNG đưa vào phán quyết', () => {
    const result = dates()
      .map((x) => day(x))
      .find((x) => x.q10.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM');
    expect(result).toBeDefined();
    expect(result?.q10.nguCan.nguyetYemPC16?.tinhTrang).toBe(
      'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN',
    );
    expect(section(result!, 72).kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(
      true,
    );
    expect(section(result!, 72).daKhoaToanBoMucQ11).toBe(false);
    expect(result).not.toHaveProperty('chuKy');
  });

  it('ngày Vãng vong: PC15 chứng thực trùng source Kị raw Q11 §64, không tự suy Yi', () => {
    const result = dates()
      .map((x) => day(x))
      .find((x) => x.q10.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG');
    expect(result).toBeDefined();
    expect(result?.q10.nguCan.doiNhan?.[0]?.maKhoan).toBe('Q10:PHO_CHU_15');
    expect(section(result!, 64).kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.VANG_VONG)).toBe(
      true,
    );
    expect(section(result!, 12).nenCoChungCu).toEqual([]);
    expect(section(result!, 12).daKhoaToanBoMucQ11).toBe(false);
  });

  it('ngày có Minh phệ: cả index §71/72 có positive YI rule, không phát triển 73 evaluator', () => {
    const result = dates()
      .map((x) => day(x))
      .find((x) => section(x, 72).nenCoChungCu.some((v) => v.maYeuTo === MaYeuTo.O_PHE));
    expect(result).toBeDefined();
    expect(result?.q11.maMucCoNenChungCu).toContain('Q11:SECTION_71');
    expect(result?.q11.maMucCoNenChungCu).toContain('Q11:SECTION_72');
    expect(result?.q11.maMucCoNenChungCu).not.toContain('Q11:SECTION_12');
    expect(result?.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
  });

  it('một index dùng cho tra ngược việc→ngày, chỉ là ngày có CHỨNG CỨ, không phải lịch tốt', () => {
    const chosenByWitness = dates().filter((date) =>
      day(date).q11.maMucCoNenChungCu.includes('Q11:SECTION_72'),
    );
    expect(chosenByWitness.length).toBeGreaterThan(0);
    const lacking = dates().find((date) => !chosenByWitness.includes(date));
    expect(lacking).toBeDefined();
    const raw = section(day(lacking!), 72);
    expect(raw.nenCoChungCu).toEqual([]);
    expect(raw.daKhoaToanBoMucQ11).toBe(false);
  });

  it('Lập Xuân đổi Chi tháng: Q10 PC15/16/27 và Q11 Kị theo tháng cùng UNKNOWN cả ngày', () => {
    for (const location of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(
        solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN),
        location,
      );
      const result = day(date, location);
      expect(result.q10.nguCan.ngayKhaiPC27?.tinhTrang).toBe('CHUA_XAC_MINH');
      expect(result.q10.nguCan.nguyetYemPC16?.tinhTrang).toBe('CHUA_XAC_MINH');
      expect(result.q10.nguCan.doiNhan).toBeUndefined();
      expect(result.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      expect(section(result, 72).kyCoChungCu.some((v) => v.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(
        false,
      );
      expect(section(result, 64).kyCoChungCu.some((v) => v.maYeuTo === MaYeuTo.VANG_VONG)).toBe(
        false,
      );
      expect(result.q11.theoMuc.every((x) => !x.daKhoaToanBoMucQ11)).toBe(true);
    }
  });

  it('ngày sai/múi giờ sai hoặc factor service phá bảng nguồn: fail closed toàn bundle', () => {
    expect(() => day('2026-02-31')).toThrow();
    expect(() => day('2026-11-29', 'Asia/Invalid')).toThrow();
    const starDay = dates()
      .map((x) => day(x))
      .find((x) => x.q10.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG')!.q10.ngay.ngayDanSu;
    const mismatched = { tinh: () => [] } as unknown as TinhYeuToNgayService;
    expect(() => lapBoChungCuNguonQ10Q11TheoNgay(starDay, zone, lich, mismatched, dungSu)).toThrow(
      'Nguồn Vãng Vong không khớp bảng Q6 đã đối chiếu',
    );
  });

  it('kết quả không tự thêm nguyên văn Q11 khi không có vertical, không yêu cầu ngày sinh', () => {
    const result = day('2026-11-29');
    for (const id of result.q11.maMucChuaCoNguonRule) {
      const w = result.q11.theoMuc.find((x) => x.maMucNguon === id)!;
      expect(w.nenCoChungCu).toEqual([]);
      expect(w.kyCoChungCu).toEqual([]);
    }
    expect(result).not.toHaveProperty('ngaySinh');
    expect(result).not.toHaveProperty('tuoi');
    expect(result).not.toHaveProperty('huong');
  });
});

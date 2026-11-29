import { describe, expect, it } from 'vitest';

import { TinhLichService } from '../calendar/calendar.service';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { LoaiNguon } from '../sources/source-reference';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';
import { lapChungCuPhoChuQ10TuNgay } from './q10-calendar-evidence';

const tietKhi = new TinhTietKhiService();
const lich = new TinhLichService(tietKhi, new TinhThoVuongService(tietKhi));
const factorService = new TinhYeuToNgayService();
const zone = 'Asia/Ho_Chi_Minh';

const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const evidence = (day: string, location = zone) =>
  lapChungCuPhoChuQ10TuNgay(day, location, lich, factorService);

const tao = (n: number, coNenGoc = true): DuKienPhoChuQ10 => ({
  maMucNguon: 'Q11:SECTION_' + String(n).padStart(2, '0'),
  daKhoaNguon: true,
  coNenGoc,
  coKyGoc: false,
  chuNen: coNenGoc,
  chuKy: false,
  phepCan: 'CAT_THANG_HUNG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: false,
});

describe('Q10 PC15: ngày thực tế → Vãng Vong Q6 → đổi nhãn trong một shadow kernel', () => {
  it('nguồn Q6 Vãng Vong đã khóa Việt/Hán, không nhầm Khí Vãng Vong', () => {
    const checked = days().map((day) => evidence(day));
    const positive = checked.filter((x) => x.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG');
    const negative = checked.filter((x) => x.vangVong.tinhTrang === 'DA_XAC_MINH_KHONG_VANG_VONG');
    expect(positive.length).toBeGreaterThan(0);
    expect(negative.length).toBeGreaterThan(0);
    for (const day of checked) {
      expect(day.vangVong.maYeuTo).toBe(MaYeuTo.VANG_VONG);
      expect(day.vangVong.nguonYeuTo.map((ref) => ref.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        day.vangVong.nguonYeuTo.every(
          (ref) => ref.quyen === 6 && ref.tenGoc === '往亡' && ref.daXacMinh,
        ),
      ).toBe(true);
      expect(day.nguCan.ngayKhaiPC27).toEqual(day.ngay.nguCan.ngayKhaiPC27);
      expect(day.phamVi).toBe('CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11');
      expect(day).not.toHaveProperty('ngayTot');
    }
  });

  it('ngày Vãng Vong thực tế có đủ chứng cứ factor: PC15 đổi nhãn 宜宣→布, không tạo Nên gốc', () => {
    const day = days()
      .map((x) => evidence(x))
      .find((x) => x.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG');
    expect(day).toBeDefined();
    expect(day?.nguCan.doiNhan).toEqual([{ maKhoan: 'Q10:PHO_CHU_15', daKhoaVangVong: true }]);
    const inputs = [tao(12), tao(13, false)];
    const raw = JSON.stringify(inputs);
    const out = thuKernelPhoChuQ10Shadow(inputs, day!.nguCan);
    expect(out.vetDoiNhanNen).toContainEqual({
      maKhoan: 'Q10:PHO_CHU_15',
      maMucNguon: 'Q11:SECTION_12',
      maNhanDuocGhi: 'Q11:SECTION_13',
      trangThai: 'DOI_NHAN_NEN_DA_KHOA',
    });
    expect(out.trangThai.find((x) => x.maMucNguon === 'Q11:SECTION_13')).toMatchObject({
      coNenGoc: false,
      chuNen: false,
    });
    expect(JSON.stringify(inputs)).toBe(raw);
    expect(out).not.toHaveProperty('xepLoai');
  });

  it('ngày không có Vãng Vong: không sinh giả projection PC15', () => {
    const day = days()
      .map((x) => evidence(x))
      .find((x) => x.vangVong.tinhTrang === 'DA_XAC_MINH_KHONG_VANG_VONG');
    expect(day).toBeDefined();
    expect(day?.nguCan.doiNhan).toBeUndefined();
    const out = thuKernelPhoChuQ10Shadow([tao(12)], day!.nguCan);
    expect(out.vetDoiNhanNen.filter((x) => x.maKhoan === 'Q10:PHO_CHU_15')).toEqual([]);
    expect(out.trangThai[0]?.chuNen).toBe(true);
  });

  it('giao tiết đổi Chi tháng: không lấy Vãng Vong lúc chính ngọ làm chứng cứ cả ngày', () => {
    for (const location of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(
        tietKhi.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN),
        location,
      );
      const day = evidence(date, location);
      expect(day.vangVong.tinhTrang).toBe('CHUA_XAC_MINH_GIAO_TIET');
      expect(day.nguCan.doiNhan).toBeUndefined();
      expect(day.nguCan.ngayKhaiPC27?.tinhTrang).toBe('CHUA_XAC_MINH');
      expect(
        thuKernelPhoChuQ10Shadow([tao(12)], day.nguCan).vetDoiNhanNen.filter(
          (x) => x.maKhoan === 'Q10:PHO_CHU_15',
        ),
      ).toEqual([]);
    }
  });

  it('không mạo nhận một nguồn star khác chỉ có tên tương tự', () => {
    const day = days()
      .map((x) => evidence(x))
      .find((x) => x.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG');
    expect(day).toBeDefined();
    const noFactor = { tinh: () => [] } as unknown as TinhYeuToNgayService;
    expect(() => lapChungCuPhoChuQ10TuNgay(day!.ngay.ngayDanSu, zone, lich, noFactor)).toThrow(
      'Nguồn Vãng Vong không khớp bảng Q6 đã đối chiếu',
    );
  });

  it('factor service trả Vãng Vong trùng: fail closed, không cấp chứng cứ cho Q10', () => {
    const day = days()
      .map((x) => evidence(x))
      .find((x) => x.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG');
    expect(day).toBeDefined();
    const factor = factorService
      .tinh({
        chiThang: day!.ngay.chiThangTaiGiuaNgay,
        canNgay: lich.tinhCanChiNgay(day!.ngay.ngayDanSu).can,
        chiNgay: day!.ngay.chiNgay,
        dangThoVuong: false,
      })
      .find((x) => x.ma === MaYeuTo.VANG_VONG);
    expect(factor).toBeDefined();
    const double = { tinh: () => [factor!, factor!] } as unknown as TinhYeuToNgayService;
    expect(() => lapChungCuPhoChuQ10TuNgay(day!.ngay.ngayDanSu, zone, lich, double)).toThrow(
      'Nguồn Vãng Vong bị khai báo trùng',
    );
  });

  it('factor source thiếu chứng cứ Hán: KHÔNG tự nhận PC15 verified', () => {
    const day = days()
      .map((x) => evidence(x))
      .find((x) => x.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG');
    expect(day).toBeDefined();
    const broken = {
      tinh: () => [
        {
          ma: MaYeuTo.VANG_VONG,
          loai: 'THAN_SAT',
          tenKhac: [],
          nguon: [{ loaiNguon: LoaiNguon.HAN_BAN, quyen: 6, tenGoc: '往亡', daXacMinh: false }],
        },
      ],
    } as unknown as TinhYeuToNgayService;
    const result = lapChungCuPhoChuQ10TuNgay(day!.ngay.ngayDanSu, zone, lich, broken);
    expect(result.vangVong.tinhTrang).toBe('CHUA_KHOA_NGUON_YEU_TO');
    expect(result.nguCan.doiNhan).toBeUndefined();
  });

  it('ngày/múi giờ sai bị chặn, không tạo DOB hay yêu cầu Q33', () => {
    expect(() => evidence('2026-02-31')).toThrow();
    expect(() => evidence('2026-11-29', 'Asia/Invalid')).toThrow();
    const day = evidence('2026-11-29');
    expect(day.nguCan).not.toHaveProperty('ngaySinh');
    expect(day.nguCan).not.toHaveProperty('namSinh');
  });
});

import { describe, expect, it } from 'vitest';

import { TinhLichService } from '../calendar/calendar.service';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { LoaiNguon } from '../sources/source-reference';
import { DuKienPhoChuQ10 } from './q10-annotation-priority-proof';
import { thuKernelPhoChuQ10Shadow } from './q10-annotation-unified-shadow';
import { lapChungCuPhoChuQ10TuNgay } from './q10-calendar-evidence';

const tietKhi = new TinhTietKhiService();
const lich = new TinhLichService(tietKhi, new TinhThoVuongService(tietKhi));
const yeuTo = new TinhYeuToNgayService();
const zone = 'Asia/Ho_Chi_Minh';
const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const ngay = (date: string, location = zone) =>
  lapChungCuPhoChuQ10TuNgay(date, location, lich, yeuTo);
const row = (id: number, options: Partial<DuKienPhoChuQ10> = {}): DuKienPhoChuQ10 => ({
  maMucNguon: 'Q11:SECTION_' + String(id).padStart(2, '0'),
  daKhoaNguon: true,
  coNenGoc: true,
  coKyGoc: true,
  chuNen: true,
  chuKy: false,
  phepCan: 'CAT_THANG_HUNG_THEO_NEN',
  coCatThanKhoan06: false,
  ducVanKy: false,
  theoKyKhongTheoNghi: false,
  ...options,
});
const byId = (rows: readonly DuKienPhoChuQ10[], id: number) =>
  rows.find((x) => x.maMucNguon === row(id).maMucNguon);

describe('Q10 PC16: Nguyệt yếm ngày thực từ Q4 → Q10 direct clause → chung shadow', () => {
  it('nguồn Hán PC16 + star Q4 gồm riêng 月厭 và 地火, không gộp định danh', () => {
    expect(DIEU_LE_PHO_CHU_Q10.find((c) => c.so === 16)).toMatchObject({
      trangViet: 836,
      trangHan: ['75a'],
      nguyenVanHan: '凡月厭忌行幸上官不註宜頒詔施恩封拜詔命公卿招賢舉正直遇宜宣政事之日則改宣為布',
    });
    const dates = days().map((d) => ngay(d));
    const has = dates.filter((x) => x.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM');
    const not = dates.filter((x) => x.nguyetYem.tinhTrang === 'DA_XAC_MINH_KHONG_NGUYET_YEM');
    expect(has.length).toBeGreaterThan(0);
    expect(not.length).toBeGreaterThan(0);
    expect(has[0]?.nguyetYem.nguonYeuTo.map((r) => r.loaiNguon).sort()).toEqual([
      LoaiNguon.BAN_VIET,
      LoaiNguon.HAN_BAN,
    ]);
    expect(
      has[0]?.nguyetYem.nguonYeuTo.every(
        (r) => r.quyen === 4 && r.tenGoc === '月厭' && r.daXacMinh,
      ),
    ).toBe(true);
    expect(has[0]?.nguCan.nguyetYemPC16?.tinhTrang).toBe(
      'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN',
    );
    expect(not[0]?.nguCan.nguyetYemPC16?.tinhTrang).toBe('DA_XAC_MINH_KHONG_PHAM');

    const first = has[0]!;
    const factors = yeuTo
      .tinh({
        chiThang: first.ngay.chiThangTaiGiuaNgay,
        canNgay: lich.tinhCanChiNgay(first.ngay.ngayDanSu).can,
        chiNgay: first.ngay.chiNgay,
        dangThoVuong: false,
      })
      .map((f) => f.ma);
    expect(factors).toContain(MaYeuTo.NGUYET_YEM);
    expect(factors).toContain(MaYeuTo.DIA_HOA);
    expect(first.nguyetYem.maYeuTo).toBe(MaYeuTo.NGUYET_YEM);
  });

  it('ngày Nguyệt yếm real: PC16 chỉ lược bốn Nên công vụ, đổi nhãn Tuyên/Bố', () => {
    const proof = days()
      .map((d) => ngay(d))
      .find((x) => x.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM');
    expect(proof).toBeDefined();
    const rows = [
      row(6),
      row(8),
      row(9),
      row(10),
      row(12),
      row(13, { coNenGoc: false, chuNen: false }),
    ];
    const snapshot = JSON.stringify(rows);
    const out = thuKernelPhoChuQ10Shadow(rows, proof!.nguCan);
    for (const id of [6, 8, 9, 10]) {
      expect(byId(out.trangThai, id)).toMatchObject({ chuNen: false, coNenGoc: true });
    }
    expect(out.vetNguCanPC16.map((v) => v.ketQua)).toEqual([
      'LUOC_CHU_NEN',
      'LUOC_CHU_NEN',
      'LUOC_CHU_NEN',
      'LUOC_CHU_NEN',
    ]);
    expect(
      out.vetDoiNhanNen.some(
        (v) =>
          v.maKhoan === 'Q10:PHO_CHU_16' &&
          v.maNhanDuocGhi === 'Q11:SECTION_13' &&
          v.trangThai === 'DOI_NHAN_NEN_DA_KHOA',
      ),
    ).toBe(true);
    expect(byId(out.trangThai, 13)).toMatchObject({ coNenGoc: false, chuNen: false });
    expect(JSON.stringify(rows)).toBe(snapshot);
    expect(out).not.toHaveProperty('ngayTot');
  });

  it('ngày không có Nguyệt yếm: trace không phạm, không tự lược Nên', () => {
    const proof = days()
      .map((d) => ngay(d))
      .find((x) => x.nguyetYem.tinhTrang === 'DA_XAC_MINH_KHONG_NGUYET_YEM');
    expect(proof).toBeDefined();
    const out = thuKernelPhoChuQ10Shadow([row(6), row(8), row(9), row(10), row(12)], proof!.nguCan);
    expect([6, 8, 9, 10].map((id) => byId(out.trangThai, id)?.chuNen)).toEqual([
      true,
      true,
      true,
      true,
    ]);
    expect(out.vetDoiNhanNen.find((v) => v.maKhoan === 'Q10:PHO_CHU_16')?.trangThai).toBe(
      'DA_XAC_MINH_KHONG_PHAM_NGUYET_YEM',
    );
  });

  it('ngày giao tiết đổi tháng ở ba timezone: không suy Nguyệt yếm cho cả ngày', () => {
    for (const location of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(
        tietKhi.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN),
        location,
      );
      const proof = ngay(date, location);
      expect(proof.nguyetYem.tinhTrang).toBe('CHUA_XAC_MINH_GIAO_TIET');
      expect(proof.nguCan.nguyetYemPC16?.tinhTrang).toBe('CHUA_XAC_MINH');
      const out = thuKernelPhoChuQ10Shadow([row(6), row(12)], proof.nguCan);
      expect(byId(out.trangThai, 6)?.chuNen).toBe(true);
      expect(
        out.vetDoiNhanNen.find((v) => v.maKhoan === 'Q10:PHO_CHU_16')?.maNhanDuocGhi,
      ).toBeNull();
    }
  });

  it('Q4 factor service thiếu Nguyệt yếm hoặc chỉ cung cấp Địa Hỏa: fail closed', () => {
    const day = days()
      .map((d) => ngay(d))
      .find((x) => x.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM')!;
    const bad = {
      tinh: (a: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
        yeuTo.tinh(a).filter((f) => f.ma !== MaYeuTo.NGUYET_YEM),
    } as TinhYeuToNgayService;
    expect(() => lapChungCuPhoChuQ10TuNgay(day.ngay.ngayDanSu, zone, lich, bad)).toThrow(
      'Nguồn Nguyệt Yếm không khớp bảng Q4 đã đối chiếu',
    );
  });

  it('Q4 cung cấp duplicate Nguyệt Yếm: không chấp nhận proof trùng', () => {
    const day = days()
      .map((d) => ngay(d))
      .find((x) => x.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM')!;
    const bad = {
      tinh: (a: Parameters<TinhYeuToNgayService['tinh']>[0]) => {
        const xs = yeuTo.tinh(a);
        const factor = xs.find((f) => f.ma === MaYeuTo.NGUYET_YEM)!;
        return [...xs, factor];
      },
    } as TinhYeuToNgayService;
    expect(() => lapChungCuPhoChuQ10TuNgay(day.ngay.ngayDanSu, zone, lich, bad)).toThrow(
      'Nguồn Nguyệt Yếm bị khai báo trùng',
    );
  });

  it('Q4 source ref chưa xác minh => CHUA_XAC_MINH, không lược Nên', () => {
    const day = days()
      .map((d) => ngay(d))
      .find((x) => x.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM')!;
    const bad = {
      tinh: (a: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
        yeuTo
          .tinh(a)
          .map((x) =>
            x.ma === MaYeuTo.NGUYET_YEM
              ? { ...x, nguon: x.nguon.map((r) => ({ ...r, daXacMinh: false })) }
              : x,
          ),
    } as TinhYeuToNgayService;
    const proof = lapChungCuPhoChuQ10TuNgay(day.ngay.ngayDanSu, zone, lich, bad);
    expect(proof.nguyetYem.tinhTrang).toBe('CHUA_KHOA_NGUON_YEU_TO');
    expect(proof.nguCan.nguyetYemPC16?.tinhTrang).toBe('CHUA_XAC_MINH');
    const out = thuKernelPhoChuQ10Shadow([row(6), row(12)], proof.nguCan);
    expect(byId(out.trangThai, 6)?.chuNen).toBe(true);
    expect(out.vetDoiNhanNen.find((v) => v.maKhoan === 'Q10:PHO_CHU_16')?.maNhanDuocGhi).toBeNull();
  });

  it('vẫn là cùng context PC15 + PC16 + PC27, không Q11 fact hay DOB tự sinh', () => {
    const proof = ngay('2026-11-29');
    expect(proof.nguCan.ngayKhaiPC27?.maKhoan).toBe('Q10:PHO_CHU_27');
    expect(proof.nguCan.nguyetYemPC16?.maKhoan).toBe('Q10:PHO_CHU_16');
    expect(proof.nguyetYem.maYeuTo).toBe(MaYeuTo.NGUYET_YEM);
    expect(proof).not.toHaveProperty('coNenGoc');
    expect(proof).not.toHaveProperty('ngaySinh');
    expect(proof).not.toHaveProperty('thoiGianSinh');
  });
});

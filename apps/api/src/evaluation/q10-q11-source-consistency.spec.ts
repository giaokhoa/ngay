import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const vn = 'Asia/Ho_Chi_Minh';
const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));

function source(date: string, zone = vn) {
  const proof = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, activities);
  const canChi = lich.tinhCanChiNgay(date);
  const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, zone));
  const factorList = factors.tinh({
    chiThang: month,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  return { proof, canChi, factorList };
}
const locate = (proof: ReturnType<typeof source>['proof'], n: number) =>
  proof.q11.theoMuc.find((x) => x.maMucNguon === 'Q11:SECTION_' + String(n).padStart(2, '0'))!;

describe('D4 — Q10/Q11 cùng ngày không được mâu thuẫn chứng cứ, không tự thăng cấp verdict', () => {
  it('các ngày thực tháng 11/2026 và Lập Xuân ba múi giờ đều qua cổng nhất quán', () => {
    for (const d of days()) {
      const v = source(d);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(v.proof, v.canChi, v.factorList)).not.toThrow();
      expect(v.proof.q11.theoMuc).toHaveLength(73);
      expect(v.proof.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
    }
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const v = source(day, zone);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(v.proof, v.canChi, v.factorList)).not.toThrow();
      expect(v.proof.q10.nguCan.ngayKhaiPC27?.tinhTrang).toBe('CHUA_XAC_MINH');
    }
  });

  it('Q5 “土王後” is replayed from the SAME Q1 18-day intervals and cannot be promoted to Yi', () => {
    const cases = [
      ['2026-04-16', 'NGOAI_18_NGAY_THO_VUONG', false, false],
      ['2026-04-17', 'NGAY_DAU_18_NGAY', true, false],
      ['2026-04-18', 'SAU_NGAY_DAU_TRUOC_LAP', true, true],
      ['2026-05-04', 'SAU_NGAY_DAU_TRUOC_LAP', true, true],
      ['2026-05-05', 'NGAY_LAP', false, false],
    ] as const;
    for (const [day, region, during, afterStart] of cases) {
      const { proof, canChi, factorList } = source(day);
      expect(proof.ranhMauThuongQ5).toMatchObject({
        ngay: day,
        vungRanh: region,
        dangThoVuongQ1: during,
        daQuaNgayBatDau: afterStart,
        maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
        ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
        duocPhepGhiNhanNhanToQ11: false,
        duocPhepKetLuanNgay: false,
      });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(proof, canChi, factorList)).not.toThrow();
      for (const altered of [
        null,
        { ...proof.ranhMauThuongQ5, duocPhepKetLuanNgay: true },
        { ...proof.ranhMauThuongQ5, duocPhepGhiNhanNhanToQ11: true },
        { ...proof.ranhMauThuongQ5, ketQuaMenhDeMauThuong: 'KHOP_DIEU_KIEN' },
        { ...proof.ranhMauThuongQ5, vungRanh: 'SAI_KHAC_NGUON' },
        { ...proof.ranhMauThuongQ5, daQuaNgayBatDau: !afterStart },
        { ...proof.ranhMauThuongQ5, ngayBatDau: '2001-01-01' },
      ]) {
        const changed = structuredClone(proof);
        Object.assign(changed, { ranhMauThuongQ5: altered });
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(changed, canChi, factorList)).toThrow(
          'Q5 Mẫu Thương bị giả ranh',
        );
      }
    }
  });

  it('four Q4 Bất Tương source exceptions cannot be swapped, deleted or promoted into source-approved Yi', () => {
    const fixtures = [
      ['2026-09-16', 'CHU_HAN_KHONG_THANH_CAN_CHI'],
      ['2027-08-07', 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG'],
      ['2029-10-07', 'HAI_CAP_BAN_VIET_THIEU_HAN'],
    ] as const;
    for (const [date, reason] of fixtures) {
      const v = source(date);
      expect(v.proof.gioiHanBatTuongQ4?.maLyDo).toBe(reason);
      expect(v.proof.gioiHanBatTuongQ4?.duocPhepNoiNen).toBe(false);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(v.proof, v.canChi, v.factorList)).not.toThrow();
      const input = v.proof.gioiHanBatTuongQ4!;
      for (const patch of [
        null,
        { ...input, maLyDo: 'NGOAI_LE_KHAC' },
        { ...input, duocPhepNoiNen: true },
        { ...input, chuBanHan: '宜日吉' },
        { ...input, trangPdfViet: 1 },
      ]) {
        const modified = structuredClone(v.proof);
        Object.assign(modified, { gioiHanBatTuongQ4: patch });
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(modified, v.canChi, v.factorList)).toThrow(
          'Q4/Q11 nguồn Bất Tương bị giả',
        );
      }
    }
    const normal = source('2026-11-29');
    expect(normal.proof.gioiHanBatTuongQ4).toBeNull();
    const forgery = structuredClone(normal.proof);
    Object.assign(forgery, { gioiHanBatTuongQ4: source('2026-09-16').proof.gioiHanBatTuongQ4 });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forgery, normal.canChi, normal.factorList)).toThrow(
      'Q4/Q11 nguồn Bất Tương bị giả',
    );
  });

  it('Q4 月厭 có chứng cứ Kị gốc Q11 nhưng Q10 phủ nhận => fail closed', () => {
    const value = days()
      .map((d) => source(d))
      .find((x) => x.proof.q10.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM')!;
    expect(locate(value.proof, 72).kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(
      true,
    );
    const f = structuredClone(value.proof);
    Object.assign(f.q10.nguyetYem, { tinhTrang: 'DA_XAC_MINH_KHONG_NGUYET_YEM' });
    Object.assign(f.q10.nguCan.nguyetYemPC16!, { tinhTrang: 'DA_XAC_MINH_KHONG_PHAM' });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(f, value.canChi, value.factorList)).toThrow(
      'Q10/Q11 mâu thuẫn chứng cứ thần sát tháng',
    );
  });

  it('Q6 往亡 có chứng cứ Q11 §64 nhưng Q10 phủ nhận => fail closed', () => {
    const value = days()
      .map((d) => source(d))
      .find((x) => x.proof.q10.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG')!;
    expect(locate(value.proof, 64).kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.VANG_VONG)).toBe(
      true,
    );
    const f = structuredClone(value.proof);
    Object.assign(f.q10.vangVong, { tinhTrang: 'DA_XAC_MINH_KHONG_VANG_VONG' });
    Object.assign(f.q10.nguCan, { doiNhan: undefined });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(f, value.canChi, value.factorList)).toThrow(
      'Q10/Q11 mâu thuẫn chứng cứ thần sát tháng',
    );
  });

  it('Trực Q11 ghi khác Trực Q10 cùng ngày => nguồn bị từ chối', () => {
    const value = days()
      .map((d) => source(d))
      .find((x) => locate(x.proof, 64).nenCoChungCu.some((r) => r.loaiDieuKien === 'TRUC'))!;
    const f = structuredClone(value.proof);
    const trace = locate(f, 64).nenCoChungCu.find((x) => x.loaiDieuKien === 'TRUC')!;
    const wrong =
      f.q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.BINH ? ThapNhiTruc.THU : ThapNhiTruc.BINH;
    Object.assign(trace, { maTruc: wrong });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(f, value.canChi, value.factorList)).toThrow(
      'Q10/Q11 mâu thuẫn Thập nhị Trực',
    );
  });

  it('Q11 ngày âm 15 nhưng nguồn tháng Sóc đổi thành 12 => fail closed', () => {
    const value = source('2024-02-24');
    expect(locate(value.proof, 34).kyCoChungCu.some((x) => x.loaiDieuKien === 'NGAY_AM')).toBe(
      true,
    );
    const f = structuredClone(value.proof);
    Object.assign(f.ngayAm, { ngayTrongThang: 12 });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(f, value.canChi, value.factorList)).toThrow(
      'Q11 ngày âm không khớp Sóc nguồn',
    );
  });

  it('a forged Q11 土王用事後 Ji based only on the Q1 during-18-day flag is rejected', () => {
    const value = source('2026-01-20');
    expect(value.proof.thoVuong.dangThoVuong).toBe(true);
    expect(locate(value.proof, 55).kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(
      false,
    );
    // Locate by the actual existing vertical instead of copying a rule from
    // a different original Q11 source section.
    const original = DANH_MUC_73_DUNG_SU_Q11[54]!;
    const exact = activities
      .layQuyTac(original.maVerticalHienTai!)
      .find((r) => r.dieuKien.loai === 'THO_VUONG')!;
    expect(exact).toBeDefined();
    const lexeme = timChuHanChoRuleNguonQ11(original.maMucNguon, exact)!;
    expect(lexeme.chuNguonHan).toBe('土王用事後');
    const forged = structuredClone(value.proof);
    const forgedClause = {
      maRule: exact.ma,
      loaiDieuKien: 'THO_VUONG',
      dangThoVuong: true,
      tacDong: exact.tacDong,
      nguonQ11: exact.nguon,
      nguonYeuTo: [],
      nguonLich: ['LICH:THO_VUONG_18_NGAY_TRUOC_TU_LAP'],
      chuHanCuaDieuKien: lexeme,
    };
    Object.assign(locate(forged, 55), {
      kyCoChungCu: [...locate(forged, 55).kyCoChungCu, forgedClause],
    });
    if (!forged.q11.maMucCoKyChungCu.includes(original.maMucNguon)) {
      Object.assign(forged.q11, {
        maMucCoKyChungCu: [...forged.q11.maMucCoKyChungCu, original.maMucNguon],
      });
    }
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, value.canChi, value.factorList)).toThrow(
      'Q11 raw witness vượt cổng ngữ pháp nguyên thư',
    );
    expect(locate(value.proof, 55).soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
  });

  it('Q11 có raw trace của Ô phệ mà danh sách thần sát từ lần tính chung không có => từ chối', () => {
    const value = days()
      .map((d) => source(d))
      .find((x) => locate(x.proof, 72).nenCoChungCu.some((r) => r.maYeuTo === MaYeuTo.O_PHE))!;
    const removed = value.factorList.filter((item) => item.ma !== MaYeuTo.O_PHE);
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(value.proof, value.canChi, removed)).toThrow(
      'Chứng cứ thần sát Q11 không tồn tại trong lần tính chung',
    );
  });

  it('không thể tự thay 73 heading, xóa tập index, hoặc đặt đã khóa toàn bộ Q11', () => {
    const value = source('2026-11-29');
    const changedHeading = structuredClone(value.proof);
    Object.assign(changedHeading.q11.theoMuc[0]!, { tenHan: 'GHÉP MỤC GIẢ' });
    expect(() =>
      kiemTraTinhNhatQuanNguonQ10Q11(changedHeading, value.canChi, value.factorList),
    ).toThrow('Q11 thay nguồn 73 mục');
    const changedIndex = structuredClone(value.proof);
    Object.assign(changedIndex.q11, { maMucCoNenChungCu: [] });
    if (value.proof.q11.maMucCoNenChungCu.length) {
      expect(() =>
        kiemTraTinhNhatQuanNguonQ10Q11(changedIndex, value.canChi, value.factorList),
      ).toThrow('Chỉ mục chứng cứ Q11 không đồng bộ');
    }
    const premature = structuredClone(value.proof);
    Object.assign(premature.q11.theoMuc[0]!, { daKhoaToanBoMucQ11: true });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(premature, value.canChi, value.factorList)).toThrow(
      'Q11 thay nguồn 73 mục hoặc tự thăng cấp',
    );
  });

  it('ngày/múi giờ của Q10 khác Sóc/Thổ Vượng => không được gộp hai lần tính khác nhau', () => {
    const value = source('2026-11-29');
    const wrong = structuredClone(value.proof);
    Object.assign(wrong.ngayAm, { ngayDanSu: '2026-11-28' });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(wrong, value.canChi, value.factorList)).toThrow(
      'Ngày/múi giờ nguồn Q10/Q11 mâu thuẫn',
    );
    const tzWrong = structuredClone(value.proof);
    Object.assign(tzWrong.thoVuong, { muiGio: 'Pacific/Auckland' });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(tzWrong, value.canChi, value.factorList)).toThrow(
      'Ngày/múi giờ nguồn Q10/Q11 mâu thuẫn',
    );
  });

  it('mất source-only scope hoặc tự đổi số lần tính factor => chặn trước khi public', () => {
    const value = source('2026-11-29');
    const wrongScope = structuredClone(value.proof);
    Object.assign(wrongScope, { phamVi: 'VERIFIED_BEST_DATE' });
    expect(() =>
      kiemTraTinhNhatQuanNguonQ10Q11(wrongScope, value.canChi, value.factorList),
    ).toThrow('Q10/Q11 mất cổng chỉ-chứng-cứ');
    const wrongCalls = structuredClone(value.proof);
    Object.assign(wrongCalls, { soLanTinhYeuToNgay: 2 });
    expect(() =>
      kiemTraTinhNhatQuanNguonQ10Q11(wrongCalls, value.canChi, value.factorList),
    ).toThrow('Q10/Q11 mất cổng chỉ-chứng-cứ');
    expect(value.proof).not.toHaveProperty('ngayTot');
    expect(value.proof).not.toHaveProperty('xepLoai');
  });
});

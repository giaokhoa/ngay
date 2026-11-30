import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const dungSu = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const dates = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const bundle = (date: string, loc = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, loc, lich, factors, dungSu);
const muc = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const row = (out: ReturnType<typeof bundle>, n: number) =>
  out.q11.theoMuc.find((x) => x.maMucNguon === muc(n).maMucNguon)!;
const byCondition = (items: readonly { loaiDieuKien: string }[], kind: string) =>
  items.filter((x) => x.loaiDieuKien === kind);

describe('D4 Q11: Can và Chi ngày thực, chứng cứ gốc từng rule, không dùng kết luận Q10', () => {
  it('Q11 §33 沐浴: đúng ngày Hợi/Tý có Nên nguyên bản, không cần oracle tháng', () => {
    expect(muc(33).tenHan).toBe('沐浴');
    let observed = 0;
    for (const date of dates()) {
      const out = bundle(date);
      const chi = lich.tinhCanChiNgay(date).chi;
      const proof = byCondition(row(out, 33).nenCoChungCu, 'CHI_NGAY');
      const should = chi === DiaChi.HOI || chi === DiaChi.TY;
      expect(proof.length).toBe(should ? 1 : 0);
      for (const x of row(out, 33).nenCoChungCu.filter((x) => x.loaiDieuKien === 'CHI_NGAY')) {
        observed++;
        expect(x.maChiNgay).toBe(chi);
        expect(x.nguonLich).toEqual(['LICH:CAN_CHI_NGAY_DAN_SU']);
        expect(x.nguonYeuTo).toEqual([]);
        expect(x.nguonQ11.every((r) => r.quyen === 11 && r.tenGoc === '沐浴' && r.daXacMinh)).toBe(
          true,
        );
      }
      expect(row(out, 33).daKhoaToanBoMucQ11).toBe(false);
    }
    expect(observed).toBeGreaterThan(0);
  });

  it('Q11 §34 整容剃頭: Kị nguyên bản ngày Đinh nhưng chưa phải kết luận Kị sau Q10', () => {
    expect(muc(34).tenHan).toBe('整容剃頭');
    let matched = 0;
    for (const date of dates()) {
      const out = bundle(date);
      const stem = lich.tinhCanChiNgay(date).can;
      const proof = row(out, 34).kyCoChungCu.filter((x) => x.loaiDieuKien === 'CAN_NGAY');
      expect(proof).toHaveLength(stem === ThienCan.DINH ? 1 : 0);
      if (proof.length) {
        matched++;
        expect(proof[0]?.maCanNgay).toBe(ThienCan.DINH);
        expect(proof[0]?.maRule).toBe('CHINH_DUNG_CAT_TOC_KY_NGAY_DINH');
        expect(proof[0]?.nguonLich).toEqual(['LICH:CAN_CHI_NGAY_DAN_SU']);
      }
      expect(row(out, 34).daKhoaToanBoMucQ11).toBe(false);
    }
    expect(matched).toBeGreaterThan(0);
  });

  it('Q11 §54 開倉庫出貨財: Kị Giáp là Can ngày riêng, không gộp với Trực/Nguyệt yếm', () => {
    expect(muc(54).tenHan).toBe('開倉庫出貨財');
    let matched = 0;
    for (const date of dates()) {
      const out = bundle(date);
      const can = lich.tinhCanChiNgay(date).can;
      const proof = row(out, 54).kyCoChungCu.filter((x) => x.loaiDieuKien === 'CAN_NGAY');
      expect(proof).toHaveLength(can === ThienCan.GIAP ? 1 : 0);
      for (const x of proof) {
        matched++;
        expect(x.maCanNgay).toBe(ThienCan.GIAP);
        expect(x.maRule).toBe('MO_KHO_XUAT_HANG_TIEN_KY_CAN_GIAP');
        expect(x.nguonYeuTo).toEqual([]);
      }
    }
    expect(matched).toBeGreaterThan(0);
  });

  it('không có rule Can/Chi khớp thì chỉ vắng witness, không suy đó là ngày không Nên', () => {
    const date = dates().find(
      (d) => ![DiaChi.HOI, DiaChi.TY].includes(lich.tinhCanChiNgay(d).chi),
    )!;
    const proof = row(bundle(date), 33);
    expect(byCondition(proof.nenCoChungCu, 'CHI_NGAY')).toEqual([]);
    expect(proof.daKhoaToanBoMucQ11).toBe(false);
  });

  it('Q11 rule pha nguồn Q10 không thể tạo chứng cứ Can/Chi gốc giả', () => {
    const date = dates().find((d) => lich.tinhCanChiNgay(d).can === ThienCan.DINH)!;
    const rule = dungSu
      .layQuyTac(LoaiCongViec.CHINH_DUNG_CAT_TOC)
      .find((r) => r.dieuKien.loai === 'CAN_NGAY' && r.dieuKien.can === ThienCan.DINH)!;
    const fake = { ...rule, nguon: [...rule.nguon, { ...rule.nguon[0]!, quyen: 10 }] };
    // §34 now has an exact WHOLE original certificate. The forged
    // one-rule subset + injected Q10 reference must FAIL CLOSED before
    // any lesser individual-rule witness could be returned.
    expect(() =>
      layChungCuTungRuleNguonQ11(muc(34), [fake], [], lich.tinhCanChiNgay(date)),
    ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
  });

  it('ngày đổi Chi tháng Lập Xuân không làm mất dữ kiện CAN/CHI của ngày dân sự', () => {
    for (const loc of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), loc);
      const out = bundle(date, loc);
      const canChi = lich.tinhCanChiNgay(date);
      expect(out.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const tamGoi = row(out, 33);
      expect(byCondition(tamGoi.nenCoChungCu, 'CHI_NGAY').length).toBe(
        [DiaChi.HOI, DiaChi.TY].includes(canChi.chi) ? 1 : 0,
      );
      const catToc = row(out, 34);
      expect(byCondition(catToc.kyCoChungCu, 'CAN_NGAY').length).toBe(
        canChi.can === ThienCan.DINH ? 1 : 0,
      );
      expect(byCondition(tamGoi.nenCoChungCu, 'TRUC')).toEqual([]);
    }
  });

  it('việc→ngày lọc CÙNG chỉ mục theo Kị ngày Đinh, không tạo bộ chọn thứ hai', () => {
    const withWitness = dates().filter((date) =>
      row(bundle(date), 34).kyCoChungCu.some((x) => x.loaiDieuKien === 'CAN_NGAY'),
    );
    const byCalendar = dates().filter((date) => lich.tinhCanChiNgay(date).can === ThienCan.DINH);
    expect(withWitness).toEqual(byCalendar);
    expect(withWitness.length).toBeGreaterThan(0);
  });

  it('không ảnh hưởng yếu tố/tháng và giữ data nguồn chưa đủ để Q10 cân', () => {
    const proof = bundle('2026-11-29');
    expect(proof.soLanTinhYeuToNgay).toBe(1);
    expect(proof.q11.theoMuc).toHaveLength(73);
    expect(proof.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
    expect(proof).not.toHaveProperty('xepLoai');
    expect(proof).not.toHaveProperty('ngayTot');
    expect(proof).not.toHaveProperty('ngaySinh');
  });
});

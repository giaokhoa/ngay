import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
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
const vn = 'Asia/Ho_Chi_Minh';
const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const chungCuNgay = (date: string, zone = vn) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, dungSu);
const muc = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const lay = (bundle: ReturnType<typeof chungCuNgay>, n: number) =>
  bundle.q11.theoMuc.find((row) => row.maMucNguon === muc(n).maMucNguon)!;
const theoTruc = (rows: readonly { loaiDieuKien: string; maTruc?: ThapNhiTruc }[]) =>
  rows.filter((row) => row.loaiDieuKien === 'TRUC');

describe('D4 Q11: Kiến trừ Q4 (Thập nhị Trực) là chứng cứ source-positive cùng index 73 mục', () => {
  it('toàn tháng 11/2026, §64 捕捉 ghi Nên Chấp/Thu đúng lịch thực, không phán ngày tốt', () => {
    let chap = 0;
    let thu = 0;
    for (const date of days()) {
      const result = chungCuNgay(date);
      const truc = result.q10.ngay.trucTaiGiuaNgay;
      const log = theoTruc(lay(result, 64).nenCoChungCu);
      if (truc === ThapNhiTruc.CHAP || truc === ThapNhiTruc.THU) {
        expect(log).toHaveLength(1);
        expect(log[0]?.maTruc).toBe(truc);
        if (truc === ThapNhiTruc.CHAP) chap++;
        else thu++;
      } else {
        expect(log).toEqual([]);
      }
      for (const trace of lay(result, 64).nenCoChungCu.filter((t) => t.loaiDieuKien === 'TRUC')) {
        expect(trace.nguonLich).toEqual(['Q4:建除十二神']);
        expect(trace.nguonYeuTo).toEqual([]);
        expect(
          trace.nguonQ11.every((ref) => ref.quyen === 11 && ref.daXacMinh && ref.tenGoc === '捕捉'),
        ).toBe(true);
        expect(trace.maRule).toBe(
          truc === ThapNhiTruc.CHAP
            ? 'TROC_NA_BAT_BO_NEN_CHAP_NHAT'
            : 'TROC_NA_BAT_BO_NEN_THU_NHAT',
        );
        expect(result).not.toHaveProperty('ngayTot');
      }
      expect(lay(result, 64).daKhoaToanBoMucQ11).toBe(false);
    }
    expect(chap).toBeGreaterThan(0);
    expect(thu).toBeGreaterThan(0);
  });

  it('§71/72/73 đều có Kị Bình/Thu theo đúng Q11, nhưng chỉ là Kị nguyên bản chưa cân Q10', () => {
    let observed = 0;
    for (const date of days()) {
      const result = chungCuNgay(date);
      const truc = result.q10.ngay.trucTaiGiuaNgay;
      for (const id of [71, 72, 73]) {
        const kyTruc = theoTruc(lay(result, id).kyCoChungCu);
        if (truc === ThapNhiTruc.BINH || truc === ThapNhiTruc.THU) {
          expect(kyTruc).toHaveLength(1);
          expect(kyTruc[0]?.maTruc).toBe(truc);
          observed++;
        } else {
          expect(kyTruc).toEqual([]);
        }
        expect(lay(result, id).daKhoaToanBoMucQ11).toBe(false);
      }
    }
    expect(observed).toBeGreaterThan(0);
  });

  it('một chỉ mục Q11 dùng cả hai chiều; việc §64 lọc đúng các ngày Chấp/Thu có witness', () => {
    const datesByWitness = days().filter(
      (date) => theoTruc(lay(chungCuNgay(date), 64).nenCoChungCu).length > 0,
    );
    const datesByQ4 = days().filter((date) =>
      [ThapNhiTruc.CHAP, ThapNhiTruc.THU].includes(chungCuNgay(date).q10.ngay.trucTaiGiuaNgay),
    );
    expect(datesByWitness).toEqual(datesByQ4);
    expect(datesByWitness.length).toBeGreaterThan(0);
    for (const date of days().filter((date) => !datesByWitness.includes(date))) {
      expect(lay(chungCuNgay(date), 64).daKhoaToanBoMucQ11).toBe(false);
    }
  });

  it('giao tiết đổi Chi tháng tại Việt Nam/Mỹ/New Zealand => không kết luận Trực cả ngày', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const result = chungCuNgay(date, zone);
      expect(result.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      expect(result.q10.nguCan.ngayKhaiPC27?.tinhTrang).toBe('CHUA_XAC_MINH');
      for (const id of [64, 71, 72, 73]) {
        expect(theoTruc(lay(result, id).nenCoChungCu)).toEqual([]);
        expect(theoTruc(lay(result, id).kyCoChungCu)).toEqual([]);
        expect(lay(result, id).daKhoaToanBoMucQ11).toBe(false);
      }
    }
  });

  it('không context Chi tháng: Q11 không tự đoán Trực từ Chi ngày', () => {
    const date = days().find((d) =>
      [ThapNhiTruc.CHAP, ThapNhiTruc.THU].includes(chungCuNgay(d).q10.ngay.trucTaiGiuaNgay),
    )!;
    const canChi = lich.tinhCanChiNgay(date);
    const item = muc(64);
    const output = layChungCuTungRuleNguonQ11(
      item,
      dungSu.layQuyTac(LoaiCongViec.TROC_NA_BAT_BO),
      [],
      canChi,
    );
    expect(theoTruc(output.nenCoChungCu)).toEqual([]);
    expect(output.soRuleChuaDuPhuongPhap).toBeGreaterThanOrEqual(2);
    expect(output.daKhoaToanBoMucQ11).toBe(false);
  });

  it('nguồn Q10 được trộn vào rule Q11 thì không có chứng cứ Trực gốc giả', () => {
    const date = days().find((d) => chungCuNgay(d).q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.CHAP)!;
    const index = chungCuNgay(date);
    const original = dungSu
      .layQuyTac(LoaiCongViec.TROC_NA_BAT_BO)
      .find((rule) => rule.dieuKien.loai === 'TRUC' && rule.dieuKien.truc === ThapNhiTruc.CHAP)!;
    const mixed = { ...original, nguon: [...original.nguon, { ...original.nguon[0]!, quyen: 10 }] };
    // Once the whole original §64 has been independently source-certified,
    // a substituted Q10 ref or missing two original clauses must HARD FAIL.
    expect(() =>
      layChungCuTungRuleNguonQ11(muc(64), [mixed], [], lich.tinhCanChiNgay(date), {
        chiThangTheoTiet: index.q10.ngay.chiThangTaiGiuaNgay,
        tietKhiDoiChiThangTrongNgay: [],
      }),
    ).toThrow(/Q11/);
  });
});

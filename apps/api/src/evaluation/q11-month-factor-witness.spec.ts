import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4 } from '../factors/q4-shared-position-definitions';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapChungCuPhoChuQ10TuNgay } from './q10-calendar-evidence';
import {
  ChungCuChiThangQ11,
  lapChiMucChungCuNguonQ11,
  layChungCuTungRuleNguonQ11,
} from './q11-native-fact-witness';

const terms = new TinhTietKhiService();
const lich = new TinhLichService(terms, new TinhThoVuongService(terms));
const factorSvc = new TinhYeuToNgayService();
const dungSu = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const lookup = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;

function facts(date: string, location = tz) {
  const proof = lapChungCuPhoChuQ10TuNgay(date, location, lich, factorSvc);
  const canChi = lich.tinhCanChiNgay(date);
  const input = factorSvc.tinh({
    chiThang: proof.ngay.chiThangTaiGiuaNgay,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  const context: ChungCuChiThangQ11 = {
    chiThangTheoTiet: proof.ngay.chiThangTaiGiuaNgay,
    tietKhiDoiChiThangTrongNgay: proof.ngay.tietKhiDoiChiThangTrongNgay,
  };
  return { proof, canChi, input, context };
}

const index = (date: string) => {
  const d = facts(date);
  return lapChiMucChungCuNguonQ11(dungSu, d.input, d.canChi, d.context);
};
const row = (out: ReturnType<typeof index>, n: number) =>
  out.theoMuc.find((x) => x.maMucNguon === lookup(n).maMucNguon)!;

describe('Q11 raw: tháng theo tiết/Q4 月厭, Q6 往亡 → Kị từng rule, chưa cân Q10', () => {
  it('ngày Nguyệt yếm thực: Q11 §71/72/73 nhận Kị nguồn 月厭, không sinh kết luận cuối', () => {
    const date = days().find(
      (date) => facts(date).proof.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM',
    );
    expect(date).toBeDefined();
    const out = index(date!);
    for (const n of [71, 72, 73]) {
      const r = row(out, n);
      expect(r.kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(true);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(r).not.toHaveProperty('coKyGoc');
    }
    expect(out.maMucCoKyChungCu).toEqual(
      expect.arrayContaining(['Q11:SECTION_71', 'Q11:SECTION_72', 'Q11:SECTION_73']),
    );
    expect(out.phamVi).toBe('Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION');
  });

  it('ngày Vãng vong thực: Q11 §64 捕捉 có Kị gốc Q6, không coi là ngày xấu tổng quát', () => {
    const date = days().find(
      (date) => facts(date).proof.vangVong.tinhTrang === 'DA_XAC_MINH_VANG_VONG',
    );
    expect(date).toBeDefined();
    expect(lookup(64).tenHan).toBe('捕捉');
    const out = index(date!);
    const x = row(out, 64);
    expect(x.kyCoChungCu.some((v) => v.maYeuTo === MaYeuTo.VANG_VONG)).toBe(true);
    expect(
      x.kyCoChungCu
        .find((v) => v.maYeuTo === MaYeuTo.VANG_VONG)
        ?.nguonQ11.every((ref) => ref.quyen === 11 && ref.tenGoc === '捕捉' && ref.daXacMinh),
    ).toBe(true);
    expect(out).not.toHaveProperty('ngayTot');
  });

  it('không có chứng cứ Chi tháng thì chỉ ghi Nên/Kị Q5 fixed, không suy 月厭/往亡', () => {
    const date = days().find(
      (d) => facts(d).proof.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM',
    )!;
    const d = facts(date);
    const without = lapChiMucChungCuNguonQ11(dungSu, d.input, d.canChi);
    const withMonth = lapChiMucChungCuNguonQ11(dungSu, d.input, d.canChi, d.context);
    expect(row(withMonth, 72).kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(true);
    expect(row(without, 72).kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(false);
    expect(row(without, 72).soRuleChuaDuPhuongPhap).toBeGreaterThan(
      row(withMonth, 72).soRuleChuaDuPhuongPhap,
    );
    // Fixed Can-Chi witnesses survive without month. Later verified Q5
    // month/season Yi factors must be withheld rather than copied across.
    for (const trace of row(without, 72).nenCoChungCu) {
      expect(row(withMonth, 72).nenCoChungCu).toContainEqual(trace);
    }
  });

  it('ngày giao tiết đổi Chi tháng tại ba múi giờ: không ghi Kị tháng cho CẢ NGÀY', () => {
    for (const location of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(
        terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN),
        location,
      );
      const d = facts(date, location);
      expect(d.context.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const raw = layChungCuTungRuleNguonQ11(
        lookup(72),
        dungSu.layQuyTac(LoaiCongViec.AN_TANG),
        d.input,
        d.canChi,
        d.context,
      );
      expect(raw.kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(false);
      expect(raw.daKhoaToanBoMucQ11).toBe(false);
    }
  });

  it('factor 月厭 giả cho ngày Q4 không có sao: fail closed thay vì ghi Kị không nguồn', () => {
    const date = days().find(
      (date) => facts(date).proof.nguyetYem.tinhTrang === 'DA_XAC_MINH_KHONG_NGUYET_YEM',
    )!;
    const d = facts(date);
    const original = DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4.find(
      (x) => x.ma === MaYeuTo.NGUYET_YEM,
    )!;
    const fake = {
      ma: original.ma,
      loai: original.loai,
      tenKhac: original.tenKhac,
      nguon: original.nguon,
    };
    expect(() =>
      layChungCuTungRuleNguonQ11(
        lookup(72),
        dungSu.layQuyTac(LoaiCongViec.AN_TANG),
        [...d.input, fake],
        d.canChi,
        d.context,
      ),
    ).toThrow('Nguồn Nguyệt Yếm không khớp bảng Q4 đã đối chiếu');
  });

  it('Nguyệt yếm giả có đúng vị trí nhưng source unverified: không sinh Kị', () => {
    const date = days().find(
      (date) => facts(date).proof.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM',
    )!;
    const d = facts(date);
    const altered = d.input.map((factor) =>
      factor.ma === MaYeuTo.NGUYET_YEM
        ? { ...factor, nguon: factor.nguon.map((src) => ({ ...src, daXacMinh: false })) }
        : factor,
    );
    // Tampering a VERIFIED Q4 factor in source-complete §72 now
    // fails hard; missing evidence must never become source-negative.
    expect(() =>
      layChungCuTungRuleNguonQ11(
        lookup(72),
        dungSu.layQuyTac(LoaiCongViec.AN_TANG),
        altered,
        d.canChi,
        d.context,
      ),
    ).toThrow('không khớp công thức song bản');
  });

  it('Q11 §19 xuất hành: Nguyệt Yếm Kị Hán-only với Q10 song chứng, không giả nguồn Việt Q11', () => {
    const date = days().find(
      (date) => facts(date).proof.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM',
    )!;
    const d = facts(date);
    const result = layChungCuTungRuleNguonQ11(
      lookup(19),
      dungSu.layQuyTac(LoaiCongViec.XUAT_HANH),
      d.input,
      d.canChi,
      d.context,
    );
    const k = result.kyCoChungCu.find((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM);
    expect(k?.maRule).toBe('XUAT_HANH_Q10_KY_NGUYET_YEM');
    expect(k?.nguonQ11.filter((ref) => ref.quyen === 11)).toEqual([
      expect.objectContaining({ loaiNguon: LoaiNguon.HAN_BAN, tenGoc: '行幸遣使' }),
    ]);
    expect(k?.nguonQ11.filter((ref) => ref.quyen === 10)).toHaveLength(2);
    expect(result.soRuleChuaDuNguon).toBe(0);
  });

  it('factor 月厭 trùng hoặc sai tên identity không được tạo Kị, input bất biến', () => {
    const date = days().find(
      (date) => facts(date).proof.nguyetYem.tinhTrang === 'DA_XAC_MINH_NGUYET_YEM',
    )!;
    const d = facts(date);
    const snapshot = JSON.stringify(d.input);
    const same = d.input.find((x) => x.ma === MaYeuTo.NGUYET_YEM)!;
    expect(() =>
      layChungCuTungRuleNguonQ11(
        lookup(72),
        dungSu.layQuyTac(LoaiCongViec.AN_TANG),
        [...d.input, same],
        d.canChi,
        d.context,
      ),
    ).toThrow('Trùng factor Q11');
    const ok = layChungCuTungRuleNguonQ11(
      lookup(72),
      dungSu.layQuyTac(LoaiCongViec.AN_TANG),
      d.input,
      d.canChi,
      d.context,
    );
    expect(JSON.stringify(d.input)).toBe(snapshot);
    expect(ok.kyCoChungCu.some((x) => x.maYeuTo === MaYeuTo.NGUYET_YEM)).toBe(true);
  });
});

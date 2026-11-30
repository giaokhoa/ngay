import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_NGUYET_PHA } from '../factors/monthly-break-definition';
import {
  kiemTraNguyetPhaTheoNguyetBieuQ20,
  layDacTaNguyetPhaLienQuyenQ11,
} from '../factors/q20-cross-volume-monthly-break-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const spec = layDacTaNguyetPhaLienQuyenQ11(MaYeuTo.NGUYET_PHA)!;

// Hand-transcribed Q20 Vietnamese T2 printed p311 (PDF p312),
// Hán WYG_019-2a: month Dần has 月破申, then all months advance.
const NGUYET_PHA_TAI = {
  DAN: DiaChi.THAN,
  MAO: DiaChi.DAU,
  THIN: DiaChi.TUAT,
  TI: DiaChi.HOI,
  NGO: DiaChi.TY,
  MUI: DiaChi.SUU,
  THAN: DiaChi.DAN,
  DAU: DiaChi.MAO,
  TUAT: DiaChi.THIN,
  HOI: DiaChi.TI,
  TY: DiaChi.NGO,
  SUU: DiaChi.MUI,
} as const;

const getDay = (date: string, tz = zone) => {
  const canChi = lich.tinhCanChiNgay(date);
  const chiThang = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, tz));
  return {
    canChi,
    chiThang,
    yeuTo: factors.tinh({
      chiThang,
      chiNgay: canChi.chi,
      canNgay: canChi.can,
      dangThoVuong: false,
    }),
  };
};
const bundle = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, factors, rules);

function findOriginalRule() {
  for (const section of DANH_MUC_73_DUNG_SU_Q11) {
    if (!section.maVerticalHienTai) continue;
    const source = rules
      .layQuyTac(section.maVerticalHienTai)
      .find(
        (r) =>
          r.dieuKien.loai === 'YEU_TO' &&
          r.dieuKien.ma === MaYeuTo.NGUYET_PHA &&
          sourceRuleQ11DaKhoa(r.nguon, section.tenHan),
      );
    if (source) return { section, source };
  }
  throw new Error('No original Q11 monthly break source rule');
}

describe('D4 月破: cross-volume Q4/Q10/Q20 source proof on ONE Q11 witness kernel', () => {
  it('admission anchors exactly three Q10/Q20 Việt-Hán refs; no Q4 factor identity spoofing', () => {
    expect(spec.ma).toBe(MaYeuTo.NGUYET_PHA);
    expect(spec.tenHan).toBe('月破');
    expect(spec.phuongPhap).toBe('CHONG_CHI_THANG_THEO_NGUYET_BIEU');
    expect(spec.nguon).toEqual(DINH_NGHIA_NGUYET_PHA.nguon);
    expect(spec.nguon).toHaveLength(3);
    expect(spec.nguon.map((ref) => [ref.loaiNguon, ref.quyen, ref.trang ?? null])).toEqual([
      [LoaiNguon.BAN_VIET, 20, 311],
      [LoaiNguon.HAN_BAN, 10, null],
      [LoaiNguon.HAN_BAN, 20, null],
    ]);
    expect(spec.nguon.every((ref) => ref.daXacMinh && ref.tenGoc === '月破')).toBe(true);
    expect(layDacTaYeuToTrucDaKhoaQ11(MaYeuTo.NGUYET_PHA)).toBeNull();
    expect(layDacTaNguyetPhaLienQuyenQ11(MaYeuTo.NGUYET_YEM)).toBeNull();
  });

  it('12 Chi tháng × 12 Chi ngày: independently pinned Nguyệt biểu equals Kiến-Trừ 破', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (const branch of DIA_CHI_THEO_THU_TU) {
        const canNgay = lich.tinhCanChiNgay('2026-11-01').can;
        const yeuTo = factors.tinh({
          chiThang: month,
          chiNgay: branch,
          canNgay,
          dangThoVuong: false,
        });
        const proof = kiemTraNguyetPhaTheoNguyetBieuQ20(spec, yeuTo, month, branch);
        expect(proof.coYeuTo).toBe(branch === NGUYET_PHA_TAI[month]);
        expect(proof.coYeuTo).toBe(tinhThapNhiTruc(month, branch) === ThapNhiTruc.PHA);
        expect(proof.daKhoaNguon).toBe(true);
      }
    }
  });

  it('source implementation coverage +23 original Q11 rules; no whole-book completeness', () => {
    const audit = kiemKeRuleNguonQ11(rules);
    expect(audit.soMucGoc).toBe(73);
    expect(audit.soMucCoCrosswalk).toBe(38);
    expect(audit.soMucChuaCrosswalk).toBe(35);
    expect(audit.soRuleDaKhoaNguonQ11TrongCode).toBe(697);
    expect(audit.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(408);
    expect(audit.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(216);
    expect(audit.soRuleKhongThuocNguonQ11).toBe(68);
    const { section, source } = findOriginalRule();
    expect(section.tenHan).toBeTruthy();
    expect(source.dieuKien.loai).toBe('YEU_TO');
    expect(coPhepDocTungDieuKienNguonQ11(source)).toBe(true);
    expect(
      audit.theoMuc.every((r) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(r.trangThai),
      ),
    ).toBe(true);
  });

  it('real 2026 month Q20 月破 witness always has matched original Q11 rule + cross-volume refs', () => {
    let total = 0;
    for (let n = 0; n < 365; n++) {
      const date = congNgayDanSu('2026-01-01', n);
      const b = bundle(date);
      const d = getDay(date);
      const rawQ20 = b.q11.theoMuc
        .flatMap((row) => [...row.nenCoChungCu, ...row.kyCoChungCu])
        .filter((trace) => trace.maYeuTo === MaYeuTo.NGUYET_PHA);
      const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      if (d.canChi.chi === NGUYET_PHA_TAI[d.chiThang] && !changing) {
        expect(rawQ20.length).toBeGreaterThan(0);
        total += rawQ20.length;
      } else {
        expect(rawQ20).toEqual([]);
      }
      for (const trace of rawQ20) {
        expect(trace.nguonYeuTo).toEqual(spec.nguon);
        expect(trace.nguonQ11.every((ref) => ref.quyen === 11 && ref.daXacMinh)).toBe(true);
      }
      expect(b.q11.theoMuc.every((row) => row.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(total).toBeGreaterThan(0);
  }, 40000);

  it('Q20 factor absent, duplicated or tampered fails closed against independently verified positions', () => {
    const date = Array.from({ length: 40 }, (_, i) => congNgayDanSu('2026-11-01', i)).find(
      (date) => {
        const d = getDay(date);
        return d.canChi.chi === NGUYET_PHA_TAI[d.chiThang];
      },
    )!;
    expect(date).toBeTruthy();
    const d = getDay(date);
    const fact = d.yeuTo.find((x) => x.ma === MaYeuTo.NGUYET_PHA)!;
    expect(fact).toBeDefined();
    expect(() =>
      kiemTraNguyetPhaTheoNguyetBieuQ20(
        spec,
        d.yeuTo.filter((x) => x.ma !== MaYeuTo.NGUYET_PHA),
        d.chiThang,
        d.canChi.chi,
      ),
    ).toThrow('không khớp Nguyệt biểu');
    expect(() =>
      kiemTraNguyetPhaTheoNguyetBieuQ20(spec, [...d.yeuTo, fact], d.chiThang, d.canChi.chi),
    ).toThrow('trùng factor');
    const forged = d.yeuTo.map((x) =>
      x.ma === MaYeuTo.NGUYET_PHA
        ? { ...x, nguon: x.nguon.map((ref) => ({ ...ref, daXacMinh: false })) }
        : x,
    );
    expect(
      kiemTraNguyetPhaTheoNguyetBieuQ20(spec, forged, d.chiThang, d.canChi.chi).daKhoaNguon,
    ).toBe(false);
  });

  it('all Q11 Nguyệt Phá witnesses suppressed for entire month-changing Jie in three zones', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), tz);
      const b = bundle(date, tz);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const traces = b.q11.theoMuc
        .flatMap((row) => [...row.nenCoChungCu, ...row.kyCoChungCu])
        .filter((x) => x.maYeuTo === MaYeuTo.NGUYET_PHA);
      expect(traces).toEqual([]);
      expect(b.q11.theoMuc.every((row) => row.daKhoaToanBoMucQ11 === false)).toBe(true);
    }
  });

  it('two-direction Q11 trace provenance and one factor pass/day preserved, never Q10 annotation', () => {
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const days = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const { section } = findOriginalRule();
    const result = traChungCuHaiChieuQ11(
      days,
      zone,
      { lich, yeuTo: { tinh: call }, quyTac: rules },
      section.maMucNguon,
    );
    expect(call).toHaveBeenCalledTimes(30);
    for (const row of result.theoViec!.chiTietChungCuTheoNgay) {
      const onDay = result.theoNgay.find((x) => x.ngayDanSu === row.ngayDanSu)!;
      const match = onDay.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === section.maMucNguon);
      if (match) expect(match).toBe(row.mucNguon);
      expect(row.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(days);
    expect(result).not.toHaveProperty('ngayTot');
  });

  it('source proof rejects invented Q20 identity or invalid Chi rather than matching fake positions', () => {
    expect(() =>
      kiemTraNguyetPhaTheoNguyetBieuQ20(
        { ...spec, tenHan: '月厭' as '月破' },
        [],
        DiaChi.DAN,
        DiaChi.THAN,
      ),
    ).toThrow('sai định danh');
    expect(() =>
      kiemTraNguyetPhaTheoNguyetBieuQ20(spec, [], 'DIA_CHI_KHONG_CO' as DiaChi, DiaChi.THAN),
    ).toThrow('Thiếu Chi tháng');
  });
});

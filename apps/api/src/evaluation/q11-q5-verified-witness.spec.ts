import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  layDacTaYeuToThangDaKhoaQ11,
  layDinhNghiaChiNgayQ5DaKhoaQ11,
} from '../factors/q11-monthly-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

// Independent transcription of Hán Q5 WYG_005-59b: 正二申, 三四戌,
// 五六子, 七八寅, 九十辰, 十一十二午. NOT imported from factor definitions.
const GIAI_THAN_Q5: Readonly<Record<DiaChi, DiaChi>> = {
  DAN: DiaChi.THAN,
  MAO: DiaChi.THAN,
  THIN: DiaChi.TUAT,
  TI: DiaChi.TUAT,
  NGO: DiaChi.TY,
  MUI: DiaChi.TY,
  THAN: DiaChi.DAN,
  DAU: DiaChi.DAN,
  TUAT: DiaChi.THIN,
  HOI: DiaChi.THIN,
  TY: DiaChi.NGO,
  SUU: DiaChi.NGO,
};

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const muc = DANH_MUC_73_DUNG_SU_Q11.find((s) => s.maMucNguon === 'Q11:SECTION_33')!;
const dungSuRules = rules.layQuyTac(LoaiCongViec.TAM_GOI);
function fromDate(date: string, tz = zone) {
  const canChiNgay = lich.tinhCanChiNgay(date);
  const chiThangTheoTiet = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, tz));
  const yeuTo = factors.tinh({
    chiThang: chiThangTheoTiet,
    chiNgay: canChiNgay.chi,
    canNgay: canChiNgay.can,
    dangThoVuong: false,
  });
  return { canChiNgay, chiThangTheoTiet, yeuTo };
}
function oneSection(date: string, list = dungSuRules, tz = zone) {
  const { canChiNgay, chiThangTheoTiet, yeuTo } = fromDate(date, tz);
  const monthChange = lich
    .tinhTietKhiTrongNgay(date, tz)
    .filter((t) =>
      [
        TietKhi.LAP_XUAN,
        TietKhi.KINH_TRAP,
        TietKhi.THANH_MINH,
        TietKhi.LAP_HA,
        TietKhi.MANG_CHUNG,
        TietKhi.TIEU_THU,
        TietKhi.LAP_THU,
        TietKhi.BACH_LO,
        TietKhi.HAN_LO,
        TietKhi.LAP_DONG,
        TietKhi.DAI_TUYET,
        TietKhi.TIEU_HAN,
      ].includes(t),
    );
  return layChungCuTungRuleNguonQ11(muc, list, yeuTo, canChiNgay, {
    chiThangTheoTiet,
    tietKhiDoiChiThangTrongNgay: monthChange,
  });
}

describe('D4 Q5 source-verified Giải thần and Trừ thần across ONE Q11 reader', () => {
  it('Giai Than has exact independent 12-branch Q5 oracle and two original-book references', () => {
    const spec = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.GIAI_THAN)!;
    expect(spec.quyen).toBe(5);
    expect(spec.tenHan).toBe('解神');
    expect(spec.danhMuc).toHaveLength(1);
    for (const month of DIA_CHI_THEO_THU_TU) {
      expect(spec.danhMuc[0]!.chiNgayTheoChiThang[month]).toEqual([GIAI_THAN_Q5[month]]);
    }
    expect(spec.danhMuc[0]!.nguon.map((x) => x.loaiNguon).sort()).toEqual([
      LoaiNguon.BAN_VIET,
      LoaiNguon.HAN_BAN,
    ]);
    expect(
      spec.danhMuc[0]!.nguon.every((x) => x.quyen === 5 && x.tenGoc === '解神' && x.daXacMinh),
    ).toBe(true);
  });

  it('Tru than is Q5 五離 alias 除神, fixed only on 申酉; no invented monthly factor', () => {
    const def = layDinhNghiaChiNgayQ5DaKhoaQ11(MaYeuTo.NGU_LY)!;
    expect(def.chiNgay).toEqual([DiaChi.THAN, DiaChi.DAU]);
    expect(def.nguon.map((x) => x.loaiNguon).sort()).toEqual([
      LoaiNguon.BAN_VIET,
      LoaiNguon.HAN_BAN,
    ]);
    expect(def.nguon.every((x) => x.quyen === 5 && x.tenGoc === '五離' && x.daXacMinh)).toBe(true);
    expect(layDinhNghiaChiNgayQ5DaKhoaQ11(MaYeuTo.GIAI_THAN)).toBeNull();
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.NGU_LY)).toBeNull();
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.TU_PHE)).toBeNull();
  });

  it('§33 Tắm gội has exact six source rules; Q5 conditions use shared Q11 interpreter', () => {
    expect(muc.tenHan).toBe('沐浴');
    expect(dungSuRules.map((r) => r.ma).sort()).toEqual(
      [
        'TAM_GOI_NEN_TRU_NHAT',
        'TAM_GOI_NEN_GIAI_THAN',
        'TAM_GOI_NEN_TRU_THAN',
        'TAM_GOI_NEN_HOI_NHAT',
        'TAM_GOI_NEN_TY_NHAT',
        'TAM_GOI_KY_PHUC_XA',
      ].sort(),
    );
    let giaiCount = 0,
      truCount = 0;
    for (const date of days()) {
      const { canChiNgay, chiThangTheoTiet } = fromDate(date);
      const row = oneSection(date);
      const gotGiai = row.nenCoChungCu.filter((x) => x.maYeuTo === MaYeuTo.GIAI_THAN);
      const gotTru = row.nenCoChungCu.filter((x) => x.maYeuTo === MaYeuTo.NGU_LY);
      expect(gotGiai.length).toBe(canChiNgay.chi === GIAI_THAN_Q5[chiThangTheoTiet] ? 1 : 0);
      expect(gotTru.length).toBe([DiaChi.THAN, DiaChi.DAU].includes(canChiNgay.chi) ? 1 : 0);
      for (const x of [...gotGiai, ...gotTru]) {
        expect(
          x.nguonQ11.every((ref) => ref.quyen === 11 && ref.tenGoc === '沐浴' && ref.daXacMinh),
        ).toBe(true);
        expect(x.nguonYeuTo.every((ref) => ref.quyen === 5 && ref.daXacMinh)).toBe(true);
      }
      giaiCount += gotGiai.length;
      truCount += gotTru.length;
      expect(row.daKhoaToanBoMucQ11).toBe(false); // 伏社 remains unadmitted here
      expect(row.soRuleChuaDuPhuongPhap).toBeGreaterThanOrEqual(1);
    }
    expect(giaiCount).toBeGreaterThan(0);
    expect(truCount).toBeGreaterThan(0);
  });

  it('admission audit uses same Q5 registry as runtime; no complete section declaration', () => {
    const report = kiemKeRuleNguonQ11(rules);
    expect(report.soMucGoc).toBe(73);
    const bathing = report.theoMuc.find((x) => x.maMucNguon === muc.maMucNguon)!;
    expect(bathing.soRuleTrongCode).toBe(6);
    expect(bathing.soRuleCoNguonQ11DaKhoa).toBe(6);
    expect(bathing.soRuleCoPhepDocTungDieuKien).toBe(5);
    expect(bathing.maRuleChuaCoPhepDoc).toEqual(['TAM_GOI_KY_PHUC_XA']);
    expect(bathing.trangThai).toBe('CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE');
    for (const ma of [MaYeuTo.GIAI_THAN, MaYeuTo.NGU_LY]) {
      const r = dungSuRules.find((x) => x.dieuKien.loai === 'YEU_TO' && x.dieuKien.ma === ma)!;
      expect(coPhepDocTungDieuKienNguonQ11(r)).toBe(true);
    }
  });

  it('forged or missing Q5 factor is rejected against independent original Q5 position', () => {
    const dateGiai = days().find((d) => {
      const v = fromDate(d);
      return v.canChiNgay.chi === GIAI_THAN_Q5[v.chiThangTheoTiet];
    })!;
    const dateTru = days().find((d) =>
      [DiaChi.THAN, DiaChi.DAU].includes(fromDate(d).canChiNgay.chi),
    )!;
    for (const [date, code] of [
      [dateGiai, MaYeuTo.GIAI_THAN],
      [dateTru, MaYeuTo.NGU_LY],
    ] as const) {
      const ctx = fromDate(date);
      expect(ctx.yeuTo.some((x) => x.ma === code)).toBe(true);
      const filtered = ctx.yeuTo.filter((x) => x.ma !== code);
      const one = dungSuRules.filter((x) => x.dieuKien.loai === 'YEU_TO' && x.dieuKien.ma === code);
      expect(() =>
        layChungCuTungRuleNguonQ11(muc, one, filtered, ctx.canChiNgay, {
          chiThangTheoTiet: ctx.chiThangTheoTiet,
          tietKhiDoiChiThangTrongNgay: [],
        }),
      ).toThrow();
    }
  });

  it('duplicated or unverified factor does not yield two Q5 witnesses or fake source', () => {
    const date = days().find((d) => fromDate(d).yeuTo.some((x) => x.ma === MaYeuTo.GIAI_THAN))!;
    const ctx = fromDate(date);
    const factor = ctx.yeuTo.find((x) => x.ma === MaYeuTo.GIAI_THAN)!;
    const one = dungSuRules.filter(
      (x) => x.dieuKien.loai === 'YEU_TO' && x.dieuKien.ma === MaYeuTo.GIAI_THAN,
    );
    const month = { chiThangTheoTiet: ctx.chiThangTheoTiet, tietKhiDoiChiThangTrongNgay: [] };
    expect(() =>
      layChungCuTungRuleNguonQ11(muc, one, [...ctx.yeuTo, factor], ctx.canChiNgay, month),
    ).toThrow('Trùng factor Q11');
    const corrupt = ctx.yeuTo.map((x) =>
      x.ma === MaYeuTo.GIAI_THAN
        ? { ...x, nguon: x.nguon.map((ref) => ({ ...ref, daXacMinh: false })) }
        : x,
    );
    // §33 now has a source-locked SIX-rule whole-original certificate.
    // Supplying only a single rule to the certificate is a forged subset,
    // and a corrupt Q5 witness may not downgrade the whole source silently.
    expect(() =>
      layChungCuTungRuleNguonQ11(muc, dungSuRules, corrupt, ctx.canChiNgay, month),
    ).toThrow();
  });

  it('monthly 解神 witness cannot be asserted across Lập Xuân in three timezones', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), tz);
      const proof = oneSection(date, dungSuRules, tz);
      expect(proof.nenCoChungCu.some((x) => x.maYeuTo === MaYeuTo.GIAI_THAN)).toBe(false);
      expect(proof.daKhoaToanBoMucQ11).toBe(false);
    }
  });

  it('day→activity and activity→days carry the same Q5 source traces with one factor pass/day', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const range = days();
    const query = traChungCuHaiChieuQ11(
      range,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      muc.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(range.length);
    for (const row of query.theoViec!.chiTietChungCuTheoNgay) {
      const fromDay = query.theoNgay.find(
        (x) => x.ngayDanSu === row.ngayDanSu,
      )!.chiTietMucCoChungCuNguon;
      if (row.mucNguon.nenCoChungCu.length || row.mucNguon.kyCoChungCu.length) {
        expect(fromDay.find((x) => x.maMucNguon === muc.maMucNguon)).toBe(row.mucNguon);
      }
      expect(row.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(query.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(range);
    expect(query).not.toHaveProperty('ngayTot');
  });
});

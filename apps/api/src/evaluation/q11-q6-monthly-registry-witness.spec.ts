import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_YEU_TO_THEO_CHI_THANG } from '../factors/factor-definitions';
import {
  MA_11_YEU_TO_THANG_QUYEN_6_DA_CO_ORACLE,
  layDacTaYeuToThangDaKhoaQ11,
} from '../factors/q11-monthly-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const days = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));
const bundle = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, lich, factors, rules);
const section = (work: LoaiCongViec) =>
  DANH_MUC_73_DUNG_SU_Q11.find((s) => s.maVerticalHienTai === work)!;
const ruleCode = (ma: MaYeuTo) =>
  rules
    .layQuyTac(LoaiCongViec.CAU_PHUC)
    .find((rule) => rule.dieuKien.loai === 'YEU_TO' && rule.dieuKien.ma === ma)!;
function context(date: string, tz = zone) {
  const canChi = lich.tinhCanChiNgay(date);
  const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, tz));
  return {
    canChi,
    month,
    factorList: factors.tinh({
      chiThang: month,
      chiNgay: canChi.chi,
      canNgay: canChi.can,
      dangThoVuong: false,
    }),
  };
}
const rawRule = (code: MaYeuTo, date: string, tz = zone) => {
  const d = context(date, tz);
  const q10 = bundle(date, tz).q10;
  return layChungCuTungRuleNguonQ11(
    section(LoaiCongViec.CAU_PHUC),
    [ruleCode(code)],
    d.factorList,
    d.canChi,
    {
      chiThangTheoTiet: d.month,
      tietKhiDoiChiThangTrongNgay: q10.ngay.tietKhiDoiChiThangTrongNgay,
    },
  );
};

describe('D4: ONE oracle-locked Q6 monthly factor registry → all 73 original Q11 headings', () => {
  it('allowlist is EXACTLY the 11 Q6 month-branch definitions with independent 12×12 Hán oracle', () => {
    expect(MA_11_YEU_TO_THANG_QUYEN_6_DA_CO_ORACLE).toHaveLength(11);
    expect(new Set(MA_11_YEU_TO_THANG_QUYEN_6_DA_CO_ORACLE)).toEqual(
      new Set(DINH_NGHIA_YEU_TO_THEO_CHI_THANG.map((d) => d.ma)),
    );
    for (const ma of MA_11_YEU_TO_THANG_QUYEN_6_DA_CO_ORACLE) {
      const spec = layDacTaYeuToThangDaKhoaQ11(ma)!;
      const definition = spec.danhMuc.filter((d) => d.ma === ma);
      expect(definition).toHaveLength(1);
      expect(spec.quyen).toBe(6);
      expect(definition[0]!.nguon.map((ref) => ref.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        definition[0]!.nguon.every(
          (ref) => ref.quyen === 6 && ref.tenGoc === spec.tenHan && ref.daXacMinh,
        ),
      ).toBe(true);
    }
    // Explicitly NOT a blanket admission of every registered monthly star.
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.TU_PHE)).toBeNull();
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.THIEN_DUC)).toBeNull();
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.NGUYET_YEM)?.quyen).toBe(4);
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.VANG_VONG)?.tenHan).toBe('往亡');
  });

  it('all 11 Q6 monthly factors are covered by ONE condition reader, not 11 Q11 engines', () => {
    const report = kiemKeRuleNguonQ11(rules);
    expect(report.soMucGoc).toBe(73);
    expect(report.soMucCoCrosswalk).toBe(38);
    expect(report.soMucChuaCrosswalk).toBe(35);
    expect(report.soRuleDaCoPhepDocDieuKien).toBeGreaterThan(147);
    expect(report.soRuleChuaCoPhepDocDieuKien).toBeGreaterThan(0);
    expect(report.phamVi).toBe('KIEM_KE_RULE_DA_CO_KHONG_PHAI_DO_PHU_HAN_Q11_HAY_ORACLE_NGAY');
    for (const ma of [MaYeuTo.KIEP_SAT, MaYeuTo.TAI_SAT, MaYeuTo.NGUYET_SAT, MaYeuTo.NGUYET_HINH]) {
      expect(coPhepDocTungDieuKienNguonQ11(ruleCode(ma))).toBe(true);
    }
    // Q5 四廢 is independently Hán-oracled as a seasonal Can-Chi source family;
    // this remains outside the Q6 MONTHLY registry but is admitted by the unified Q11 reader.
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.TU_PHE)).toBeNull();
    expect(coPhepDocTungDieuKienNguonQ11(ruleCode(MaYeuTo.TU_PHE))).toBe(true);
  });

  it('real November days: Kiếp/Tai/Nguyệt sát/Nguyệt hình Q6 cause Q11 original Ji traces only on source dates', () => {
    const codes = [
      MaYeuTo.KIEP_SAT,
      MaYeuTo.TAI_SAT,
      MaYeuTo.NGUYET_SAT,
      MaYeuTo.NGUYET_HINH,
    ] as const;
    const matched = new Map<MaYeuTo, number>();
    for (const date of days()) {
      const d = context(date);
      const original = bundle(date);
      const allTraces = original.q11.theoMuc.flatMap((row) => row.kyCoChungCu);
      for (const code of codes) {
        const factorsPresent = d.factorList.some((x) => x.ma === code);
        const witness = allTraces.filter((x) => x.maYeuTo === code);
        expect(witness.length > 0).toBe(factorsPresent);
        for (const trace of witness) {
          expect(trace.loaiDieuKien).toBe('YEU_TO');
          expect(trace.nguonQ11.every((ref) => ref.quyen === 11 && ref.daXacMinh)).toBe(true);
          expect(trace.nguonYeuTo.every((ref) => ref.quyen === 6 && ref.daXacMinh)).toBe(true);
        }
        if (witness.length) matched.set(code, (matched.get(code) ?? 0) + 1);
      }
      expect(original.q11.theoMuc.every((row) => row.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(original).not.toHaveProperty('ngayTot');
    }
    expect([...matched.keys()].sort()).toEqual([...codes].sort());
  });

  it('no match for a specific Q6 star means NO raw witness, not a verified absence of Ji', () => {
    const date = days().find((d) => !context(d).factorList.some((x) => x.ma === MaYeuTo.KIEP_SAT))!;
    expect(date).toBeDefined();
    // §2 is now a full original-source contract: never permit a
    // singleton to masquerade as original Kị, even on a non-Kiếp day.
    expect(() => rawRule(MaYeuTo.KIEP_SAT, date)).toThrow(
      'Mục Q11 đã khóa không còn đúng toàn văn',
    );
    const full = bundle(date).q11.theoMuc[1]!;
    expect(full.kyCoChungCu.filter((trace) => trace.maYeuTo === MaYeuTo.KIEP_SAT)).toEqual([]);
    expect(full.daKhoaToanBoMucQ11).toBe(false);
    expect(full).not.toHaveProperty('khongKyGoc');
  });

  it('a forged Q6 factor on an invalid month/day position fails closed against the 12×12 table', () => {
    const date = days().find((d) => !context(d).factorList.some((x) => x.ma === MaYeuTo.KIEP_SAT))!;
    const d = context(date);
    const definition = DINH_NGHIA_YEU_TO_THEO_CHI_THANG.find((x) => x.ma === MaYeuTo.KIEP_SAT)!;
    expect(() =>
      layChungCuTungRuleNguonQ11(
        section(LoaiCongViec.CAU_PHUC),
        [ruleCode(MaYeuTo.KIEP_SAT)],
        [
          ...d.factorList,
          {
            ma: definition.ma,
            loai: definition.loai,
            tenKhac: definition.tenKhac,
            nguon: definition.nguon,
          },
        ],
        d.canChi,
        { chiThangTheoTiet: d.month, tietKhiDoiChiThangTrongNgay: [] },
      ),
    ).toThrow('Nguồn KIEP_SAT không khớp bảng Q6 đã đối chiếu');
  });

  it('duplicate factor and source tampering cannot create two/false Q11 Ji witnesses', () => {
    const date = days().find((d) => context(d).factorList.some((x) => x.ma === MaYeuTo.KIEP_SAT))!;
    const d = context(date);
    const found = d.factorList.find((x) => x.ma === MaYeuTo.KIEP_SAT)!;
    const chiThang = { chiThangTheoTiet: d.month, tietKhiDoiChiThangTrongNgay: [] };
    expect(() =>
      layChungCuTungRuleNguonQ11(
        section(LoaiCongViec.CAU_PHUC),
        [ruleCode(MaYeuTo.KIEP_SAT)],
        [...d.factorList, found],
        d.canChi,
        chiThang,
      ),
    ).toThrow('Trùng factor Q11');
    const corrupted = d.factorList.map((x) =>
      x.ma === MaYeuTo.KIEP_SAT
        ? { ...x, nguon: x.nguon.map((ref) => ({ ...ref, daXacMinh: false })) }
        : x,
    );
    expect(() =>
      layChungCuTungRuleNguonQ11(
        section(LoaiCongViec.CAU_PHUC),
        [ruleCode(MaYeuTo.KIEP_SAT)],
        corrupted,
        d.canChi,
        chiThang,
      ),
    ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
  });

  it('a month-changing Jie in each of three zones prohibits ALL whole-day Q6 monthly traces', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), tz);
      const source = bundle(date, tz);
      expect(source.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const codes = new Set(MA_11_YEU_TO_THANG_QUYEN_6_DA_CO_ORACLE);
      for (const row of source.q11.theoMuc) {
        expect(
          [...row.nenCoChungCu, ...row.kyCoChungCu].some(
            (trace) => trace.maYeuTo !== undefined && codes.has(trace.maYeuTo),
          ),
        ).toBe(false);
      }
      expect(source.q11.theoMuc.every((row) => row.daKhoaToanBoMucQ11 === false)).toBe(true);
    }
  });

  it('independent Q11 rule source is required; Q10 supplements are never relabelled original Q11', () => {
    const date = days().find((d) => context(d).factorList.some((x) => x.ma === MaYeuTo.KIEP_SAT))!;
    const rule = ruleCode(MaYeuTo.KIEP_SAT);
    const contaminated = { ...rule, nguon: [...rule.nguon, { ...rule.nguon[0]!, quyen: 10 }] };
    const d = context(date);
    // Keep the complete source contract intact except for this one
    // deliberately borrowed Q10 reference: the compiler must reject it.
    const complete = rules
      .layQuyTac(LoaiCongViec.CAU_PHUC)
      .map((r) => (r.ma === rule.ma ? contaminated : r));
    expect(() =>
      layChungCuTungRuleNguonQ11(section(LoaiCongViec.CAU_PHUC), complete, d.factorList, d.canChi, {
        chiThangTheoTiet: d.month,
        tietKhiDoiChiThangTrongNgay: [],
      }),
    ).toThrow(/Q11/);
  });
});

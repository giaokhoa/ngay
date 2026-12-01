import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { nguonBatTuongQ4ChuaDuPhepNoiNen } from '../factors/q4-bat-tuong-12-original-han-months';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  kiemTraTapCanChiTheoChiThangQ11,
  layDacTaTapCanChiTheoChiThangQ11,
} from '../factors/q4-monthly-can-chi-set-source-proof';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

// Twelve independently transcribed first entries from Việt T1 pp357–358 and Hán Q4.
// Exhaustive 12-month ×60 CanChi oracle exists separately in
// factors/bat-tuong.spec.ts and is NOT imported from production definitions.
const SOURCE_SAMPLE: Readonly<Record<DiaChi, string>> = {
  DAN: 'TAN:HOI',
  MAO: 'CANH:TUAT',
  THIN: 'KY:DAU',
  TI: 'DINH:DAU',
  NGO: 'BINH:THAN',
  MUI: 'AT:MUI',
  THAN: 'AT:TI',
  DAU: 'GIAP:THIN',
  TUAT: 'MAU:THIN',
  HOI: 'QUY:MAO',
  TY: 'NHAM:DAN',
  SUU: 'TAN:SUU',
};
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const spec = layDacTaTapCanChiTheoChiThangQ11(MaYeuTo.BAT_TUONG)!;
function day(date: string, z = tz) {
  const canChi = lich.tinhCanChiNgay(date);
  const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, z));
  const list = factors.tinh({
    chiThang: month,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  return { canChi, month, list };
}
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
function original() {
  const muc = DANH_MUC_73_DUNG_SU_Q11[26]!;
  const rule = rules
    .layQuyTac(muc.maVerticalHienTai!)
    .find(
      (r) =>
        r.dieuKien.loai === 'YEU_TO' &&
        r.dieuKien.ma === MaYeuTo.BAT_TUONG &&
        sourceRuleQ11DaKhoa(r.nguon, muc.tenHan),
    );
  if (!rule) throw new Error('Missing Q11 original Bát Tương Yi rule');
  return { muc, rule };
}

describe('D4 Q4 陰陽不將: one shared monthly SET of CanChi, original Q11 Yi remains partial', () => {
  it('source Q4/Vietnamese identity for Yin/Yang Not-Against, not Q5 unrelated star', () => {
    expect(layDacTaTapCanChiTheoChiThangQ11(MaYeuTo.NGUYET_PHA)).toBeNull();
    expect(spec.ma).toBe(MaYeuTo.BAT_TUONG);
    expect(spec.quyen).toBe(4);
    expect(spec.tenHan).toBe('陰陽不將');
    expect(spec.canChiThangRequired).toBe(true);
    expect(spec.dinhNghia.nguon.map((x) => x.loaiNguon).sort()).toEqual([
      LoaiNguon.BAN_VIET,
      LoaiNguon.HAN_BAN,
    ]);
    expect(
      spec.dinhNghia.nguon.every(
        (ref) => ref.quyen === 4 && ref.tenGoc === '陰陽不將' && ref.daXacMinh,
      ),
    ).toBe(true);
    expect(spec.dinhNghia.nguon.find((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET)?.trang).toBe(
      356,
    );
    const { muc, rule } = original();
    expect(muc.tenHan).toBe('嫁娶');
    expect(coPhepDocTungDieuKienNguonQ11(rule)).toBe(true);
  });

  it('12 source samples from pp357–358 and full 12×60 month/day proof, no duplicates', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      const pairs = spec.dinhNghia.tapCanChiNgayTheoChiThang[month].map((x) => x.can + ':' + x.chi);
      expect(pairs).toContain(SOURCE_SAMPLE[month]);
      expect(pairs.length).toBeGreaterThanOrEqual(10);
      expect(pairs.length).toBeLessThanOrEqual(18);
      expect(new Set(pairs).size).toBe(pairs.length);
      for (let n = 0; n < 60; n++) {
        const cc = { can: THIEN_CAN_THEO_THU_TU[n % 10]!, chi: DIA_CHI_THEO_THU_TU[n % 12]! };
        const list = factors.tinh({
          chiThang: month,
          canNgay: cc.can,
          chiNgay: cc.chi,
          dangThoVuong: false,
        });
        const proof = kiemTraTapCanChiTheoChiThangQ11(spec, list, month, cc);
        expect(proof.coYeuTo, month + '/' + cc.can + cc.chi).toBe(
          pairs.includes(cc.can + ':' + cc.chi),
        );
        expect(proof.daKhoaNguon).toBe(true);
      }
    }
  });

  it('audit opens 1 code rule 613→614, all 73 original section oracles still missing', () => {
    const result = kiemKeRuleNguonQ11(rules);
    expect(result.soMucGoc).toBe(73);
    expect(result.soRuleDaKhoaNguonQ11TrongCode).toBe(759);
    expect(result.soRuleDaCoPhepDocDieuKien).toBe(749);
    expect(result.soRuleChuaCoPhepDocDieuKien).toBe(10);
    expect(result.soRuleKhongThuocNguonQ11).toBe(6);
    expect(
      result.theoMuc.every((x) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(x.trangThai),
      ),
    ).toBe(true);
  });

  it('365 dates, monthly source set yields Q11 positive only on a checked pair except Jie', () => {
    let seen = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date),
        d = day(date);
      const sourceSet = spec.dinhNghia.tapCanChiNgayTheoChiThang[d.month];
      const sourceMatch = sourceSet.some((x) => x.can === d.canChi.can && x.chi === d.canChi.chi);
      const jie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const traces = b.q11.theoMuc
        .flatMap((r) => [...r.nenCoChungCu, ...r.kyCoChungCu])
        .filter((r) => r.maYeuTo === MaYeuTo.BAT_TUONG);
      const sourceBlocked = nguonBatTuongQ4ChuaDuPhepNoiNen(d.month, d.canChi.can, d.canChi.chi);
      expect(traces.length > 0, date).toBe(sourceMatch && !jie && !sourceBlocked);
      seen += traces.length;
      for (const trace of traces) {
        expect(trace.tacDong).toBe('NEN');
        expect(trace.nguonYeuTo).toEqual(spec.dinhNghia.nguon);
        expect(
          trace.nguonQ11.every((ref) => ref.quyen === 11 && ref.tenGoc === '嫁娶' && ref.daXacMinh),
        ).toBe(true);
      }
      expect(b.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(seen).toBeGreaterThan(0);
  }, 90000);

  it('missing/duplicate/revoked Q4 factor fails closed, cannot make a chosen day', () => {
    const d = Array.from({ length: 365 }, (_, i) => congNgayDanSu('2026-01-01', i)).find((x) =>
      day(x).list.some((f) => f.ma === MaYeuTo.BAT_TUONG),
    )!;
    const input = day(d);
    const fact = input.list.find((x) => x.ma === MaYeuTo.BAT_TUONG)!;
    expect(() =>
      kiemTraTapCanChiTheoChiThangQ11(
        spec,
        input.list.filter((x) => x.ma !== MaYeuTo.BAT_TUONG),
        input.month,
        input.canChi,
      ),
    ).toThrow('không khớp bảng');
    expect(() =>
      kiemTraTapCanChiTheoChiThangQ11(spec, [...input.list, fact], input.month, input.canChi),
    ).toThrow('Trùng factor');
    const corrupt = input.list.map((f) =>
      f.ma === MaYeuTo.BAT_TUONG
        ? { ...f, nguon: f.nguon.map((ref) => ({ ...ref, daXacMinh: false })) }
        : f,
    );
    const res = kiemTraTapCanChiTheoChiThangQ11(spec, corrupt, input.month, input.canChi);
    expect(res.daKhoaNguon).toBe(false);
    const { muc, rule } = original();
    // §27 is now a COMPLETE original-source contract: a deliberately
    // one-rule subset is forbidden before a forged Q4 factor can be used.
    expect(() =>
      layChungCuTungRuleNguonQ11(muc, [rule], corrupt, input.canChi, {
        chiThangTheoTiet: input.month,
        tietKhiDoiChiThangTrongNgay: [],
      }),
    ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn Hán–Việt và bộ rule gốc');
    expect(() => layChungCuTungRuleNguonQ11(muc, [rule], input.list, input.canChi)).toThrow(
      'Mục Q11 đã khóa không còn đúng toàn văn Hán–Việt và bộ rule gốc',
    );
  });

  it('three-zone Lập Xuân withholds whole-day source Yi, not false Ji', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), z);
      const b = bundle(date, z);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const raw = b.q11.theoMuc
        .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
        .filter((x) => x.maYeuTo === MaYeuTo.BAT_TUONG);
      expect(raw).toEqual([]);
    }
  });

  it('day→activity and activity→days reuse the same Q4 source proof', () => {
    const spy = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(input));
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const { muc } = original();
    const result = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      muc.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const r of result.theoViec!.chiTietChungCuTheoNgay) {
      const row = result.theoNgay.find((x) => x.ngayDanSu === r.ngayDanSu)!;
      const match = row.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === muc.maMucNguon);
      if (match) expect(match).toBe(r.mucNguon);
      expect(r.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(dates);
  });
});

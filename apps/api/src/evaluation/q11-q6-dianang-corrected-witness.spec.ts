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
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  kiemTraDiaNangQ6TheoBangDinhChinh,
  layDacTaDiaNangQ6DaKhoa,
} from '../factors/q6-dianang-corrected-source-proof';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

/**
 * Independently Hán-transcribed from Q6 WYG_006-56b..58a 按 and
 * Việt T1 pp540–541, NOT the corrupted 歴例 text on WYG_006-55a.
 * 24 exact Can-Chi per 12 month branches, not 12 daily Chi positions.
 */
const CORRECTED: Readonly<Record<DiaChi, readonly string[]>> = {
  DAN: ['CANH:TY', 'CANH:NGO'],
  MAO: ['AT:MUI', 'QUY:SUU'],
  THIN: ['GIAP:TY', 'NHAM:NGO'],
  TI: ['KY:MAO', 'KY:DAU'],
  NGO: ['NHAM:TUAT', 'GIAP:THIN'],
  MUI: ['BINH:THIN', 'BINH:TUAT'],
  THAN: ['DINH:TI', 'DINH:HOI'],
  DAU: ['BINH:DAN', 'BINH:THAN'],
  TUAT: ['TAN:SUU', 'TAN:MUI'],
  HOI: ['MAU:DAN', 'MAU:THAN'],
  TY: ['TAN:MAO', 'TAN:DAU'],
  SUU: ['QUY:DAU', 'AT:MAO'],
};
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const spec = layDacTaDiaNangQ6DaKhoa(MaYeuTo.DIA_NANG)!;
function day(d: string, z = tz) {
  const canChi = lich.tinhCanChiNgay(d);
  const chiThang = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(d, z));
  const list = factors.tinh({
    chiThang,
    chiNgay: canChi.chi,
    canNgay: canChi.can,
    dangThoVuong: false,
  });
  return { canChi, chiThang, list };
}
function original() {
  for (const muc of DANH_MUC_73_DUNG_SU_Q11) {
    if (!muc.maVerticalHienTai) continue;
    const rule = rules
      .layQuyTac(muc.maVerticalHienTai)
      .find(
        (r) =>
          r.dieuKien.loai === 'YEU_TO' &&
          r.dieuKien.ma === MaYeuTo.DIA_NANG &&
          sourceRuleQ11DaKhoa(r.nguon, muc.tenHan),
      );
    if (rule) return { muc, rule };
  }
  throw new Error('Không có mệnh đề Q11 gốc Địa Nang');
}
const keyofDay = (can: string, chi: string) => can + ':' + chi;

describe('D4 Q6 地囊: source-corrected 按 24 CanChi, do NOT use rejected 歴例', () => {
  it('one Q6 identity and verified two-edition refs explicitly call out 23 erroneous glyphs', () => {
    expect(layDacTaDiaNangQ6DaKhoa(MaYeuTo.NGUYET_PHA)).toBeNull();
    expect(spec.ma).toBe(MaYeuTo.DIA_NANG);
    expect(spec.tenHan).toBe('地囊');
    expect(spec.phuongPhap).toBe('HAI_CAN_CHI_THEO_CHI_THANG_BANG_AN_DINH_CHINH');
    expect(spec.dinhNghia.nguon.map((x) => x.loaiNguon).sort()).toEqual([
      LoaiNguon.BAN_VIET,
      LoaiNguon.HAN_BAN,
    ]);
    expect(
      spec.dinhNghia.nguon.every(
        (x) =>
          x.quyen === 6 &&
          x.tenGoc === '地囊' &&
          x.ghiChu?.includes('48 chữ nhầm 23 chữ') &&
          x.daXacMinh,
      ),
    ).toBe(true);
    expect(spec.dinhNghia.nguon.find((x) => x.loaiNguon === LoaiNguon.BAN_VIET)?.trang).toBe(540);
    expect(coPhepDocTungDieuKienNguonQ11(original().rule)).toBe(true);
  });

  it('corrected Hán month table is distinct from rejected transmission', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      const actual = spec.dinhNghia.tapCanChiNgayTheoChiThang[month].map((x) =>
        keyofDay(x.can, x.chi),
      );
      expect(actual).toEqual(CORRECTED[month]);
      expect(new Set(actual).size).toBe(2);
    }
    expect(CORRECTED.MAO).toEqual(['AT:MUI', 'QUY:SUU']);
    expect(CORRECTED.MAO).not.toContain('QUY:MUI'); // first old calendar reading
    expect(CORRECTED.TI).toContain('KY:DAU');
    expect(CORRECTED.TI).not.toContain('KY:SUU'); // first old table's corrupted form
    expect(CORRECTED.NGO).toEqual(['NHAM:TUAT', 'GIAP:THIN']);
    expect(CORRECTED.NGO).not.toContain('MAU:THIN');
  });

  it('12×60 exact Hán oracle: match only corrected month/day CanChi, not any same branch', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const date = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const all = factors.tinh({
          chiThang: month,
          canNgay: date.can,
          chiNgay: date.chi,
          dangThoVuong: false,
        });
        const proof = kiemTraDiaNangQ6TheoBangDinhChinh(spec, all, month, date);
        const expected = CORRECTED[month].includes(keyofDay(date.can, date.chi));
        expect(proof.coYeuTo, month + ' ' + date.can + date.chi).toBe(expected);
        expect(proof.daKhoaNguon).toBe(true);
      }
    }
  });

  it('7 additional original Q11 coded rules readable, but all 73 headings remain source-incomplete', () => {
    const report = kiemKeRuleNguonQ11(rules);
    expect(report.soMucGoc).toBe(73);
    expect(report.soRuleDaKhoaNguonQ11TrongCode).toBe(697);
    expect(report.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(580);
    expect(report.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(44);
    expect(report.soRuleKhongThuocNguonQ11).toBe(68);
    expect(
      report.theoMuc.every((x) =>
        ['CHUA_CO_CROSSWALK', 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE'].includes(x.trangThai),
      ),
    ).toBe(true);
  });

  it('365 real dates produce source-positive 地囊 only at corrected table position, no date verdict', () => {
    let count = 0;
    for (let n = 0; n < 365; n++) {
      const d = congNgayDanSu('2026-01-01', n);
      const evidence = bundle(d);
      const context = day(d);
      const matches = evidence.q11.theoMuc
        .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
        .filter((x) => x.maYeuTo === MaYeuTo.DIA_NANG);
      const crossJie = evidence.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      expect(matches.length > 0, 'Q6 地囊 ' + d).toBe(
        !crossJie &&
          CORRECTED[context.chiThang].includes(keyofDay(context.canChi.can, context.canChi.chi)),
      );
      for (const trace of matches) {
        expect(trace.nguonYeuTo).toEqual(spec.dinhNghia.nguon);
        expect(trace.nguonQ11.every((x) => x.quyen === 11 && x.daXacMinh)).toBe(true);
      }
      count += matches.length;
      expect(evidence.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(evidence).not.toHaveProperty('ngayTot');
    }
    expect(count).toBeGreaterThan(0);
  }, 40000);

  it('missing/duplicated/revoked source reference fails closed vs corrected Hán source', () => {
    const d = Array.from({ length: 90 }, (_, i) => congNgayDanSu('2026-11-01', i)).find((date) =>
      day(date).list.some((x) => x.ma === MaYeuTo.DIA_NANG),
    )!;
    expect(d).toBeDefined();
    const input = day(d);
    const fact = input.list.find((x) => x.ma === MaYeuTo.DIA_NANG)!;
    expect(() =>
      kiemTraDiaNangQ6TheoBangDinhChinh(
        spec,
        input.list.filter((x) => x.ma !== MaYeuTo.DIA_NANG),
        input.chiThang,
        input.canChi,
      ),
    ).toThrow('không khớp bảng đính chính');
    expect(() =>
      kiemTraDiaNangQ6TheoBangDinhChinh(spec, [...input.list, fact], input.chiThang, input.canChi),
    ).toThrow('Trùng factor');
    const forged = input.list.map((x) =>
      x.ma === MaYeuTo.DIA_NANG
        ? { ...x, nguon: x.nguon.map((ref) => ({ ...ref, daXacMinh: false })) }
        : x,
    );
    expect(
      kiemTraDiaNangQ6TheoBangDinhChinh(spec, forged, input.chiThang, input.canChi).daKhoaNguon,
    ).toBe(false);
    const { muc, rule } = original();
    if (['Q11:SECTION_41', 'Q11:SECTION_44'].includes(muc.maMucNguon)) {
      // §41/§44 are now FULL original-source contracts; a single-rule
      // subset is itself a forged source set, even when Q6 provenance
      // corruption would have separately blocked a raw witness.
      expect(() =>
        layChungCuTungRuleNguonQ11(muc, [rule], forged, input.canChi, {
          chiThangTheoTiet: input.chiThang,
          tietKhiDoiChiThangTrongNgay: [],
        }),
      ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
    } else {
      const witness = layChungCuTungRuleNguonQ11(muc, [rule], forged, input.canChi, {
        chiThangTheoTiet: input.chiThang,
        tietKhiDoiChiThangTrongNgay: [],
      });
      expect([...witness.nenCoChungCu, ...witness.kyCoChungCu]).toEqual([]);
      expect(witness.soRuleChuaDuNguon).toBe(1);
    }
  });

  it('Lập Xuân in 3 IANA zones withholds whole-day corrected Q6 witness', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const b = bundle(date, zone);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const witnesses = b.q11.theoMuc
        .flatMap((x) => [...x.nenCoChungCu, ...x.kyCoChungCu])
        .filter((x) => x.maYeuTo === MaYeuTo.DIA_NANG);
      expect(witnesses).toEqual([]);
    }
  });

  it('date→use and use→date retain identical corrected Q6 source trace, one factor pass/date', () => {
    const spy = vi.fn((context: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
      factors.tinh(context),
    );
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const sec = original().muc;
    const out = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const record of out.theoViec!.chiTietChungCuTheoNgay) {
      const date = out.theoNgay.find((x) => x.ngayDanSu === record.ngayDanSu)!;
      const fromDay = date.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === sec.maMucNguon);
      if (fromDay) expect(fromDay).toBe(record.mucNguon);
      expect(record.mucNguon.daKhoaToanBoMucQ11).toBe(false);
      expect(record.mucNguon).not.toHaveProperty('ngayTot');
    }
    expect(out.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(dates);
  });
});

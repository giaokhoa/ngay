import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  layDacTaYeuToThangDaKhoaQ11,
  MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE,
} from '../factors/q11-monthly-verified-registry';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { coPhepDocTungDieuKienNguonQ11, kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layChungCuTungRuleNguonQ11, sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

// Independent transcription of Q6 Hán WYG_006-20b, WYG_006-24b:
// 大時: 正月起卯逆行四仲; 天吏: 正月起酉逆行四仲.
// Not imported from the production source definitions.
const ORACLE: Readonly<
  Record<MaYeuTo.DAI_THOI | MaYeuTo.THIEN_LAI, Readonly<Record<DiaChi, DiaChi>>>
> = {
  [MaYeuTo.DAI_THOI]: {
    DAN: DiaChi.MAO,
    MAO: DiaChi.TY,
    THIN: DiaChi.DAU,
    TI: DiaChi.NGO,
    NGO: DiaChi.MAO,
    MUI: DiaChi.TY,
    THAN: DiaChi.DAU,
    DAU: DiaChi.NGO,
    TUAT: DiaChi.MAO,
    HOI: DiaChi.TY,
    TY: DiaChi.DAU,
    SUU: DiaChi.NGO,
  },
  [MaYeuTo.THIEN_LAI]: {
    DAN: DiaChi.DAU,
    MAO: DiaChi.NGO,
    THIN: DiaChi.MAO,
    TI: DiaChi.TY,
    NGO: DiaChi.DAU,
    MUI: DiaChi.NGO,
    THAN: DiaChi.MAO,
    DAU: DiaChi.TY,
    TUAT: DiaChi.DAU,
    HOI: DiaChi.NGO,
    TY: DiaChi.MAO,
    SUU: DiaChi.TY,
  },
};
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const days = () => Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
const context = (date: string, zone = tz) => {
  const canChi = lich.tinhCanChiNgay(date);
  const month = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, zone));
  return {
    canChi,
    month,
    list: factors.tinh({
      chiThang: month,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    }),
  };
};
const bundle = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factors, rules);
function original(ma: MaYeuTo.DAI_THOI | MaYeuTo.THIEN_LAI) {
  for (const muc of DANH_MUC_73_DUNG_SU_Q11) {
    if (!muc.maVerticalHienTai) continue;
    const rule = rules
      .layQuyTac(muc.maVerticalHienTai)
      .find(
        (r) =>
          r.dieuKien.loai === 'YEU_TO' &&
          r.dieuKien.ma === ma &&
          sourceRuleQ11DaKhoa(r.nguon, muc.tenHan),
      );
    if (rule) return { muc, rule };
  }
  throw new Error('Không có nguồn Q11 gốc cho ' + ma);
}
describe('D4: two distinct Q6 four-仲 month cycles in ONE Q11 source reader', () => {
  it('Hán names/alias and two Vietnamese-Hán refs are exact, not 11-table Q6 identities', () => {
    expect(MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE).toEqual([MaYeuTo.DAI_THOI, MaYeuTo.THIEN_LAI]);
    for (const ma of MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE) {
      const spec = layDacTaYeuToThangDaKhoaQ11(ma)!;
      expect(spec.quyen).toBe(6);
      expect(spec.tenHan).toBe(ma === MaYeuTo.DAI_THOI ? '大時' : '天吏');
      const definition = spec.danhMuc.filter((x) => x.ma === ma);
      expect(definition).toHaveLength(1);
      expect(definition[0]!.nguon.map((ref) => ref.loaiNguon).sort()).toEqual([
        LoaiNguon.BAN_VIET,
        LoaiNguon.HAN_BAN,
      ]);
      expect(
        definition[0]!.nguon.every(
          (ref) => ref.quyen === 6 && ref.tenGoc === spec.tenHan && ref.daXacMinh,
        ),
      ).toBe(true);
      expect(coPhepDocTungDieuKienNguonQ11(original(ma).rule)).toBe(true);
    }
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.PHUC_XA)).toBeNull();
    expect(layDacTaYeuToThangDaKhoaQ11(MaYeuTo.THIEN_DUC)).toBeNull();
  });

  it('12 months × 12 day-branches check independently transcribed 2 source cycles', () => {
    for (const ma of MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE) {
      for (const month of DIA_CHI_THEO_THU_TU) {
        const def = layDacTaYeuToThangDaKhoaQ11(ma)!.danhMuc.find((x) => x.ma === ma)!;
        expect(def.chiNgayTheoChiThang[month]).toEqual([ORACLE[ma][month]]);
        for (const branch of DIA_CHI_THEO_THU_TU) {
          const list = factors.tinh({
            chiThang: month,
            chiNgay: branch,
            canNgay: lich.tinhCanChiNgay('2026-11-01').can,
            dangThoVuong: false,
          });
          expect(list.some((x) => x.ma === ma)).toBe(branch === ORACLE[ma][month]);
        }
      }
    }
  });

  it('coded coverage admits 33 Q11 rules (408→441), NOT 33 complete book clauses', () => {
    const a = kiemKeRuleNguonQ11(rules);
    expect(a.soMucGoc).toBe(73);
    expect(a.soRuleDaKhoaNguonQ11TrongCode).toBe(759);
    expect(a.soRuleDaCoPhepDocDieuKien).toBeGreaterThanOrEqual(441);
    expect(a.soRuleChuaCoPhepDocDieuKien).toBeLessThanOrEqual(183);
    expect(a.soRuleKhongThuocNguonQ11).toBe(6);
    expect(
      a.theoMuc.every(
        (row) =>
          row.trangThai === 'CHUA_CO_CROSSWALK' ||
          row.trangThai === 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE',
      ),
    ).toBe(true);
  });

  it('real 2026 days yield Q11 original trace only on Q6 month-cycle positions', () => {
    const matched = new Set<MaYeuTo>();
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const day = context(date);
      const crossJie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      for (const ma of MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE) {
        const raw = b.q11.theoMuc
          .flatMap((r) => [...r.nenCoChungCu, ...r.kyCoChungCu])
          .filter((r) => r.maYeuTo === ma);
        const expected = !crossJie && day.canChi.chi === ORACLE[ma][day.month];
        expect(raw.length > 0, ma + ' ' + date).toBe(expected);
        for (const trace of raw) {
          matched.add(ma);
          expect(trace.nguonQ11.every((ref) => ref.daXacMinh && ref.quyen === 11)).toBe(true);
          expect(trace.nguonYeuTo.every((ref) => ref.daXacMinh && ref.quyen === 6)).toBe(true);
        }
      }
      expect(b.q11.theoMuc.every((r) => r.daKhoaToanBoMucQ11 === false)).toBe(true);
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(matched).toEqual(new Set(MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE));
  }, 60000);

  it('missing/duplicated/tampered Q6 fact cannot impersonate source-verified Q11 trace', () => {
    for (const ma of MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE) {
      const match = days().find((date) => context(date).list.some((x) => x.ma === ma))!;
      const day = context(match);
      const factor = day.list.find((x) => x.ma === ma)!;
      const { muc, rule } = original(ma);
      const scope = { chiThangTheoTiet: day.month, tietKhiDoiChiThangTrongNgay: [] };
      expect(() =>
        layChungCuTungRuleNguonQ11(
          muc,
          [rule],
          day.list.filter((x) => x.ma !== ma),
          day.canChi,
          scope,
        ),
      ).toThrow();
      expect(() =>
        layChungCuTungRuleNguonQ11(muc, [rule], [...day.list, factor], day.canChi, scope),
      ).toThrow('Trùng factor');
      const forged = day.list.map((f) =>
        f.ma === ma ? { ...f, nguon: f.nguon.map((ref) => ({ ...ref, daXacMinh: false })) } : f,
      );
      if (['Q11:SECTION_02', 'Q11:SECTION_03', 'Q11:SECTION_36'].includes(muc.maMucNguon)) {
        // All original clauses are now certified. A stolen singleton,
        // even with a corrupted factor, cannot impersonate a full text.
        expect(() => layChungCuTungRuleNguonQ11(muc, [rule], forged, day.canChi, scope)).toThrow(
          'Mục Q11 đã khóa không còn đúng toàn văn',
        );
      } else {
        const result = layChungCuTungRuleNguonQ11(muc, [rule], forged, day.canChi, scope);
        expect([...result.nenCoChungCu, ...result.kyCoChungCu]).toHaveLength(0);
        expect(result.soRuleChuaDuNguon).toBe(1);
      }
    }
  });

  it('month-changing Jie suppresses whole-day Q6 witness in 3 timezones', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), zone);
      const b = bundle(date, zone);
      expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(TietKhi.LAP_XUAN);
      const raw = b.q11.theoMuc
        .flatMap((row) => [...row.nenCoChungCu, ...row.kyCoChungCu])
        .filter((x) => MA_DAI_THOI_THIEN_LAI_Q6_DA_CO_ORACLE.some((ma) => ma === x.maYeuTo));
      expect(raw).toEqual([]);
    }
  });

  it('day→use/use→day reuse same witness + readiness object with one factor pass/day', () => {
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const arr = days();
    const sec = original(MaYeuTo.DAI_THOI).muc;
    const result = traChungCuHaiChieuQ11(
      arr,
      tz,
      {
        lich,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(arr.length);
    for (const r of result.theoViec!.chiTietChungCuTheoNgay) {
      const fromDay = result.theoNgay.find((x) => x.ngayDanSu === r.ngayDanSu)!;
      const witness = fromDay.chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === sec.maMucNguon);
      if (witness) expect(witness).toBe(r.mucNguon);
      expect(r.mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(arr);
    expect(result).not.toHaveProperty('ngayTot');
  });
});

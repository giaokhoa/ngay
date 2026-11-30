import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  ChungCuThoVuongQ11,
  layChungCuTungRuleNguonQ11,
  sourceRuleQ11DaKhoa,
} from './q11-native-fact-witness';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const vn = 'Asia/Ho_Chi_Minh';
const fourLaps = [TietKhi.LAP_XUAN, TietKhi.LAP_HA, TietKhi.LAP_THU, TietKhi.LAP_DONG];
const bundle = (date: string, zone = vn) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const section = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const row = (out: ReturnType<typeof bundle>, n: number) =>
  out.q11.theoMuc.find((x) => x.maMucNguon === section(n).maMucNguon)!;
const reign = (out: ReturnType<typeof bundle>, n: number) =>
  row(out, n).kyCoChungCu.filter((x) => x.loaiDieuKien === 'THO_VUONG');

describe('D4 Q1 DURING Thổ vượng versus Q11 土王用事後 AFTER: no false Ji', () => {
  it('§55 has a source-verified AFTER marker but Q1 during-window is NOT a Q11 Ji', () => {
    const date = '2026-01-20',
      out = bundle(date);
    expect(section(55).tenHan).toBe('修置産室');
    expect(out.thoVuong.dangThoVuong).toBe(true);
    expect(reign(out, 55)).toEqual([]);
    expect(row(out, 55).soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
    const rule = rules
      .layQuyTac(LoaiCongViec.SUA_BUONG_SAN_PHU)
      .find((x) => x.dieuKien.loai === 'THO_VUONG')!;
    expect(sourceRuleQ11DaKhoa(rule.nguon, section(55).tenHan)).toBe(true);
    expect(timChuHanChoRuleNguonQ11(section(55).maMucNguon, rule)?.chuNguonHan).toBe('土王用事後');
    expect(layNguyenVanHanMucQ11(section(55).maMucNguon)!.kyHan).toContain('土王用事後');
    expect(row(out, 55).daKhoaToanBoMucQ11).toBe(false);
  });

  it('Q1 four 18-day periods before Lập are still accurate in three timezones, but are not AFTER', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of fourLaps) {
        const lapDate = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const start = congNgayDanSu(lapDate, -18),
          before = congNgayDanSu(start, -1);
        const end = congNgayDanSu(lapDate, -1);
        const range = lich.tinhCacKhoangThoVuong(2026, zone).find((x) => x.tietKetThuc === term)!;
        expect(range.tuNgay).toBe(start);
        expect(range.denTruocNgay).toBe(lapDate);
        expect(soSanhNgayDanSu(range.denTruocNgay, range.tuNgay)).toBe(18);
        expect(bundle(start, zone).thoVuong.dangThoVuong).toBe(true);
        expect(bundle(end, zone).thoVuong.dangThoVuong).toBe(true);
        expect(bundle(lapDate, zone).thoVuong.dangThoVuong).toBe(false);
        expect(bundle(before, zone).thoVuong.dangThoVuong).toBe(false);
        for (const date of [before, start, end, lapDate]) {
          expect(reign(bundle(date, zone), 55)).toEqual([]);
        }
      }
    }
  });

  it('outside the Q1 ranges also does not mean Q11 Ji is false or a good day', () => {
    const out = bundle('2026-02-08');
    expect(out.thoVuong.dangThoVuong).toBe(false);
    expect(reign(out, 55)).toEqual([]);
    expect(row(out, 55).soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
    expect(out).not.toHaveProperty('ngayTot');
    expect(out).not.toHaveProperty('xepLoai');
  });

  it('§55/§71/§68 with actual source 土王用事後 are ALL withheld in the Q11 shared index', () => {
    const out = bundle('2026-01-20');
    expect(out.thoVuong.dangThoVuong).toBe(true);
    for (const n of [55, 71, 68]) {
      expect(layNguyenVanHanMucQ11(section(n).maMucNguon)!.kyHan).toContain('土王用事後');
      expect(reign(out, n)).toEqual([]);
      expect(row(out, n).soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
    }
    const rule = rules
      .layQuyTac(LoaiCongViec.SUA_BUONG_SAN_PHU)
      .find((x) => x.dieuKien.loai === 'THO_VUONG')!;
    const fake = { ...rule, nguon: [...rule.nguon, { ...rule.nguon[0]!, quyen: 10 }] };
    // §55 now has a COMPLETE 22-rule bilingual source contract.
    // The old one-rule subset is never a valid full-original heading;
    // the same invalid cross-volume reference fails both admission gates.
    expect(sourceRuleQ11DaKhoa(fake.nguon, section(55).tenHan)).toBe(false);
    expect(() =>
      layChungCuTungRuleNguonQ11(
        section(55),
        [fake],
        [],
        lich.tinhCanChiNgay('2026-01-20'),
        undefined,
        undefined,
        out.thoVuong,
      ),
    ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
    expect(out.q11.theoMuc.every((x) => !x.daKhoaToanBoMucQ11)).toBe(true);
  });

  it('missing calendar witness cannot invent Ji (but Q11 wording stays unresolved)', () => {
    const date = '2026-01-20';
    const proof = layChungCuTungRuleNguonQ11(
      section(55),
      rules.layQuyTac(LoaiCongViec.SUA_BUONG_SAN_PHU),
      [],
      lich.tinhCanChiNgay(date),
    );
    expect(proof.kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
    expect(proof.soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
  });

  it('a corrupted Q1 witness still fails validation; a valid Q1 witness NEVER becomes Q11 AFTER proof', () => {
    const date = '2026-01-20';
    const valid: ChungCuThoVuongQ11 = bundle(date).thoVuong;
    const original = rules.layQuyTac(LoaiCongViec.SUA_BUONG_SAN_PHU);
    const call = (e: ChungCuThoVuongQ11) =>
      layChungCuTungRuleNguonQ11(
        section(55),
        original,
        [],
        lich.tinhCanChiNgay(date),
        undefined,
        undefined,
        e,
      );
    const wrongs: ChungCuThoVuongQ11[] = [
      { ...valid, dangThoVuong: false },
      { ...valid, khoangThoVuong: valid.khoangThoVuong.slice(0, 3) },
      { ...valid, muiGio: '' },
      {
        ...valid,
        khoangThoVuong: valid.khoangThoVuong.map((x, i) =>
          i === 0 ? { ...x, tuNgay: congNgayDanSu(x.tuNgay, 1) } : x,
        ),
      },
      { ...valid, khoangThoVuong: [...valid.khoangThoVuong].reverse() },
    ];
    for (const wrong of wrongs) expect(() => call(wrong)).toThrow(/Thổ Vượng Q11/);
    expect(call(valid).kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
    expect(call(valid).soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
  });

  it('reverse activity→dates does NOT confuse the Q1 period with Q11 source Ji dates', () => {
    const dates = [
      '2026-01-16',
      '2026-01-20',
      '2026-02-04',
      '2026-04-20',
      '2026-05-06',
      '2026-07-24',
      '2026-08-08',
      '2026-10-23',
      '2026-11-08',
    ];
    const calendarDates = dates.filter((d) => lich.dangThoVuong(d, vn));
    expect(calendarDates.length).toBeGreaterThan(0);
    expect(calendarDates.length).toBeLessThan(dates.length);
    const sourceJiDates = dates.filter((d) => reign(bundle(d), 55).length > 0);
    expect(sourceJiDates).toEqual([]);
    expect(dates.every((d) => row(bundle(d), 55).daKhoaToanBoMucQ11 === false)).toBe(true);
  });

  it('Q10/Q11 still uses one common calendar factor pass with NO chosen-day output', () => {
    const out = bundle('2026-01-20');
    expect(out.soLanTinhYeuToNgay).toBe(1);
    expect(out.q10.ngay.ngayDanSu).toBe(out.thoVuong.ngayDanSu);
    expect(out.q11.theoMuc).toHaveLength(73);
    expect(out.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
    expect(out).not.toHaveProperty('chuKy');
    expect(out).not.toHaveProperty('ngaySinh');
  });
});

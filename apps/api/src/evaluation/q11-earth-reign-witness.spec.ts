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
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { ChungCuThoVuongQ11, layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const vn = 'Asia/Ho_Chi_Minh';
const fourLaps = [TietKhi.LAP_XUAN, TietKhi.LAP_HA, TietKhi.LAP_THU, TietKhi.LAP_DONG];
const bundle = (day: string, tz = vn) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, tz, lich, factors, rules);
const section = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const row = (out: ReturnType<typeof bundle>, n: number) =>
  out.q11.theoMuc.find((x) => x.maMucNguon === section(n).maMucNguon)!;
const reign = (out: ReturnType<typeof bundle>, n: number) =>
  row(out, n).kyCoChungCu.filter((x) => x.loaiDieuKien === 'THO_VUONG');

describe('D4 Q11 土王用事後: 18 ngày dân sự trước Tứ Lập, nguồn Q1 + rule Q11', () => {
  it('§55 修置産室 Kị Thổ Vượng sau marker; nguồn Hán/Việt Q11 và Q1 độc lập', () => {
    expect(section(55).tenHan).toBe('修置産室');
    const out = bundle('2026-01-20');
    expect(out.thoVuong.dangThoVuong).toBe(true);
    expect(reign(out, 55)).toHaveLength(1);
    expect(reign(out, 55)[0]).toMatchObject({
      loaiDieuKien: 'THO_VUONG',
      dangThoVuong: true,
      nguonLich: ['LICH:THO_VUONG_18_NGAY_TRUOC_TU_LAP'],
    });
    expect(reign(out, 55)[0]?.nguonYeuTo).toEqual([]);
    expect(
      reign(out, 55)[0]?.nguonQ11.every(
        (ref) => ref.daXacMinh && ref.quyen === 11 && ref.tenGoc === '修置産室',
      ),
    ).toBe(true);
    expect(row(out, 55).daKhoaToanBoMucQ11).toBe(false);
  });

  it('bốn Lập mỗi kỳ đúng 18 ngày dân sự theo múi giờ, ngày Lập không còn Thổ Vượng', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of fourLaps) {
        const lapDate = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const start = congNgayDanSu(lapDate, -18);
        const beforeStart = congNgayDanSu(start, -1);
        const end = congNgayDanSu(lapDate, -1);
        const ranges = lich.tinhCacKhoangThoVuong(2026, tz);
        const range = ranges.find((x) => x.tietKetThuc === term)!;
        expect(range.tuNgay).toBe(start);
        expect(range.denTruocNgay).toBe(lapDate);
        expect(soSanhNgayDanSu(range.denTruocNgay, range.tuNgay)).toBe(18);
        expect(bundle(start, tz).thoVuong.dangThoVuong).toBe(true);
        expect(bundle(end, tz).thoVuong.dangThoVuong).toBe(true);
        expect(bundle(lapDate, tz).thoVuong.dangThoVuong).toBe(false);
        expect(bundle(beforeStart, tz).thoVuong.dangThoVuong).toBe(false);
      }
    }
  });

  it('ngày ngoài bốn kỳ: không có witness Kị Thổ Vượng, không suy Kị/ngày tốt', () => {
    const out = bundle('2026-02-08');
    expect(out.thoVuong.dangThoVuong).toBe(false);
    expect(reign(out, 55)).toEqual([]);
    expect(row(out, 55).daKhoaToanBoMucQ11).toBe(false);
    expect(out).not.toHaveProperty('ngayTot');
    expect(out).not.toHaveProperty('xepLoai');
  });

  it('§55, §71 và §68 có Kị Thổ Vượng nguyên bản Q11 riêng, không gộp mục hoặc pha Q10', () => {
    const out = bundle('2026-01-20');
    expect(out.thoVuong.dangThoVuong).toBe(true);
    for (const n of [55, 71, 68]) {
      expect(reign(out, n)).toHaveLength(1);
      expect(
        reign(out, n)[0]?.nguonQ11.every(
          (ref) => ref.quyen === 11 && ref.tenGoc === section(n).tenHan && ref.daXacMinh,
        ),
      ).toBe(true);
    }
    const rule = rules
      .layQuyTac(LoaiCongViec.SUA_BUONG_SAN_PHU)
      .find((r) => r.dieuKien.loai === 'THO_VUONG')!;
    const fake = { ...rule, nguon: [...rule.nguon, { ...rule.nguon[0]!, quyen: 10 }] };
    const contaminated = layChungCuTungRuleNguonQ11(
      section(55),
      [fake],
      [],
      lich.tinhCanChiNgay('2026-01-20'),
      undefined,
      undefined,
      out.thoVuong,
    );
    expect(contaminated.kyCoChungCu).toEqual([]);
    expect(contaminated.soRuleChuaDuNguon).toBe(1);
    expect(out.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
  });

  it('không có lịch Tứ Lập nguồn: không tự suy THO_VUONG từ tháng hoặc sao khác', () => {
    const day = '2026-01-20';
    const proof = layChungCuTungRuleNguonQ11(
      section(55),
      rules.layQuyTac(LoaiCongViec.SUA_BUONG_SAN_PHU),
      [],
      lich.tinhCanChiNgay(day),
    );
    expect(proof.kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
    expect(proof.soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
  });

  it('khoảng Thổ Vượng tự khai sai ngày/thiếu kỳ/sai độ dài là chứng cứ không hợp lệ', () => {
    const day = '2026-01-20';
    const valid: ChungCuThoVuongQ11 = bundle(day).thoVuong;
    const original = rules.layQuyTac(LoaiCongViec.SUA_BUONG_SAN_PHU);
    const call = (e: ChungCuThoVuongQ11) =>
      layChungCuTungRuleNguonQ11(
        section(55),
        original,
        [],
        lich.tinhCanChiNgay(day),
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
        khoangThoVuong: valid.khoangThoVuong.map((r, i) =>
          i === 0 ? { ...r, tuNgay: congNgayDanSu(r.tuNgay, 1) } : r,
        ),
      },
      { ...valid, khoangThoVuong: [...valid.khoangThoVuong].reverse() },
    ];
    for (const wrong of wrongs) {
      expect(() => call(wrong)).toThrow(/Thổ Vượng Q11/);
    }
    expect(call(valid).kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(true);
  });

  it('việc→ngày lọc đúng bốn kỳ 18 ngày từ cùng một index, không có evaluator thứ hai', () => {
    const candidateDates = [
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
    const witnessed = candidateDates.filter((date) => reign(bundle(date), 55).length > 0);
    const baseline = candidateDates.filter((date) => lich.dangThoVuong(date, vn));
    expect(witnessed).toEqual(baseline);
    expect(witnessed.length).toBeGreaterThan(0);
    expect(witnessed.length).toBeLessThan(candidateDates.length);
  });

  it('không sửa raw factor, vẫn đúng một lần tính thần sát Q10/Q11 cho mỗi ngày', () => {
    const out = bundle('2026-01-20');
    expect(out.soLanTinhYeuToNgay).toBe(1);
    expect(out.q10.ngay.ngayDanSu).toBe(out.thoVuong.ngayDanSu);
    expect(out.q11.theoMuc).toHaveLength(73);
    expect(out.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
    expect(out).not.toHaveProperty('chuKy');
    expect(out).not.toHaveProperty('ngaySinh');
  });
});

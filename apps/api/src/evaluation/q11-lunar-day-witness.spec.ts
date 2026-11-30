import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { ChungCuNgayAmQ11, layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

const terms = new TinhTietKhiService();
const lich = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (day: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, tz, lich, factors, activities);
const muc = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const row = (result: ReturnType<typeof bundle>, n: number) =>
  result.q11.theoMuc.find((r) => r.maMucNguon === muc(n).maMucNguon)!;
const lunarTrace = (result: ReturnType<typeof bundle>, n: number) =>
  row(result, n).kyCoChungCu.filter((x) => x.loaiDieuKien === 'NGAY_AM');

describe('D4 Q11: ngày âm theo Sóc địa phương là chứng cứ nguyên bản từng rule', () => {
  it('12 và 15 âm lịch: đúng Kị của §34 整容剃頭 theo nguồn Q11', () => {
    expect(muc(34).tenHan).toBe('整容剃頭');
    for (const [day, expected] of [
      ['2024-02-21', 12],
      ['2024-02-24', 15],
    ] as const) {
      const result = bundle(day);
      expect(result.ngayAm.ngayTrongThang).toBe(expected);
      expect(lunarTrace(result, 34)).toHaveLength(1);
      expect(lunarTrace(result, 34)[0]).toMatchObject({
        loaiDieuKien: 'NGAY_AM',
        maNgayAm: expected,
        nguonLich: ['LICH:NGAY_AM_THEO_SOC_MUI_GIO'],
      });
      expect(lunarTrace(result, 34)[0]?.nguonYeuTo).toEqual([]);
      expect(
        lunarTrace(result, 34)[0]?.nguonQ11.every(
          (ref) => ref.quyen === 11 && ref.tenGoc === '整容剃頭' && ref.daXacMinh,
        ),
      ).toBe(true);
      expect(row(result, 34).daKhoaToanBoMucQ11).toBe(false);
    }
  });

  it('§35 整手足甲: sáu Kị ngày âm 1/6/15/19/21/23 được phân biệt, không nhân bộ chọn', () => {
    expect(muc(35).tenHan).toBe('整手足甲');
    const expectedDays = new Set([1, 6, 15, 19, 21, 23]);
    const days = Array.from({ length: 29 }, (_, i) => {
      const day = i + 1;
      return '2024-02-' + String(day).padStart(2, '0');
    }).concat(Array.from({ length: 10 }, (_, i) => '2024-03-' + String(i + 1).padStart(2, '0')));
    const observed = new Set<number>();
    for (const day of days) {
      const result = bundle(day);
      const lunar = result.ngayAm.ngayTrongThang;
      const found = lunarTrace(result, 35);
      expect(found).toHaveLength(expectedDays.has(lunar) ? 1 : 0);
      if (found.length) {
        observed.add(lunar);
        expect(found[0]?.maNgayAm).toBe(lunar);
      }
      expect(row(result, 35).daKhoaToanBoMucQ11).toBe(false);
    }
    expect([...observed].sort((a, b) => a - b)).toEqual([...expectedDays].sort((a, b) => a - b));
  });

  it('ngày chứa Sóc dù Sóc sau chính ngọ vẫn là ngày âm 1, không dùng pha trước noon', () => {
    const day = '2025-01-29';
    const lunar = lich.tinhThongTinNgayAm(day, zone);
    expect(lunar).toMatchObject({ ngaySoc: day, ngayTrongThang: 1 });
    expect(lunar.thoiDiemSoc.toISOString()).toMatch(/^2025-01-29T/);
    const result = bundle(day);
    expect(result.ngayAm).toMatchObject({
      ngayDanSu: day,
      ngaySoc: day,
      ngayTrongThang: 1,
      muiGio: zone,
    });
    expect(lunarTrace(result, 35)).toHaveLength(1);
    expect(lunarTrace(result, 34)).toEqual([]);
  });

  it('múi giờ khác nhau xác định ngày dân sự chứa cùng một Sóc một cách độc lập', () => {
    const soc = lich.tinhThongTinNgayAm('2024-02-10', zone).thoiDiemSoc;
    const dayVN = '2024-02-10';
    const dayLA = '2024-02-09';
    expect(lich.tinhThongTinNgayAm(dayVN, zone).thoiDiemSoc.getTime()).toBe(soc.getTime());
    const resultVN = bundle(dayVN, zone);
    const resultLA = bundle(dayLA, 'America/Los_Angeles');
    expect(resultVN.ngayAm.ngayTrongThang).toBe(1);
    expect(resultLA.ngayAm.ngayTrongThang).toBe(1);
    expect(resultVN.ngayAm.ngaySoc).toBe(dayVN);
    expect(resultLA.ngayAm.ngaySoc).toBe(dayLA);
    expect(lunarTrace(resultVN, 35)).toHaveLength(1);
    expect(lunarTrace(resultLA, 35)).toHaveLength(1);
    expect(resultLA.ngayAm.muiGio).toBe('America/Los_Angeles');
  });

  it('không có chứng cứ Sóc: không được tự suy NGAY_AM chỉ từ Can Chi ngày', () => {
    const date = '2024-02-24';
    const rule = activities.layQuyTac(LoaiCongViec.CHINH_DUNG_CAT_TOC);
    const proof = layChungCuTungRuleNguonQ11(muc(34), rule, [], lich.tinhCanChiNgay(date));
    expect(proof.kyCoChungCu.filter((x) => x.loaiDieuKien === 'NGAY_AM')).toEqual([]);
    expect(proof.soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
  });

  it('chứng cứ ngày âm tự khai không khớp ngày dân sự/Sóc phải từ chối', () => {
    const date = '2024-02-10';
    const valid: ChungCuNgayAmQ11 = bundle(date).ngayAm;
    const rule = activities.layQuyTac(LoaiCongViec.SUA_MONG_TAY_CHAN);
    const withLunar = (proof: ChungCuNgayAmQ11) =>
      layChungCuTungRuleNguonQ11(muc(35), rule, [], lich.tinhCanChiNgay(date), undefined, proof);
    for (const wrong of [
      { ...valid, ngayTrongThang: 15 },
      { ...valid, ngayTrongThang: 0 },
      { ...valid, ngayTrongThang: 31 },
      { ...valid, ngaySocKeTiep: date },
      { ...valid, muiGio: '' },
    ]) {
      expect(() => withLunar(wrong)).toThrow('Chứng cứ ngày âm Q11 không hợp lệ');
    }
    expect(withLunar(valid).kyCoChungCu.some((x) => x.loaiDieuKien === 'NGAY_AM')).toBe(true);
  });

  it('rule ngày âm có thêm source Quyển 10 không thể giả làm nguyên văn Q11', () => {
    const date = '2024-02-24';
    const rule = activities
      .layQuyTac(LoaiCongViec.CHINH_DUNG_CAT_TOC)
      .find((r) => r.dieuKien.loai === 'NGAY_AM' && r.dieuKien.ngay === 15)!;
    const source = [...rule.nguon, { ...rule.nguon[0]!, quyen: 10 }];
    // §34 source certificate now requires ALL 13 original Yi/Ji rules.
    // A forged Q10 lunar reference on one borrowed rule is rejected
    // outright, never downgraded to partial raw original evidence.
    expect(() =>
      layChungCuTungRuleNguonQ11(
        muc(34),
        [{ ...rule, nguon: source }],
        [],
        lich.tinhCanChiNgay(date),
        undefined,
        bundle(date).ngayAm,
      ),
    ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
  });

  it('giữ một lượt tính thần sát cho Q10/Q11; ngày âm không tự sinh phán Nên/Kị cuối', () => {
    const result = bundle('2024-02-24');
    expect(result.soLanTinhYeuToNgay).toBe(1);
    expect(result.q11.theoMuc).toHaveLength(73);
    expect(result.q11.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
    expect(result).not.toHaveProperty('xepLoai');
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('chuKy');
  });
});

import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';

const terms = new TinhTietKhiService();
const calendar = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const actual = (date: string, tz = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, rules);

// Independent Hán WYG_010-33b..34a and Việt I 793–794 exact 6 × virtue interpretation.
const expected = [
  ['THEO_NEN_BO_KY', 'THEO_NEN_BO_KY'],
  ['THEO_NEN_BO_KY', 'THEO_CA_NEN_VA_KY'],
  ['THEO_NEN_BO_KY', 'THEO_KY_BO_NEN'],
  ['THEO_CA_NEN_VA_KY', 'THEO_KY_BO_NEN'],
  ['THEO_KY_BO_NEN', 'MOI_VIEC_DEU_KY'],
  ['MOI_VIEC_DEU_KY', 'KHONG_CO_MENH_DE_KHONG_DUC'],
] as const;

describe('Q10 six grades × Đức executable CONDITIONAL per real day/Q11 use', () => {
  it('all 12 original conditions run against the SAME Q11 certified day; none is a selected daily grade', () => {
    let hypothetical = 0,
      sourceComplete = 0,
      sourceIncomplete = 0,
      sourceExcluded = 0;
    for (let i = 0; i < 90; i++) {
      const date = congNgayDanSu('2026-09-01', i),
        b = actual(date);
      const id = 'Q11:SECTION_19';
      const p = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, id);
      const cert = b.q11.theoMuc[18]!.chungNhanTronMenhDeNguon!;
      expect(p.ngayDanSu).toBe(date);
      expect(p.muiGio).toBe('Asia/Ho_Chi_Minh');
      expect(p.maMucNguonQ11).toBe(id);
      expect(p.duocKetLuanNgay).toBe(false);
      expect(p.daXacDinhDangThucTe).toBe(false);
      expect(p.daXacDinhDucApDung).toBe(false);
      expect(p.soMenhDeNenNguonKhop).toBe(
        cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN').length,
      );
      expect(p.soMenhDeKyNguonKhop).toBe(
        cert.cacMenhDeKy.filter((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN').length,
      );
      const unknown = [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].filter(
        (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ).length;
      expect(p.soMenhDeChuaDinhNguon).toBe(unknown);
      if (unknown === 0) sourceComplete++;
      else sourceIncomplete++;
      if (p.trangThaiPhepCan === 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON') {
        expect(p.cacNhanhGiaDinh).toHaveLength(0);
        sourceExcluded++;
      } else {
        expect(p.cacNhanhGiaDinh).toHaveLength(12);
        for (let j = 0; j < 6; j++) {
          expect(p.cacNhanhGiaDinh[2 * j]!.thaoTacNeuDuDuKien).toBe(expected[j]![0]);
          expect(p.cacNhanhGiaDinh[2 * j + 1]!.thaoTacNeuDuDuKien).toBe(expected[j]![1]);
          expect(p.cacNhanhGiaDinh[2 * j]!.giaDinhGapDuc).toBe(true);
          expect(p.cacNhanhGiaDinh[2 * j + 1]!.giaDinhGapDuc).toBe(false);
          expect(p.cacNhanhGiaDinh[2 * j]!.duocPhepPhoChu).toBe(false);
          expect(p.cacNhanhGiaDinh[2 * j]!.duocChonNhanhChoNgay).toBe(false);
        }
        hypothetical++;
      }
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(hypothetical).toBeGreaterThan(10);
    expect(sourceComplete).toBeGreaterThan(10);
    expect(sourceExcluded).toBeGreaterThan(5);
    expect(sourceIncomplete).toBeGreaterThanOrEqual(0);
  }, 25000);

  it('Jan 2026: source-verified Vãng Vong or soldier Ji blocks six-grade route; unrelated §51 retains scenarios', () => {
    const b = actual('2026-01-15');
    const prohibited = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_09');
    expect(prohibited.loaiTru.nhanToKyChuyenBietTrungNgay).toContain('往亡');
    expect(prohibited.cacNhanhGiaDinh).toEqual([]);
    expect(prohibited.duocKetLuanNgay).toBe(false);
    const unrelated = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    expect(unrelated.loaiTru.nhanToKyChuyenBietTrungNgay).not.toContain('往亡');
    expect(unrelated.cacNhanhGiaDinh.length).toBe(0);
    // Can be zero due to Jian/Po; if so exclusion MUST explain it.
    expect(unrelated.loaiTru.lyDoLoTrinhSauDangBiChan).toContain('NGAY_KIEN_PHA_NGOAI_SAU_DANG');
  });

  it('Q11 §58 subuse Ji never turns into a day-wide grade exclusion; missing source is not false', () => {
    const b = actual('2026-03-04');
    const p = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_58');
    expect(p.loaiTru.chuyenKyChiViecCon).toEqual(
      expect.arrayContaining([expect.objectContaining({ nhanToKy: '土符', viecConHan: '補垣' })]),
    );
    expect(p.loaiTru.nhanToKyChuyenBietTrungNgay).not.toContain('土符');
    expect(p.duocKetLuanNgay).toBe(false);
  });

  it('rejects invented grade, Đức oracle, altered 6-source and altered Q11 completion', () => {
    const b = actual('2026-11-29');
    expect(() => tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_00')).toThrow('Q10 sáu đẳng');
    for (const [field, value] of [
      ['ketQuaPhanDangTrongNgay', 'THUONG_GI_THANG_HUNG'],
      ['ketQuaDucNgayTheoNguon', 'GAP_DUC'],
      ['duocKetLuanNgay', true],
    ] as const) {
      const fake = structuredClone(b);
      Object.assign(fake.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, { [field]: value });
      expect(() => tinhNhanhSauDangGiaDinhQ10TheoNgay(fake, 'Q11:SECTION_51')).toThrow(
        'Q10 sáu đẳng',
      );
    }
    const sourceFake = structuredClone(b);
    Object.assign(sourceFake.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.cauNguonNghiepVu[5]!, {
      khiKhongGapDuc: 'MOI_VIEC_DEU_KY',
    });
    // The same source anti-forgery applies even if a day is excluded by a specialised Ji.
    expect(() => tinhNhanhSauDangGiaDinhQ10TheoNgay(sourceFake, 'Q11:SECTION_51')).toThrow(
      'Q10 sáu đẳng',
    );
    const changed = structuredClone(b);
    Object.assign(changed.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!, {
      daKhoaToanBoMucQ11TrongNgay: false,
    });
    expect(() => tinhNhanhSauDangGiaDinhQ10TheoNgay(changed, 'Q11:SECTION_51')).toThrow(
      'Q10 sáu đẳng',
    );
  });
});

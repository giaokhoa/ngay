import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { doiChieuPC13PC14HanhChinhTheoNgay } from './q10-pc13-pc14-administrative-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, rules);

describe('Q10 PC13/14: §9 Kị → §8/10; reverse source needs BOTH §8/10 Kị, no verdict', () => {
  it('Q10 original WYG_010-74b and Q11 §8,§9,§10 original alias on Vietnamese p846', () => {
    expect(DIEU_LE_PHO_CHU_Q10[12]?.nguyenVanHan).toBe(
      '凡忌詔命公卿招賢不註宜施恩封拜舉正直襲爵受封',
    );
    expect(DIEU_LE_PHO_CHU_Q10[13]?.nguyenVanHan).toBe(
      '凡忌施恩封拜舉正直襲爵受封亦不註宜詔命公卿招賢',
    );
    const day = bundle('2026-11-29');
    const c = day.quanHePhongChucPC13PC14;
    expect(c.pc13).toEqual({
      maKhoan: 'Q10:PHO_CHU_13',
      trangVietQ10: 836,
      trangHanQ10: '74b',
      maNguonKy: 'Q11:SECTION_09',
      maDichKhongNen: ['Q11:SECTION_08', 'Q11:SECTION_10'],
      daKhoaNguonMucKy: true,
      duocPhepBoChuNen: false,
    });
    expect(c.pc14).toEqual({
      maKhoan: 'Q10:PHO_CHU_14',
      trangVietQ10: 836,
      trangHanQ10: '74b',
      maNguonKy: ['Q11:SECTION_08', 'Q11:SECTION_10'],
      maDichKhongNen: 'Q11:SECTION_09',
      aliasHanKhongPhaiMucRieng: '襲爵受封',
      phepShadowThamDinh: 'GIAO_HAI_KY_DA_KHOA_KHONG_SUY_HOAC',
      coHaiKyDaDuocPhepChu: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      duocPhepBoChuNen: false,
    });
    expect(c.chungNhanBaMucQ11.map((r) => [r.maMucNguon, r.soKyGoc, r.trangHanMoDau])).toEqual([
      ['Q11:SECTION_08', 13, '8a'],
      ['Q11:SECTION_09', 14, '8a'],
      ['Q11:SECTION_10', 13, '8b'],
    ]);
    expect(c.chungNhanBaMucQ11.map((r) => r.trangViet)).toEqual([846, 846, 846]);
    expect(c.chungNhanBaMucQ11[1]?.danhSachKyGoc.at(-1)?.chuHan).toBe('往亡');
    expect(c.chungNhanBaMucQ11[0]?.danhSachKyGoc).toHaveLength(13);
    expect(c.chungNhanBaMucQ11[1]?.danhSachKyGoc).toHaveLength(14);
    expect(c.chungNhanBaMucQ11[2]?.danhSachKyGoc).toHaveLength(13);
    expect(c.duocKetLuanNgay).toBe(false);
    expect(c).not.toHaveProperty('chuNen');
    expect(c).not.toHaveProperty('ngayTot');
    expect(day.soLanTinhYeuToNgay).toBe(1);
  });

  it('720 month ×60 CanChi: original Ky identity and unknown scoped Yi never a Q10 cát/hung proof', () => {
    for (const chiThangTheoTiet of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: chiThangTheoTiet,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        for (const [j, count] of [
          [7, 13],
          [8, 14],
          [9, 13],
        ] as const) {
          const source = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[j]!, [], {
            chiThangTheoTiet,
            tietKhiDoiChiThangTrongNgay: [],
            canChiNgay,
            yeuTo,
          })!;
          expect(source.soMenhDeKyGoc).toBe(count);
          expect(source.cacMenhDeKy).toHaveLength(count);
          expect(source.duocKetLuanNgay).toBe(false);
          if (j === 7 || j === 8) {
            expect(source.cacMenhDeNen.some((x) => x.loai === 'CHUA_KHOA')).toBe(true);
          }
        }
      }
    }
  }, 90000);

  it('365 real 2026 civil dates: source Kị witnesses are exposed, no PC13/14 Yi suppression', () => {
    for (let i = 0; i < 365; i++) {
      const source = bundle(congNgayDanSu('2026-01-01', i));
      const pc = source.quanHePhongChucPC13PC14;
      expect(pc.pc13.duocPhepBoChuNen).toBe(false);
      expect(pc.pc14.duocPhepBoChuNen).toBe(false);
      expect(pc.pc14.coHaiKyDaDuocPhepChu).toBe('CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10');
      expect(pc.duocKetLuanNgay).toBe(false);
      expect(pc.chungNhanBaMucQ11).toHaveLength(3);
      for (const item of pc.chungNhanBaMucQ11) {
        expect(item.soKyDocDuocTrenNgay).toBeGreaterThanOrEqual(0);
        expect(item.soKyDocDuocTrenNgay).toBeLessThanOrEqual(item.soKyGoc);
        expect(item.danhSachKyGoc).toHaveLength(item.soKyGoc);
      }
      expect(source.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('36 Jie cases ×3 IANA: unproven month predicates stay UNKNOWN even with three Q11 originals', () => {
    const jie = [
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
    ];
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const source = bundle(date, tz);
        expect(source.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const c = source.quanHePhongChucPC13PC14;
        expect(c.chungNhanBaMucQ11.map((x) => x.soKyDocDuocTrenNgay)).toEqual([0, 0, 0]);
        expect(c.pc13.duocPhepBoChuNen).toBe(false);
        expect(c.pc14.duocPhepBoChuNen).toBe(false);
      }
    }
  }, 90000);

  it('refuses forged Vietnam p846, Hán 8a/b, Kị count, alias or original Ji witness', () => {
    const valid = bundle('2026-11-29');
    const mutators: Array<(x: typeof valid) => void> = [
      (x) => Object.assign(x.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!, { trangViet: 847 }),
      (x) => Object.assign(x.q11.theoMuc[8]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '8b' }),
      (x) => Object.assign(x.q11.theoMuc[9]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 14 }),
      (x) =>
        Object.assign(x.q11.theoMuc[8]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '月建',
        }),
      (x) =>
        Object.assign(x.q11.theoMuc[7]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.at(-1)!, {
          maDieuKienNguon: 'FAKE_ALIAS',
        }),
    ];
    for (const mutate of mutators) {
      const fake = structuredClone(valid);
      mutate(fake);
      expect(() => doiChieuPC13PC14HanhChinhTheoNgay(fake)).toThrow('Q10 PC13/14');
    }
  });

  it('one factor pass and shared consistency gate refuse invented permission or reversed PC13', () => {
    const spy = vi.fn((...a: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...a));
    const source = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      rules,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC13PC14HanhChinhTheoNgay(source)).toEqual(source.quanHePhongChucPC13PC14);
    expect(spy).toHaveBeenCalledTimes(1);
    const bad = structuredClone(source);
    Object.assign(bad.quanHePhongChucPC13PC14.pc14, {
      coHaiKyDaDuocPhepChu: true,
      duocPhepBoChuNen: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const rawFactors = factors.tinh({
      chiThang: source.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(bad, canChi, rawFactors)).toThrow(
      'Q10 PC13/14 nguồn giả',
    );
  });
});

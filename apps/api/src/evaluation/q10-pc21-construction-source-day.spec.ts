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
import { DIEU_LE_PHO_CHU_Q10, LIEN_THONG_DUNG_SU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { doiChieuPC21XayDungNguonTheoNgay } from './q10-pc21-construction-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (d: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, tz, calendar, factors, activities);
const originals = [
  [41, '修宮室', 854, '17b', 6, 18],
  [42, '繕城郭', 855, '17b', 12, 17],
  [43, '築隄防', 855, '18a', 2, 15],
  [44, '興造動土', 855, '18a', 11, 18],
  [45, '豎柱上梁', 855, '18b', 11, 14],
  [46, '修倉庫', 856, '19a', 9, 24],
  [47, '鼓鑄', 856, '19b', 0, 10],
  [48, '苫蓋', 856, '19b', 0, 2],
  [55, '修置産室', 858, '21b', 1, 21],
  [56, '開渠穿井', 858, '21b', 1, 14],
  [57, '安碓磑', 859, '22a', 2, 11],
  [58, '補垣塞穴', 859, '22a', 2, 12],
  [60, '修飾垣墻', 859, '22b', 1, 11],
  [61, '平治道塗', 859, '23a', 1, 5],
  [62, '破屋壊垣', 860, '23a', 1, 10],
] as const;

describe('Q10 PC21: 2 source headings and 14 Hán words => 13 Q11 targets, no Ji suppression', () => {
  it('pins full Q10 WYG_010-75b..76a / Viet p836 and 15 original Q11 text headings', () => {
    expect(DIEU_LE_PHO_CHU_Q10[20]).toMatchObject({
      so: 21,
      trangViet: 836,
      trangHan: ['75b', '76a'],
      nguyenVanHan:
        '凡吉凶相抵不註忌修造動土豎柱上梁亦不註忌修宫室繕城郭築隄防修倉庫鼓鑄苫葢修置産室開渠穿井安碓磑補垣塞穴修飾垣牆平治道塗破屋壊垣如遇徳猶忌之日則仍註忌',
    });
    const orig = LIEN_THONG_DUNG_SU_Q10.filter((r) => r.maDieuLe === 'Q10:PHO_CHU_21');
    expect(orig).toHaveLength(1);
    expect(orig[0]?.dichDungSuHan).toHaveLength(14);
    expect(orig[0]?.choPhepRuntime).toBe(false);
    const b = day('2026-11-29');
    const p = b.nhomXayDungPC21;
    expect(p).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_21',
      haiNguonNhom: ['Q11:SECTION_44', 'Q11:SECTION_45'],
      cauNguonNhomHan: '修造動土豎柱上梁',
      ketQuaNhomNguon: 'CHUA_KHOA_CONJUNCTION_DISJUNCTION_HAN',
      trangHanQ10: ['75b', '76a'],
      trangVietQ10: 836,
      soMucDichQ11KhacNhau: 13,
      tienDeCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
      duocPhepBoChuKy: false,
      duocKetLuanNgay: false,
    });
    expect(p.danhSach14TenViecHan).toEqual(orig[0]?.dichDungSuHan);
    expect(p.anhXa14TenSang13MucQ11.filter((r) => r.maMucNguonQ11 === 'Q11:SECTION_56')).toEqual([
      { chuHanQ10: '開渠', maMucNguonQ11: 'Q11:SECTION_56', soViecConTrongMucQ11: 2 },
      { chuHanQ10: '穿井', maMucNguonQ11: 'Q11:SECTION_56', soViecConTrongMucQ11: 2 },
    ]);
    expect(p.anhXa14TenSang13MucQ11).toHaveLength(14);
    expect(new Set(p.anhXa14TenSang13MucQ11.map((r) => r.maMucNguonQ11)).size).toBe(13);
    expect(
      p.nguon15MucQ11.map((r) => [
        Number(r.maMucNguon.slice(-2)),
        r.tenHan,
        r.trangViet,
        r.trangHanMoDau,
        r.soNghiGoc,
        r.soKyGoc,
      ]),
    ).toEqual(originals);
    expect(p).not.toHaveProperty('ngayTot');
    expect(b.soLanTinhYeuToNgay).toBe(1);
  });

  it('720 month×60 CanChi: §44 & §45 distinct, §56 two subactivities, after-Thổ-vượng unknown', () => {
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
        for (const [n, , , , yi, ji] of originals.filter((r) => [44, 45, 56, 58].includes(r[0]))) {
          const source = DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
          const rules = source.coVerticalHienTai
            ? activities.layQuyTac(source.maVerticalHienTai!)
            : [];
          const c = chungNhanTronMenhDeNguonQ11(source, rules, {
            chiThangTheoTiet,
            tietKhiDoiChiThangTrongNgay: [],
            canChiNgay,
            yeuTo,
          })!;
          expect(c.cacMenhDeNen).toHaveLength(yi);
          expect(c.cacMenhDeKy).toHaveLength(ji);
          if (n === 44 || n === 56 || n === 58) {
            expect(c.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          }
          expect(c.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 90000);

  it('365 real 2026 dates: 15 source certificate rows, 14 lexical targets never a good-day judgement', () => {
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i);
      const b = day(d),
        p = b.nhomXayDungPC21;
      expect(p.ngayDanSu).toBe(d);
      expect(p.nguon15MucQ11).toHaveLength(15);
      expect(p.anhXa14TenSang13MucQ11).toHaveLength(14);
      expect(p.duocPhepBoChuKy).toBe(false);
      expect(p.duocKetLuanNgay).toBe(false);
      expect(p.nguon15MucQ11.find((r) => r.maMucNguon === 'Q11:SECTION_47')?.soNghiGoc).toBe(0);
      expect(p.nguon15MucQ11.find((r) => r.maMucNguon === 'Q11:SECTION_48')?.soNghiGoc).toBe(0);
      for (const r of p.nguon15MucQ11) {
        expect(r.soKyDocDuoc).toBeLessThanOrEqual(r.soKyGoc);
      }
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie ×3 IANA: unknown after-earth-reign and monthly Ji, fixed Ji need not vanish', () => {
    const terms = [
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
      for (const term of terms) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(d, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const p = b.nhomXayDungPC21;
        expect(
          p.nguon15MucQ11.find((r) => r.maMucNguon === 'Q11:SECTION_58')
            ?.coMenhDeThoVuongSauKhongKhoa,
        ).toBe(true);
        expect(
          p.nguon15MucQ11.find((r) => r.maMucNguon === 'Q11:SECTION_56')
            ?.coMenhDeThoVuongSauKhongKhoa,
        ).toBe(true);
        expect(p.nguon15MucQ11.some((r) => r.soKyDocDuoc < r.soKyGoc)).toBe(true);
        expect(p.duocPhepBoChuKy).toBe(false);
        expect(p.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('rejects forged §41 glyph, §48 苫蓋, §56 subactivity, §44 Yi count and Thổ Vượng SAU', () => {
    const valid = day('2026-11-29');
    const changes: Array<(b: typeof valid) => void> = [
      (b) => Object.assign(b.q11.theoMuc[40]!.chungNhanTronMenhDeNguon!, { tenHan: '修宫室' }),
      (b) => Object.assign(b.q11.theoMuc[47]!.chungNhanTronMenhDeNguon!, { tenHan: '苫葢' }),
      (b) => Object.assign(b.q11.theoMuc[55]!.menhDeCoPhamVi[0]!, { tenViecConHan: '補垣' }),
      (b) => Object.assign(b.q11.theoMuc[43]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 17 }),
      (b) =>
        Object.assign(b.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        }),
      (b) =>
        Object.assign(b.q11.theoMuc[46]!.chungNhanTronMenhDeNguon!, {
          cacMenhDeNen: [{ chuHan: '假日' }],
        }),
    ];
    for (const change of changes) {
      const forged = structuredClone(valid);
      change(forged);
      expect(() => doiChieuPC21XayDungNguonTheoNgay(forged)).toThrow('Q10 PC21');
    }
  });

  it('one factor pass and common consistency gate refuse 15 fake Ji removal licenses', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      activities,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC21XayDungNguonTheoNgay(b)).toEqual(b.nhomXayDungPC21);
    expect(spy).toHaveBeenCalledTimes(1);
    const fake = structuredClone(b);
    Object.assign(fake.nhomXayDungPC21, {
      ketQuaNhomNguon: 'CO_THE_HOAC',
      tienDeCanBang: 'DA_CAN_BANG',
      ngoaiLeDucVanKy: 'KHONG_CO',
      duocPhepBoChuKy: true,
      duocKetLuanNgay: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const factorsOnce = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, factorsOnce)).toThrow(
      'Q10 PC21 giả 2 nguồn',
    );
  });
});

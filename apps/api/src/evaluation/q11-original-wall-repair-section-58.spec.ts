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
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layCauNguonCoPhamViQ11 } from './q11-source-proposition';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const section = DANH_MUC_73_DUNG_SU_Q11[57]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[57]!;
const yesNo = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const Yi = ['滿日', '閉日'];
const Ji = [
  '月破',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '四廢',
  '九坎',
  '土府',
  '土符',
  '地囊',
  '土王用事後',
];
const Jie = [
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

describe('D4 Q11 §58 補垣塞穴 Vá tường, lấp hố: two original Yi, twelve Ji, plus 止忌補垣 scoped (NOT 13th Ji)', () => {
  it('pins exact Việt I p859/PDF866 + Hán WYG_011-22a; subactivity is a separate source-only scoped clause', () => {
    expect(section).toMatchObject({
      so: 58,
      maMucNguon: 'Q11:SECTION_58',
      tenHan: '補垣塞穴',
      coVerticalHienTai: false,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      tieuDeHan: '補垣塞穴',
      trangHanMoDau: '22a',
      nenHan: '宜滿日閉日',
      kyHan: '忌月破劫煞災煞月煞月刑月厭四廢九坎土府土符地囊土王用事後止忌補垣',
    });
    const cert = chungNhanTronMenhDeNguonQ11(section, [])!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_58',
      trangViet: 859,
      trangHanMoDau: '22a',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 12,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(Yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(Ji);
    expect(cert.cacMenhDeKy[11]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(layCauNguonCoPhamViQ11(section.maMucNguon)).toEqual([
      expect.objectContaining({
        maMucNguon: 'Q11:SECTION_58',
        tenViecConHan: '補垣',
        phiaVanBanHan: 'JI',
        dauHieuPhamVi: '止忌',
        chuHanNguon: '止忌補垣',
        dieuKien: { loai: 'CHUA_KHOA', maDieuKienNguon: 'Q11:SECTION_58:補垣' },
        phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
      }),
    ]);
    expect(layDauHieuNguPhapHanMucQ11(section.maMucNguon)?.dauHieu).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          loai: 'GIOI_HAN_CHI_RIENG_VIEC',
          phia: 'JI',
          chuHanNguon: '止忌補垣',
        }),
        expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
      ]),
    );
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×CanChi: Q4 Trực Mãn/Bế, Q20 月破, Q4/Q5/Q6 eleven Ji can be evaluated but AFTER stays UNKNOWN', () => {
    let man = 0,
      be = 0,
      pha = 0,
      otherJi = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, [], {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const idx =
          (DIA_CHI_THEO_THU_TU.indexOf(pair.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const monthBreak = idx === 6;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(yesNo(idx === 2));
        expect(cert.cacMenhDeNen[1]!.ketQuaDieuKien).toBe(yesNo(idx === 11));
        expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(yesNo(monthBreak));
        expect(
          cert.cacMenhDeKy.slice(0, 11).every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[11]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (idx === 2) man++;
        if (idx === 11) be++;
        if (monthBreak) pha++;
        if (cert.cacMenhDeKy.slice(1, 11).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
          otherJi++;
      }
    expect(man).toBe(60);
    expect(be).toBe(60);
    expect(pha).toBe(60);
    expect(otherJi).toBeGreaterThan(0);
  }, 20000);

  it('365 real 2026 days: 42 source-text headings; no raw source witness for unmapped §58, scope and AFTER remain UNKNOWN', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(52);
      expect(r.nenCoChungCu).toEqual([]);
      expect(r.kyCoChungCu).toEqual([]);
      expect(cert.cacMenhDeNen).toHaveLength(2);
      expect(cert.cacMenhDeKy[11]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(r.menhDeCoPhamVi).toEqual([
        expect.objectContaining({
          chuHanNguon: '止忌補垣',
          ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
          duocKetLuanNgay: false,
        }),
      ]);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 20000);

  it('36 month-changing Jie across 3 IANA zones: no source clause is falsely decided from midday factors', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of Jie) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(d, zone),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 bidirectional date/work queries reuse the same source certificate and subactivity scope without re-running factor', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      section.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(29);
    expect(dual.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
    expect(dual.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
    for (let i = 0; i < dates.length; i++) {
      const actual = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(actual.chungNhanTronMenhDeNguon).toBe(cert);
      expect(actual.menhDeCoPhamVi[0]!.chuHanNguon).toBe('止忌補垣');
      expect(cert.cacMenhDeKy[11]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('fail-closed on fake vertical/rule, altered 12th Ji, deleted scope marker or forged whole-day readiness', () => {
    expect(() => chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '假補垣塞穴' }, [])).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, coVerticalHienTai: true }, []),
    ).toThrow();
    const b = bundle('2026-11-29'),
      pair = lich.tinhCanChiNgay('2026-11-29');
    const source = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[11]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[57]!.menhDeCoPhamVi = [];
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: true,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[57]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, source, lich)).toThrow();
    }
  });
});

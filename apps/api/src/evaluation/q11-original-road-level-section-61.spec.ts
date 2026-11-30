import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_SUA_SANG_DUONG_SA } from '../activities/sua-sang-duong-sa-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const section = DANH_MUC_73_DUNG_SU_Q11[60]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (value: ReturnType<typeof bundle>) => value.q11.theoMuc[60]!;
const ji = ['土府', '月厭', '土符', '地囊', '土王用事後'];
const yesNo = (ok: boolean) => (ok ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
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

describe('D4 Q11 §61 平治道塗: 1 Yi Bình, 5 Ji; 土王用事後 always UNKNOWN', () => {
  it('original Hán Q11 WYG_011-23a and Việt I p859 agree; distinguishes 土府/土符 and AFTER marker', () => {
    expect(section).toMatchObject({
      so: 61,
      maMucNguon: 'Q11:SECTION_61',
      tenHan: '平治道塗',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      trangHanMoDau: '23a',
      nenHan: '宜平日',
      kyHan: '忌土府月厭土符地囊土王用事後',
    });
    expect(QUY_TAC_SUA_SANG_DUONG_SA).toHaveLength(6);
    const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_SUA_SANG_DUONG_SA)!;
    expect(cert).toMatchObject({
      trangViet: 859,
      trangHanMoDau: '23a',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 5,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['平日']);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert.cacMenhDeKy[4]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(layDauHieuNguPhapHanMucQ11(section.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
    );
    for (const rule of QUY_TAC_SUA_SANG_DUONG_SA) {
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        trang: 859,
        quyen: 11,
        tenGoc: '平治道塗',
      });
      expect(rule.nguon[1]).toMatchObject({ loaiNguon: 'HAN_BAN', quyen: 11, tenGoc: '平治道塗' });
      expect(timChuHanChoRuleNguonQ11(section.maMucNguon, rule)).not.toBeNull();
    }
  });

  it('720 month×CanChi: Q4 Bình and 土府, Q4 月厭, Q6 土符 and corrected 地囊 each retain independent day source', () => {
    let binh = 0,
      afterUnknown = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_SUA_SANG_DUONG_SA, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const isBinh =
          DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 3) % 12] === day.chi;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(yesNo(isBinh));
        expect(cert.cacMenhDeKy).toHaveLength(5);
        expect(
          cert.cacMenhDeKy.slice(0, 4).every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[4]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (isBinh) binh++;
        if (cert.cacMenhDeKy[4]!.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU') afterUnknown++;
      }
    expect(binh).toBe(60);
    expect(afterUnknown).toBe(720);
  }, 20000);

  it('365 real civil dates: 39 source texts with 1 factor pass/date; Q1 DURING flag cannot license AFTER Ji', () => {
    let during = 0,
      outside = 0,
      kyOthers = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(40);
      expect(cert.cacMenhDeNen).toHaveLength(1);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.cacMenhDeKy[4]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(r.kyCoChungCu.every((x) => x.loaiDieuKien !== 'THO_VUONG')).toBe(true);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
      if (cert.cacMenhDeKy.slice(0, 4).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
        kyOthers++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
    expect(kyOthers).toBeGreaterThan(0);
  }, 20000);

  it('36 month-changing Jie ×3 zones: four Ji factors and Yi Bình UNKNOWN; never substitute mid-day for a civil-day verdict', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 bidirectional days share same certificate and one factor pass, no Q10 final date selection', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      section.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(dual.theoViec?.chiTietChungCuTheoNgay).toHaveLength(29);
    for (let i = 0; i < dates.length; i++) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeKy[4]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('fail closed on forged original title/page, replaced 土符 with 土府, missing after-rule, and forged source-day oracle', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '假平治道塗' }, QUY_TAC_SUA_SANG_DUONG_SA),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, trangHanMoDau: '22b' }, QUY_TAC_SUA_SANG_DUONG_SA),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(section, QUY_TAC_SUA_SANG_DUONG_SA.slice(0, 5)),
    ).toThrow();
    const fake = structuredClone(QUY_TAC_SUA_SANG_DUONG_SA);
    fake[3]!.dieuKien = { loai: 'YEU_TO', ma: MaYeuTo.THO_PHU };
    expect(() => chungNhanTronMenhDeNguonQ11(section, fake)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date),
      yeuTo = factors.tinh({
        chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[60]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[4]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[60]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: true,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[60]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, yeuTo, lich)).toThrow();
    }
  });
});

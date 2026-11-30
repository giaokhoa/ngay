import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_SUA_BUONG_SAN_PHU } from '../activities/sua-buong-san-phu-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const section = DANH_MUC_73_DUNG_SU_Q11[54]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[54]!;
const truth = (ok: boolean) => (ok ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const Ji = [
  '月建',
  '土府',
  '月破',
  '平日',
  '死神',
  '收日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '大時',
  '天吏',
  '死氣',
  '四廢',
  '五墓',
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

describe('D4 Q11 §55 修置産室 Bố trí/sửa sang buồng sản phụ: one Yi and 21 original Ji, 後 UNKNOWN', () => {
  it('pins exact two editions Việt I p858/PDF865, Hán WYG_011-21b, distinct 死神/死氣 and 土府/土符', () => {
    expect(section).toMatchObject({
      so: 55,
      maMucNguon: 'Q11:SECTION_55',
      tenHan: '修置産室',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      trangHanMoDau: '21b',
      nenHan: '宜開日',
      kyHan:
        '忌月建土府月破平日死神收日閉日劫煞災煞月煞月刑月害月厭大時天吏死氣四廢五墓土符地囊土王用事後',
    });
    expect(QUY_TAC_SUA_BUONG_SAN_PHU).toHaveLength(22);
    for (const rule of QUY_TAC_SUA_BUONG_SAN_PHU) {
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        tap: 1,
        quyen: 11,
        trang: 858,
        tenGoc: '修置産室',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '修置産室',
        daXacMinh: true,
      });
    }
    const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_SUA_BUONG_SAN_PHU)!;
    expect(cert).toMatchObject({
      trangViet: 858,
      trangHanMoDau: '21b',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 21,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['開日']);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(Ji);
    expect(cert.cacMenhDeKy[20]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(layDauHieuNguPhapHanMucQ11(section.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
    );
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×CanChi: Khai day Yi, 月建/土府 Q4, 死神=Bình vs 死氣=Định, Q6 土符/地囊, 20 Ji proof', () => {
    let khai = 0,
      binh = 0,
      dinh = 0,
      other = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_SUA_BUONG_SAN_PHU, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(pair.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(truth(offset === 10));
        expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(offset === 0));
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(truth(offset === 0));
        expect(cert.cacMenhDeKy[2]!.ketQuaDieuKien).toBe(truth(offset === 6));
        expect(cert.cacMenhDeKy[3]!.ketQuaDieuKien).toBe(truth(offset === 3));
        expect(cert.cacMenhDeKy[4]!.ketQuaDieuKien).toBe(truth(offset === 3));
        expect(cert.cacMenhDeKy[5]!.ketQuaDieuKien).toBe(truth(offset === 9));
        expect(cert.cacMenhDeKy[6]!.ketQuaDieuKien).toBe(truth(offset === 11));
        expect(cert.cacMenhDeKy[15]!.ketQuaDieuKien).toBe(truth(offset === 4));
        expect(
          cert.cacMenhDeKy.slice(0, 20).every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[20]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (offset === 10) khai++;
        if (offset === 3) binh++;
        if (offset === 4) dinh++;
        if (cert.cacMenhDeKy.slice(7, 20).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
          other++;
      }
    expect(khai).toBe(60);
    expect(binh).toBe(60);
    expect(dinh).toBe(60);
    expect(other).toBeGreaterThan(0);
  }, 20000);

  it('365 real civil 2026 dates: 43 whole original text certificates, independent Q1 DURING flag never proves AFTER Kị', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(63);
      expect(cert.cacMenhDeNen).toHaveLength(1);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(Ji);
      expect(cert.cacMenhDeKy[20]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(r.kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 20000);

  it('36 month-changing Jie in 3 IANA zones: no monthly Yi/Ji source predicate becomes whole-day certainty', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of Jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone);
        const cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 bidirectional date/work searches share one source certificate, one factor calculation per day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      section.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(29);
    for (let i = 0; i < dates.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeKy[20]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('rejects forged source/page, swapped 死神 with 死氣, missing 21st Ji, fake AFTER and completed-day certificate', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '假修置産室' }, QUY_TAC_SUA_BUONG_SAN_PHU),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, trangHanMoDau: '22a' }, QUY_TAC_SUA_BUONG_SAN_PHU),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(section, QUY_TAC_SUA_BUONG_SAN_PHU.slice(0, 21)),
    ).toThrow();
    const fake = structuredClone(QUY_TAC_SUA_BUONG_SAN_PHU);
    fake[16]!.dieuKien = { loai: 'YEU_TO', ma: MaYeuTo.TU_THAN };
    expect(() => chungNhanTronMenhDeNguonQ11(section, fake)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const sourceFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[54]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[20]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[54]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: true,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[54]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, sourceFactors, lich)).toThrow();
    }
  });

  it('Q11 source audit still counts exactly 765 unchanged legacy rules; certification not a second selector', () => {
    const a = kiemKeRuleNguonQ11(rules);
    expect(a.soRuleTongTrongCode).toBe(765);
    expect(a.soRuleDaKhoaNguonQ11TrongCode).toBe(698);
    expect(a.soRuleDaCoPhepDocDieuKien).toBe(688);
    expect(a.soRuleKhongThuocNguonQ11).toBe(67);
    expect(a.soRuleChuaCoPhepDocDieuKien).toBe(10);
  });
});

import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_TRANG_TRI_TUONG } from '../activities/trang-tri-tuong-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { laySaiKhacNguonHan } from '../sources/han-source-discrepancies';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const section = DANH_MUC_73_DUNG_SU_Q11[59]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[59]!;
const truth = (ok: boolean) => (ok ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const ji = [
  '土府',
  '月破',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '四廢',
  '土符',
  '地囊',
  '土王用事後',
];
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

describe('D4 Q11 §60 修飾垣墻 Trang trí tường: Hán-only Bình Yi, 11 original bilingual Ji, 後 UNKNOWN', () => {
  it('pins EXACT Han §60 1 Yi /11 Ji; Việt p859 omits Yi and MAY NOT be forged as Yi source', () => {
    expect(section).toMatchObject({
      so: 60,
      maMucNguon: 'Q11:SECTION_60',
      tenHan: '修飾垣墻',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      trangHanMoDau: '22b',
      nenHan: '宜平日',
      kyHan: '忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後',
    });
    expect(laySaiKhacNguonHan('Q11_TRANG_TRI_TUONG_VIET_THIEU_BINH_NHAT')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '修飾垣墻',
      anchorHan: 'KR3g0051_WYG_011-22b..23a / KR3g0051_WYG_010-19a',
    });
    expect(QUY_TAC_TRANG_TRI_TUONG).toHaveLength(12);
    const binh = QUY_TAC_TRANG_TRI_TUONG[0]!;
    expect(binh).toMatchObject({
      ma: 'TRANG_TRI_TUONG_NEN_BINH_NHAT',
      tacDong: 'NEN',
      dieuKien: { loai: 'TRUC', truc: 'BINH' },
    });
    expect(binh.nguon).toHaveLength(2);
    expect(binh.nguon.map((x) => x.loaiNguon)).toEqual(['HAN_BAN', 'HAN_BAN']);
    expect(binh.nguon.map((x) => x.quyen)).toEqual([11, 10]);
    expect(binh.nguon[0]?.ghiChu).toContain('WYG_011-22b');
    expect(binh.nguon[1]?.ghiChu).toContain('WYG_010-19a');
    expect(sourceRuleQ11DaKhoa(binh.nguon, section.tenHan)).toBe(true);
    for (const rule of QUY_TAC_TRANG_TRI_TUONG.slice(1)) {
      expect(rule.tacDong).toBe('KY');
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        tap: 1,
        quyen: 11,
        trang: 859,
        tenGoc: '修飾垣墻',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '修飾垣墻',
        daXacMinh: true,
      });
      expect(sourceRuleQ11DaKhoa(rule.nguon, section.tenHan)).toBe(true);
    }
    const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TRANG_TRI_TUONG)!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_60',
      trangHanMoDau: '22b',
      trangViet: 859,
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 11,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['平日']);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(layDauHieuNguPhapHanMucQ11(section.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
    );
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×60 CanChi: Bình Yi and 10 original Ji have source day-methods, AFTER is never Q1 DURING flag', () => {
    let binh = 0,
      thophu = 0,
      other = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TRANG_TRI_TUONG, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(day.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(truth(offset === 3));
        expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(offset === 0));
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(truth(offset === 6));
        expect(
          cert.cacMenhDeKy.slice(0, 10).every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (offset === 3) binh++;
        if (offset === 0) thophu++;
        if (cert.cacMenhDeKy.slice(2, 10).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
          other++;
      }
    expect(binh).toBe(60);
    expect(thophu).toBe(60);
    expect(other).toBeGreaterThan(0);
  }, 20000);

  it('365 real dates 2026: 45 Q11 original text contracts but NEVER whole §60 oracle; no Q10 date verdict', () => {
    let during = 0,
      outside = 0,
      matchingBinh = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(66);
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['平日']);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(r.kyCoChungCu.some((x) => x.loaiDieuKien === 'THO_VUONG')).toBe(false);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
      if (cert.cacMenhDeNen[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') matchingBinh++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
    expect(matchingBinh).toBeGreaterThan(0);
  }, 20000);

  it('36 month-changing Jie/3 IANA zones: Hán-only Bình Yi is UNKNOWN, no fabricated Việt proof or Ji', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('29 bidirectional queries preserve one source proof and a single factor pass/day, still no chosen-day list', () => {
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
      const r = both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(r.chungNhanTronMenhDeNguon).toBe(cert);
      expect(cert.cacMenhDeKy[10]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('fail CLOSED on forged Hán ref/Q10 ref, adding fake Vietnamese Yi, missing Kị or counterfeit full-day permission', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '假修飾垣墻' }, QUY_TAC_TRANG_TRI_TUONG),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TRANG_TRI_TUONG.slice(0, 11)),
    ).toThrow();
    const wrongQ10 = structuredClone(QUY_TAC_TRANG_TRI_TUONG);
    wrongQ10[0]!.nguon[1]!.ghiChu = 'Vẫn cho phép từ một bộ sách không có thật';
    expect(sourceRuleQ11DaKhoa(wrongQ10[0]!.nguon, section.tenHan)).toBe(false);
    expect(() => chungNhanTronMenhDeNguonQ11(section, wrongQ10)).toThrow();
    const fakeViet = structuredClone(QUY_TAC_TRANG_TRI_TUONG);
    Object.assign(fakeViet[0]!, {
      nguon: [
        ...fakeViet[0]!.nguon,
        {
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 11,
          trang: 859,
          muc: 'Trang trí tường',
          tenGoc: '修飾垣墻',
          daXacMinh: true,
        },
      ],
    });
    expect(() => chungNhanTronMenhDeNguonQ11(section, fakeViet)).toThrow();
    const day = '2026-11-29',
      b = bundle(day),
      pair = lich.tinhCanChiNgay(day);
    const sourceFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[59]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[10]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[59]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: true,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[59]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, sourceFactors, lich)).toThrow();
    }
  });
});

import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_GIAI_TRU } from '../activities/giai-tru-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { laySaiKhacNguonHan } from '../sources/han-source-discrepancies';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const sec = DANH_MUC_73_DUNG_SU_Q11[31]!;
const bundle = (d: string, z = zone) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[31]!;
const truth = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '月恩',
  '四相',
  '時徳',
  '除日',
  '開日',
  '解神',
  '除神',
];
const ji = [
  '月建',
  '平日',
  '死神',
  '收日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '大時',
  '遊禍',
  '天吏',
  '死氣',
  '四廢',
  '五墓',
];
const hanyi = '宜天徳月徳天徳合月徳合天赦月恩四相時徳除日開日解神除神';
const hanji = '忌月建平日死神收日劫煞災煞月煞月刑月厭大時遊禍天吏死氣四廢五墓';
const q6duhoa = [
  DiaChi.HOI,
  DiaChi.THAN,
  DiaChi.TI,
  DiaChi.DAN,
  DiaChi.HOI,
  DiaChi.THAN,
  DiaChi.TI,
  DiaChi.DAN,
  DiaChi.HOI,
  DiaChi.THAN,
  DiaChi.TI,
  DiaChi.DAN,
]; // sequence in 子丑寅... order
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

describe('D4 Q11 §32 解除 Giải trừ: Hán 12 Yi/15 Ji, Vietnamese extra 天願 discrepancy, Q6 遊禍', () => {
  it('exact Hán WYG_011-15a and Việt T1 p852–853/PDF859–860; do NOT forge 天願 Yi from Vietnamese into Hán', () => {
    expect(sec).toMatchObject({
      so: 32,
      maMucNguon: 'Q11:SECTION_32',
      tenHan: '解除',
      tieuDeHan: '解除',
      trangHanMoDau: '15a',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '解除',
      trangHanMoDau: '15a',
      nenHan: hanyi,
      kyHan: hanji,
    });
    expect(hanyi).not.toContain('天願');
    expect(laySaiKhacNguonHan('Q11_GIAI_TRU_VIET_THEM_THIEN_NGUYEN')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '解除',
      anchorHan: 'KR3g0051_WYG_011-15a / KR3g0051_WYG_010-11b..12a',
    });
    expect(QUY_TAC_GIAI_TRU).toHaveLength(27);
    expect(QUY_TAC_GIAI_TRU.filter((x) => x.tacDong === 'NEN')).toHaveLength(12);
    expect(QUY_TAC_GIAI_TRU.filter((x) => x.tacDong === 'KY')).toHaveLength(15);
    expect(
      QUY_TAC_GIAI_TRU.some(
        (x) => x.dieuKien.loai === 'YEU_TO' && x.dieuKien.ma === MaYeuTo.THIEN_NGUYEN,
      ),
    ).toBe(false);
    for (const r of QUY_TAC_GIAI_TRU) {
      expect(timChuHanChoRuleNguonQ11(sec.maMucNguon, r)).not.toBeNull();
      expect(r.nguon).toHaveLength(2);
      expect(r.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        tap: 1,
        quyen: 11,
        trang: 852,
        tenGoc: '解除',
        daXacMinh: true,
      });
      expect(r.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '解除',
        daXacMinh: true,
      });
      expect(r.nguon[1]?.ghiChu).toContain('WYG_011-15a');
    }
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_GIAI_TRU)!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_32',
      trangHanMoDau: '15a',
      trangViet: 852,
      chuHanNen: hanyi,
      chuHanKy: hanji,
      soMenhDeKyGoc: 15,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('Q6 遊禍 must be an independent full 12-month bilingual source, not generic negative-by-missing factor', () => {
    const source = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.DU_HOA)!;
    expect(source).toMatchObject({ quyen: 6, tenHan: '遊禍' });
    const entries = source.danhMuc.filter((x) => x.ma === MaYeuTo.DU_HOA);
    expect(entries).toHaveLength(1);
    expect(entries[0]?.nguon).toHaveLength(2);
    expect(entries[0]?.nguon).toContainEqual(
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        quyen: 6,
        tap: 1,
        trang: 499,
        tenGoc: '遊禍',
        daXacMinh: true,
      }),
    );
    expect(entries[0]?.nguon).toContainEqual(
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 6, tenGoc: '遊禍', daXacMinh: true }),
    );
    expect(entries[0]?.nguon.find((x) => x.loaiNguon === 'HAN_BAN')?.ghiChu).toContain(
      'WYG_006-22b..23a',
    );
    for (let i = 0; i < 12; i++) {
      const month = DIA_CHI_THEO_THU_TU[i]!;
      expect(entries[0]?.chiNgayTheoChiThang[month]).toEqual([q6duhoa[i]!]);
    }
  });

  it('720 month×60 CanChi: Q4 Kiến, Bình, 死神=Bình, 死氣=Định, Thu, Trừ, Khai, Q6 遊禍 and Q5 fixed 除神', () => {
    let duhoa = 0,
      ping = 0,
      trucTru = 0,
      fullMonthDay = 0,
      unresolvedMonthDay = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const ys = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_GIAI_TRU, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: ys,
        })!;
        const officer = tinhThapNhiTruc(month, pair.chi);
        const k = (name: string) => cert.cacMenhDeKy.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        const y = (name: string) =>
          cert.cacMenhDeNen.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        expect(k('月建')).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(k('平日')).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(k('死神')).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(k('死氣')).toBe(truth(officer === ThapNhiTruc.DINH));
        expect(k('收日')).toBe(truth(officer === ThapNhiTruc.THU));
        expect(y('除日')).toBe(truth(officer === ThapNhiTruc.TRU));
        expect(y('開日')).toBe(truth(officer === ThapNhiTruc.KHAI));
        expect(y('除神')).toBe(truth([DiaChi.THAN, DiaChi.DAU].includes(pair.chi)));
        expect(k('遊禍')).toBe(truth(pair.chi === q6duhoa[DIA_CHI_THEO_THU_TU.indexOf(month)]));
        // Original Q5 directional-quẻ months are an independently
        // sourced month set, NOT the ordinary four earth-branch months.
        // Verify distribution across all 720 against full source proof.
        if (cert.daKhoaToanBoMucQ11TrongNgay) fullMonthDay++;
        else unresolvedMonthDay++;
        expect(cert.duocKetLuanNgay).toBe(false);
        if (k('遊禍') === 'KHOP_DIEU_KIEN') duhoa++;
        if (officer === ThapNhiTruc.BINH) ping++;
        if (officer === ThapNhiTruc.TRU) trucTru++;
      }
    expect(fullMonthDay).toBe(480);
    expect(unresolvedMonthDay).toBe(240);
    expect(duhoa).toBe(60);
    expect(ping).toBe(60);
    expect(trucTru).toBe(60);
  }, 45000);

  it('365 civil dates in 2026: 63 certified original texts, Q11 §32 partial on trigram months, never a day verdict', () => {
    let complete = 0,
      unknownCount = 0,
      duhoa = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d),
        cert = row(b).chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(64);
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row(b).daKhoaToanBoMucQ11).toBe(false);
      if (cert.daKhoaToanBoMucQ11TrongNgay) complete++;
      else unknownCount++;
      if (cert.cacMenhDeKy[10]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') duhoa++;
    }
    expect(complete).toBeGreaterThan(200);
    expect(unknownCount).toBeGreaterThan(50);
    expect(duhoa).toBeGreaterThan(0);
  }, 60000);

  it('36 changing Jie in 3 IANA zones: exact Q5 fixed 除神 survives, monthly Q4/Q5/Q6 UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z),
          b = bundle(date, z),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen.slice(0, 11).every((x) => x.ketQuaDieuKien === unknown)).toBe(
          true,
        );
        expect(cert.cacMenhDeNen[11]!.ketQuaDieuKien).toBe(
          truth([DiaChi.THAN, DiaChi.DAU].includes(lich.tinhCanChiNgay(date).chi)),
        );
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 date↔work source queries use same certificate and one factor calculation per date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const original = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(original.chungNhanTronMenhDeNguon).toBe(cert);
      expect(cert.cacMenhDeNen).toHaveLength(12);
      expect(cert.cacMenhDeKy).toHaveLength(15);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 30000);

  it('fail closed on forged original Hán §32 and an injected fake 天願 Yi or false full-day permission', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假解除' }, QUY_TAC_GIAI_TRU),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '15b' }, QUY_TAC_GIAI_TRU),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_GIAI_TRU.slice(0, -1))).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [...QUY_TAC_GIAI_TRU, QUY_TAC_GIAI_TRU[0]!]),
    ).toThrow();
    const fake = structuredClone(QUY_TAC_GIAI_TRU);
    fake[0]!.nguon[1]!.ghiChu = 'WYG_011-15b fake Q11';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, fake)).toThrow();
    const withExtra = [
      ...QUY_TAC_GIAI_TRU,
      {
        ...QUY_TAC_GIAI_TRU[0]!,
        ma: 'GIẢI_TRỪ_THIÊN_NGUYỆN_GIẢ',
        dieuKien: { loai: 'YEU_TO' as const, ma: MaYeuTo.THIEN_NGUYEN },
      },
    ];
    expect(() => chungNhanTronMenhDeNguonQ11(sec, withExtra)).toThrow();
    const d = '2026-11-29',
      b = bundle(d),
      canChi = lich.tinhCanChiNgay(d);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const mutate of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[31]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[10]!.ketQuaDieuKien = unknown;
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[31]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      mutate(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, canChi, f, lich)).toThrow();
    }
  });
});

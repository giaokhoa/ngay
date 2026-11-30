import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_XUAT_HANH } from '../activities/xuat-hanh-rules';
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
import { DINH_NGHIA_THIEN_MA } from '../factors/moving-factor-definitions';
import { LoaiNguon } from '../sources/source-reference';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const sec = DANH_MUC_73_DUNG_SU_Q11[18]!;
const bundle = (d: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, z, calendar, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[18]!;
const truth = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '王日',
  '驛馬',
  '天馬',
  '建日',
  '吉期',
  '天喜',
  '開日',
];
const ji = [
  '月破',
  '平日',
  '收日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '大時',
  '天吏',
  '天賊',
  '四廢',
  '五墓',
  '往亡',
  '巳日',
];
const hanyi = '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日驛馬天馬建日吉期天喜開日';
const hanji = '忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日';
const jue = [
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
const lone = () => QUY_TAC_XUAT_HANH.find((x) => x.ma === 'XUAT_HANH_Q10_KY_NGUYET_YEM')!;

describe('D4 original Hán Q11 §19 行幸遣使 出行: 16 Yi/16 Ji; Việt Q11 has only 15 Ji (missing 月厭); Q10 corroborates', () => {
  it('exact heading/page/16 Yi/16 Hán Ji, keeps Việt §19 omission rather than forged Vietnamese source', () => {
    expect(sec).toMatchObject({
      so: 19,
      maMucNguon: 'Q11:SECTION_19',
      tenHan: '行幸遣使',
      tieuDeHan: '行幸遣使(出行同/)',
      trangHanMoDau: '11a',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '行幸遣使(出行同/)',
      trangHanMoDau: '11a',
      nenHan: hanyi,
      kyHan: hanji,
    });
    expect(QUY_TAC_XUAT_HANH).toHaveLength(32);
    const r = lone();
    expect(r.nguon).toHaveLength(3);
    expect(r.nguon.filter((x) => x.quyen === 11)).toEqual([
      expect.objectContaining({
        quyen: 11,
        loaiNguon: LoaiNguon.HAN_BAN,
        tenGoc: '行幸遣使',
        muc: '行幸遣使〈出行同〉',
        daXacMinh: true,
      }),
    ]);
    expect(r.nguon.find((x) => x.quyen === 11)?.ghiChu).toContain('WYG_011-11a: 忌月厭');
    expect(r.nguon.filter((x) => x.quyen === 10)).toEqual([
      expect.objectContaining({
        loaiNguon: LoaiNguon.BAN_VIET,
        quyen: 10,
        tap: 1,
        trang: 806,
        tenGoc: '月厭',
        daXacMinh: true,
      }),
      expect.objectContaining({
        loaiNguon: LoaiNguon.HAN_BAN,
        quyen: 10,
        tenGoc: '月厭',
        daXacMinh: true,
      }),
    ]);
    expect(r.nguon.filter((x) => x.quyen === 11 && x.loaiNguon === LoaiNguon.BAN_VIET)).toEqual([]);
    for (const x of QUY_TAC_XUAT_HANH) {
      expect(timChuHanChoRuleNguonQ11(sec.maMucNguon, x)).not.toBeNull();
      expect(sourceRuleQ11DaKhoa(x.nguon, sec.tenHan)).toBe(true);
      if (x.ma !== r.ma) {
        expect(x.nguon).toHaveLength(2);
        expect(x.nguon).toContainEqual(
          expect.objectContaining({
            loaiNguon: LoaiNguon.BAN_VIET,
            quyen: 11,
            trang: 849,
            tenGoc: '行幸遣使',
            daXacMinh: true,
          }),
        );
        expect(x.nguon).toContainEqual(
          expect.objectContaining({
            loaiNguon: LoaiNguon.HAN_BAN,
            quyen: 11,
            tenGoc: '行幸遣使',
            daXacMinh: true,
          }),
        );
      }
    }
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_XUAT_HANH)!;
    expect(cert).toMatchObject({
      maMucNguon: sec.maMucNguon,
      trangHanMoDau: '11a',
      trangViet: 849,
      chuHanNen: hanyi,
      chuHanKy: hanji,
      soMenhDeKyGoc: 16,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('independent Q4 月厭 Ji is a Hán-only Q11 clause corroborated by Q10, and Q6 驛馬 is DISTINCT from 天馬', () => {
    const first = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.NGUYET_YEM)!;
    const second = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.DICH_MA)!;
    expect(first).toMatchObject({ quyen: 4, tenHan: '月厭' });
    expect(second).toMatchObject({ quyen: 6, tenHan: '驛馬' });
    expect(
      second.danhMuc.find((x) => x.ma === MaYeuTo.DICH_MA)!.chiNgayTheoChiThang[DiaChi.DAN],
    ).toEqual([DiaChi.THAN]);
    expect(DINH_NGHIA_THIEN_MA.chiNgayTheoChiThang[DiaChi.DAN]).toEqual([DiaChi.NGO]);
    expect(first.danhMuc.find((x) => x.ma === MaYeuTo.NGUYET_YEM)!.nguon).toContainEqual(
      expect.objectContaining({
        loaiNguon: LoaiNguon.BAN_VIET,
        quyen: 4,
        trang: 347,
        tenGoc: '月厭',
        daXacMinh: true,
      }),
    );
    expect(ji.indexOf('月厭')).toBe(8);
    expect(yi).not.toContain('月厭');
  });

  it('720 month×60 CanChi: two horses Q6 and Q4 月厭 independently 60 matches, fixed 巳日 60, never day decision', () => {
    let horse = 0,
      ma = 0,
      moon = 0,
      si = 0;
    const bMa = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.DICH_MA)!.danhMuc.find(
      (x) => x.ma === MaYeuTo.DICH_MA,
    )!.chiNgayTheoChiThang;
    const bYem = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.NGUYET_YEM)!.danhMuc.find(
      (x) => x.ma === MaYeuTo.NGUYET_YEM,
    )!.chiNgayTheoChiThang;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const f = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_XUAT_HANH, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: f,
        })!;
        const y = (name: string) =>
          cert.cacMenhDeNen.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        const k = (name: string) => cert.cacMenhDeKy.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        expect(y('驛馬')).toBe(truth(bMa[month].includes(day.chi)));
        expect(y('天馬')).toBe(
          truth(DINH_NGHIA_THIEN_MA.chiNgayTheoChiThang[month].includes(day.chi)),
        );
        expect(k('月厭')).toBe(truth(bYem[month].includes(day.chi)));
        expect(k('巳日')).toBe(truth(day.chi === DiaChi.TI));
        expect(y('建日')).toBe(truth(tinhThapNhiTruc(month, day.chi) === ThapNhiTruc.KIEN));
        expect(y('開日')).toBe(truth(tinhThapNhiTruc(month, day.chi) === ThapNhiTruc.KHAI));
        expect(cert.duocKetLuanNgay).toBe(false);
        if (y('驛馬') === 'KHOP_DIEU_KIEN') ma++;
        if (y('天馬') === 'KHOP_DIEU_KIEN') horse++;
        if (k('月厭') === 'KHOP_DIEU_KIEN') moon++;
        if (k('巳日') === 'KHOP_DIEU_KIEN') si++;
      }
    expect(ma).toBe(60);
    expect(horse).toBe(60);
    expect(moon).toBe(60);
    expect(si).toBe(60);
  }, 40000);

  it('365 real civil 2026 dates: 70 Q11 source texts, independent Q10 refs on Hán-only 月厭, all Q10 day decisions barred', () => {
    let full = 0,
      partial = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d),
        cert = row(b).chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(cert.cacMenhDeNen).toHaveLength(16);
      expect(cert.cacMenhDeKy).toHaveLength(16);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row(b).daKhoaToanBoMucQ11).toBe(false);
      if (cert.daKhoaToanBoMucQ11TrongNgay) full++;
      else partial++;
    }
    expect(full).toBeGreaterThan(200);
    expect(partial).toBeGreaterThan(50);
  }, 60000);

  it('36 month-changing Jie ×3 IANA zones: monthly source Yi/Ji UNKNOWN, fixed 巳日 stays independently true/false', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const t of jue) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, t), z),
          b = bundle(d, z),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(t);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.cacMenhDeKy.slice(0, 15).every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.cacMenhDeKy[15]!.ketQuaDieuKien).toBe(
          truth(calendar.tinhCanChiNgay(d).chi === DiaChi.TI),
        );
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 bidirectional day↔travel queries share same certificate and exactly one factor pass/day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich: calendar, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeKy).toHaveLength(16);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 30000);

  it('narrow Hán-only Ji permit rejects any forged Việt Q11 p849 ref, missing Q10 corroboration or false Q10 verdict', () => {
    for (const refs of [
      lone().nguon.filter((x) => x.quyen !== 10),
      lone().nguon.filter((x) => x.quyen !== 11),
      [...lone().nguon, { ...lone().nguon[0]!, quyen: 11 }],
      lone().nguon.map((x) =>
        x.quyen === 10 && x.loaiNguon === LoaiNguon.BAN_VIET ? { ...x, trang: 849 } : x,
      ),
    ])
      expect(sourceRuleQ11DaKhoa(refs, sec.tenHan)).toBe(false);
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假行幸遣使' }, QUY_TAC_XUAT_HANH),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '11b' }, QUY_TAC_XUAT_HANH),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_XUAT_HANH.slice(0, -1))).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [...QUY_TAC_XUAT_HANH, QUY_TAC_XUAT_HANH[0]!]),
    ).toThrow();
    const fake = structuredClone(QUY_TAC_XUAT_HANH);
    fake[31]!.nguon[0]!.trang = 849;
    expect(() => chungNhanTronMenhDeNguonQ11(sec, fake)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = calendar.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[18]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[8]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[18]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, calendar)).toThrow();
    }
  });
});

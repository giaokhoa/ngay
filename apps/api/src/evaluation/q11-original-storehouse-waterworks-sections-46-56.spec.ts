import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { layCauNguonCoPhamViQ11 } from './q11-source-proposition';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const source = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>, n: number) => b.q11.theoMuc[n - 1]!;
const truth = (yes: boolean) => (yes ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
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
const yi46 = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '三合',
  '滿日',
  '又收日母倉六合五富天倉與月徳四相時徳開日併者',
];
const ji46 = [
  '月建',
  '土府',
  '月破',
  '大耗',
  '平日',
  '劫煞',
  '災煞',
  '月煞',
  '月虚',
  '月刑',
  '月害',
  '月厭',
  '大時',
  '天吏',
  '小耗',
  '天賊',
  '四耗',
  '四廢',
  '四窮',
  '五虚',
  '九空',
  '土符',
  '地囊',
  '土王用事後',
];
const ji56 = [
  '土府',
  '月破',
  '平日',
  '收日',
  '閉日',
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
const cases = [
  {
    n: 46,
    title: '修倉庫',
    viet: 856,
    han: '19a',
    yi: '宜天徳月徳天徳合月徳合天赦天願三合滿日又收日母倉六合五富天倉與月徳四相時徳開日併者',
    ji: '忌月建土府月破大耗平日劫煞災煞月煞月虚月刑月害月厭大時天吏小耗天賊四耗四廢四窮五虚九空土符地囊土王用事後',
    yiNames: yi46,
    jiNames: ji46,
  },
  {
    n: 56,
    title: '開渠穿井',
    viet: 858,
    han: '21b',
    yi: '宜開日',
    ji: '忌土府月破平日收日閉日劫煞災煞月煞月刑月厭四廢土符地囊土王用事後壬日止忌開渠卯日止忌穿井',
    yiNames: ['開日'],
    jiNames: ji56,
  },
] as const;

describe('D4 Q11 §46 修倉庫 joined Yi & §56 開渠穿井 scoped Ji: source-text certificates only', () => {
  it('pins exact Việt I p856/PDF863 and p858/PDF865 and Hán WYG_011-19a/21b; no production vertical', () => {
    for (const c of cases) {
      const original = source(c.n),
        han = layNguyenVanHanMucQ11(original.maMucNguon)!;
      expect(original).toMatchObject({
        so: c.n,
        maMucNguon: `Q11:SECTION_${c.n}`,
        tenHan: c.title,
        trangHanMoDau: c.han,
        coVerticalHienTai: false,
      });
      expect(han).toMatchObject({
        tieuDeHan: c.title,
        trangHanMoDau: c.han,
        nenHan: c.yi,
        kyHan: c.ji,
      });
      const cert = chungNhanTronMenhDeNguonQ11(original, [])!;
      expect(cert).toMatchObject({
        maMucNguon: original.maMucNguon,
        trangViet: c.viet,
        trangHanMoDau: c.han,
        chuHanNen: c.yi,
        chuHanKy: c.ji,
        soMenhDeKyGoc: c.jiNames.length,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(c.yiNames);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(c.jiNames);
      expect(cert.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
      expect(layDauHieuNguPhapHanMucQ11(original.maMucNguon)?.dauHieu).toContainEqual(
        expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
      );
      expect(cert).not.toHaveProperty('ngayTot');
    }
  });

  it('§46 ONE exact 又/與/併者 conjunction has two ordered groups and UNKNOWN, never ten unconditional Yi', () => {
    const compounds = layCauGhepNguonQ11('Q11:SECTION_46');
    expect(compounds).toHaveLength(1);
    expect(compounds[0]).toMatchObject({
      maMucNguon: 'Q11:SECTION_46',
      tenHan: '修倉庫',
      trangViet: 856,
      trangHanMoDau: '19a',
      phiaVanBanHan: 'YI',
      chuHanNguon: '又收日母倉六合五富天倉與月徳四相時徳開日併者',
      dauHieuGhep: '又_與_併者',
      nhomTruoc: { cacThanhPhanHan: ['收日', '母倉', '六合', '五富', '天倉'] },
      nhomSau: { cacThanhPhanHan: ['月徳', '四相', '時徳', '開日'] },
      dieuKien: { loai: 'VA' },
      ketQuaDieuKien: unknown,
      phamVi: 'CU_PHAP_GHEP_HAN_CHUA_KHOA_TOAN_TU_TRONG_NHOM',
      duocKetLuanNgay: false,
    });
    expect(layDauHieuNguPhapHanMucQ11('Q11:SECTION_46')?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'TO_HOP_DIEU_KIEN_VOI_NHAU',
        phia: 'YI',
        chuHanNguon: '又收日母倉六合五富天倉與月徳四相時徳開日併者',
      }),
    );
    const cert = chungNhanTronMenhDeNguonQ11(source(46), [])!;
    expect(cert.cacMenhDeNen).toHaveLength(9);
    expect(cert.cacMenhDeNen[8]!.ketQuaDieuKien).toBe(unknown);
    expect(layCauGhepNguonQ11('Q11:SECTION_56')).toEqual([]);
  });

  it('§56 TWO subactivity-scoped Ji 壬日 for 開渠 and 卯日 for 穿井, NEVER generic root Ji #15/16', () => {
    const scopes = layCauNguonCoPhamViQ11('Q11:SECTION_56');
    expect(scopes).toHaveLength(2);
    expect(scopes.map((x) => x.chuHanNguon)).toEqual(['壬日止忌開渠', '卯日止忌穿井']);
    expect(scopes.map((x) => x.tenViecConHan)).toEqual(['開渠', '穿井']);
    expect(scopes.map((x) => x.dieuKien)).toEqual([
      { loai: 'CAN_NGAY', can: ThienCan.NHAM },
      expect.objectContaining({ loai: 'CHI_NGAY' }),
    ]);
    expect(
      scopes.every((x) => x.phamVi === 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC'),
    ).toBe(true);
    expect(scopes.every((x) => !Object.hasOwn(x, 'ngayTot'))).toBe(true);
    expect(layDauHieuNguPhapHanMucQ11('Q11:SECTION_56')?.dauHieu).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          loai: 'GIOI_HAN_CHI_RIENG_VIEC',
          phia: 'JI',
          chuHanNguon: '壬日止忌開渠',
        }),
        expect.objectContaining({
          loai: 'GIOI_HAN_CHI_RIENG_VIEC',
          phia: 'JI',
          chuHanNguon: '卯日止忌穿井',
        }),
      ]),
    );
    const cert = chungNhanTronMenhDeNguonQ11(source(56), [])!;
    expect(cert.cacMenhDeKy).toHaveLength(14);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji56);
  });

  it('720 month×CanChi: Q4/Q5/Q6/Q20 source methods, two same-position 月煞/虚 but zero raw duplicate', () => {
    let khai = 0,
      man = 0,
      monthBreak = 0,
      alias = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        };
        const c46 = chungNhanTronMenhDeNguonQ11(source(46), [], ctx)!;
        const c56 = chungNhanTronMenhDeNguonQ11(source(56), [], ctx)!;
        const officer = tinhThapNhiTruc(month, pair.chi);
        expect(c46.cacMenhDeNen[7]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.MAN));
        expect(['KHONG_KHOP_DIEU_KIEN', unknown]).toContain(c46.cacMenhDeNen[8]!.ketQuaDieuKien);
        expect(c46.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(c46.cacMenhDeKy[7]!.ketQuaDieuKien).toBe(c46.cacMenhDeKy[8]!.ketQuaDieuKien);
        expect(c46.cacMenhDeKy.slice(0, -1).every((x) => x.ketQuaDieuKien !== unknown)).toBe(true);
        expect(c46.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
        expect(c56.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KHAI));
        expect(c56.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(c56.cacMenhDeKy.slice(0, -1).every((x) => x.ketQuaDieuKien !== unknown)).toBe(true);
        expect(c56.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
        expect(c46.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(c56.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(c46.duocKetLuanNgay).toBe(false);
        expect(c56.duocKetLuanNgay).toBe(false);
        if (officer === ThapNhiTruc.KHAI) khai++;
        if (officer === ThapNhiTruc.MAN) man++;
        if (c46.cacMenhDeKy[2]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') monthBreak++;
        if (c46.cacMenhDeKy[7]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') alias++;
      }
    expect(khai).toBe(60);
    expect(man).toBe(60);
    expect(monthBreak).toBe(60);
    expect(alias).toBeGreaterThan(0);
  }, 25000);

  it('365 civil 2026 dates: exactly 52 bilingual original text certificates, ZERO raw rule traces, both special forms preserved', () => {
    let during = 0,
      outside = 0,
      joined = 0;
    for (let i = 0; i < 365; i++) {
      const day = congNgayDanSu('2026-01-01', i),
        b = bundle(day);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      const for46 = row(b, 46),
        for56 = row(b, 56);
      for (const c of [for46, for56]) {
        expect(c.nenCoChungCu).toEqual([]);
        expect(c.kyCoChungCu).toEqual([]);
        expect(c.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(c.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
        expect(c.daKhoaToanBoMucQ11).toBe(false);
      }
      expect(['KHONG_KHOP_DIEU_KIEN', unknown]).toContain(
        for46.chungNhanTronMenhDeNguon!.cacMenhDeNen[8]!.ketQuaDieuKien,
      );
      expect(for46.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
      expect(for56.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
      expect(layCauGhepNguonQ11('Q11:SECTION_46')).toHaveLength(1);
      expect(for56.menhDeCoPhamVi.map((x) => x.chuHanNguon)).toEqual([
        '壬日止忌開渠',
        '卯日止忌穿井',
      ]);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
      if (layCauGhepNguonQ11('Q11:SECTION_46').length) joined++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
    expect(joined).toBe(365);
  }, 90000);

  it('36 changing-month Jie ×3 IANA zones: all monthly Yi/Ji UNKNOWN, scoped fixed Can/Chi remain scoped but no day', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(day, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const n of [46, 56]) {
          const cert = row(b, n).chungNhanTronMenhDeNguon!;
          expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
        expect(row(b, 56).menhDeCoPhamVi).toHaveLength(2);
        expect(layCauGhepNguonQ11('Q11:SECTION_46')).toHaveLength(1);
      }
  }, 25000);

  it('29 bidirectional lookups for each heading reuse ONE original source cert and ONE factor calculation per day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const n of [46, 56]) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const dual = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac: rules },
        source(n).maMucNguon,
      );
      expect(spy).toHaveBeenCalledTimes(dates.length);
      expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(29);
      expect(dual.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
      expect(dual.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
      for (let i = 0; i < dates.length; i++) {
        const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
        const original = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
        expect(original.chungNhanTronMenhDeNguon).toBe(cert);
        expect(cert.cacMenhDeKy.at(-1)!.ketQuaDieuKien).toBe(unknown);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
      }
    }
  }, 25000);

  it('fail CLOSED: invented vertical/source title/pages, bogus whole-day after-Ji and artificial source scope/compound', () => {
    for (const n of [46, 56]) {
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(n), tenHan: '假' + source(n).tenHan }, []),
      ).toThrow();
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(n), trangHanMoDau: '19b' }, []),
      ).toThrow();
      expect(() =>
        chungNhanTronMenhDeNguonQ11({ ...source(n), coVerticalHienTai: true }, []),
      ).toThrow();
    }
    const d = '2026-11-29',
      b = bundle(d),
      pair = lich.tinhCanChiNgay(d);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const n of [46, 56]) {
      for (const poison of [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!.ketQuaDieuKien =
            'KHOP_DIEU_KIEN';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!, {
            daKhoaToanBoMucQ11TrongNgay: true,
          });
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
        },
      ]) {
        const copy = structuredClone(b);
        poison(copy);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, lich)).toThrow();
      }
    }
    const fakeJoined = structuredClone(b);
    fakeJoined.q11.theoMuc[45]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[8]!.ketQuaDieuKien =
      'KHOP_DIEU_KIEN';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fakeJoined, pair, f, lich)).toThrow();
    const fakeScope = structuredClone(b);
    fakeScope.q11.theoMuc[55]!.menhDeCoPhamVi = [];
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fakeScope, pair, f, lich)).toThrow();
  });
});

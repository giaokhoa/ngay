import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_PHA_VO_DAT } from '../activities/pha-vo-dat-rules';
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
import { DINH_NGHIA_O_PHE, DINH_NGHIA_O_PHE_DOI } from '../factors/an-tang-factor-definitions';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const sec = DANH_MUC_73_DUNG_SU_Q11[70]!;
const bundle = (d: string, z = tz) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[70]!;
const truth = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = ['鳴吠', '鳴吠對'];
const ji = [
  '月建',
  '土府',
  '月破',
  '平日',
  '收日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '四廢',
  '五墓',
  '土符',
  '地囊',
  '復日',
  '重日',
  '土王用事後',
];
const hanYi = '宜鳴吠鳴吠對';
const hanJi = '忌月建土府月破平日收日劫煞災煞月煞月刑月害月厭四廢五墓土符地囊復日重日土王用事後';
const all13 = new Set(DINH_NGHIA_O_PHE.canChiNgay.map((x) => x.can + ':' + x.chi));
const all11 = new Set(DINH_NGHIA_O_PHE_DOI.canChiNgay.map((x) => x.can + ':' + x.chi));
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

describe('D4 Q11 §71 破土 Đào/phá đất: 2 Yi 18 original Ji, final 土王用事後 != during Thổ Vượng', () => {
  it('verifies Vietnamese I p862/PDF869 and Hán WYG_011-25a, exact 2 Yi/18 Ji distinct from 安葬 and 啓攢', () => {
    expect(sec).toMatchObject({
      so: 71,
      maMucNguon: 'Q11:SECTION_71',
      tieuDeHan: '破土',
      tenHan: '破土',
      trangHanMoDau: '25a',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '破土',
      trangHanMoDau: '25a',
      nenHan: hanYi,
      kyHan: hanJi,
    });
    expect(QUY_TAC_PHA_VO_DAT).toHaveLength(20);
    for (const rule of QUY_TAC_PHA_VO_DAT) {
      expect(timChuHanChoRuleNguonQ11(sec.maMucNguon, rule)).not.toBeNull();
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        tap: 1,
        trang: 862,
        tenGoc: '破土',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '破土',
        daXacMinh: true,
      });
      expect(rule.nguon[1]?.ghiChu).toContain('WYG_011-25a');
    }
    const proof = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_PHA_VO_DAT)!;
    expect(proof).toMatchObject({
      maMucNguon: sec.maMucNguon,
      trangHanMoDau: '25a',
      trangViet: 862,
      chuHanNen: hanYi,
      chuHanKy: hanJi,
      soMenhDeKyGoc: 18,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(proof.cacMenhDeKy.at(-1)).toMatchObject({
      loai: 'THO_VUONG',
      chuHan: '土王用事後',
      ketQuaDieuKien: unknown,
    });
    expect(layDauHieuNguPhapHanMucQ11(sec.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
    );
    expect(proof).not.toHaveProperty('ngayTot');
  });

  it('720 month×60 CanChi: Q5 13-day 鳴吠 and 11-day 鳴吠對 independently valid; Q4/Q20 Ji not final AFTER period', () => {
    let phe = 0,
      pheDoi = 0,
      kien = 0,
      pha = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const fact = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_PHA_VO_DAT, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: fact,
        })!;
        const officer = tinhThapNhiTruc(month, pair.chi);
        const k = (name: string) =>
          proof.cacMenhDeKy.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        expect(proof.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([
          truth(all13.has(pair.can + ':' + pair.chi)),
          truth(all11.has(pair.can + ':' + pair.chi)),
        ]);
        expect(k('月建')).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(k('土府')).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(k('月破')).toBe(
          truth(pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
        );
        expect(k('平日')).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(k('收日')).toBe(truth(officer === ThapNhiTruc.THU));
        expect(k('重日')).toBe(truth([DiaChi.TI, DiaChi.HOI].includes(pair.chi)));
        expect(k('土王用事後')).toBe(unknown);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (all13.has(pair.can + ':' + pair.chi)) phe++;
        if (all11.has(pair.can + ':' + pair.chi)) pheDoi++;
        if (officer === ThapNhiTruc.KIEN) kien++;
        if (pair.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]) pha++;
      }
    expect(phe).toBe(156);
    expect(pheDoi).toBe(132);
    expect(kien).toBe(60);
    expect(pha).toBe(60);
  }, 45000);

  it('365 real civil 2026 dates: 66 bilingual source contracts; AFTER Thổ Vượng always UNKNOWN regardless of Q1 DURING', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d),
        r = row(b),
        proof = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(proof.cacMenhDeNen).toHaveLength(2);
      expect(proof.cacMenhDeKy).toHaveLength(18);
      expect(proof.cacMenhDeKy[17]!.ketQuaDieuKien).toBe(unknown);
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 90000);

  it('36 month-changing Jie across 3 IANA zones: Q5 fixed day identities remain exact, source AFTER always UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const t of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, t), z),
          b = bundle(day, z),
          proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(t);
        const pair = lich.tinhCanChiNgay(day);
        expect(proof.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([
          truth(all13.has(pair.can + ':' + pair.chi)),
          truth(all11.has(pair.can + ':' + pair.chi)),
        ]);
        expect(proof.cacMenhDeKy.slice(0, 16).every((x) => x.ketQuaDieuKien === unknown)).toBe(
          true,
        );
        expect(proof.cacMenhDeKy[16]!.ketQuaDieuKien).toBe(
          truth([DiaChi.TI, DiaChi.HOI].includes(pair.chi)),
        );
        expect(proof.cacMenhDeKy[17]!.ketQuaDieuKien).toBe(unknown);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 date↔excavation lookups share identical original §71 cert and one factor pass each date', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      days,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(days.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(days.length);
    for (let i = 0; i < days.length; i++) {
      const proof = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        proof,
      );
      expect(proof.cacMenhDeKy[17]!.ketQuaDieuKien).toBe(unknown);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 30000);

  it('fail closed on counterfeit Hán 25b, missing/duplicate 20 rules, Q1 DURING→Q11 AFTER promotion and fake day verdict', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假破土' }, QUY_TAC_PHA_VO_DAT),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '25b' }, QUY_TAC_PHA_VO_DAT),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_PHA_VO_DAT.slice(0, -1))).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [...QUY_TAC_PHA_VO_DAT, QUY_TAC_PHA_VO_DAT[0]!]),
    ).toThrow();
    const wrong = structuredClone(QUY_TAC_PHA_VO_DAT);
    wrong[0]!.nguon[1]!.ghiChu = 'WYG_011-25b fake ref';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, wrong)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[70]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[17]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[70]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: true,
        });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[70]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, lich)).toThrow();
    }
  });
});

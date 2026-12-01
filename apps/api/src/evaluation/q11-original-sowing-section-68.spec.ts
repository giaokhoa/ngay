import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_TRONG_TROT } from '../activities/trong-trot-rules';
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
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const source = DANH_MUC_73_DUNG_SU_Q11[67]!;
const bundle = (d: string, z = zone) => lapBoChungCuNguonQ10Q11TheoNgay(d, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[67]!;
const truth = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '母倉',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '民日',
  '開日',
  '五富',
];
const ji = [
  '月建',
  '土府',
  '月破',
  '平日',
  '死神',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '地火',
  '大時',
  '天吏',
  '死氣',
  '四廢',
  '五墓',
  '九焦',
  '土符',
  '地囊',
  '乙日',
  '土王用事後',
];
const hanyi = '宜天徳月徳天徳合月徳合天赦母倉天願月恩四相時徳民日開日五富';
const hanji =
  '忌月建土府月破平日死神劫煞災煞月煞月刑月厭地火大時天吏死氣四廢五墓九焦土符地囊乙日土王用事後';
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

describe('D4 Q11 §68 栽種 Trồng trọt: 13 Yi/21 Ji, independent 地火; 母倉 Q5 source-negative only, AFTER Thổ Vượng UNKNOWN', () => {
  it('exact Vietnamese I p861/PDF868 and Hán WYG_011-24a; all 13 Yi/21 Ji and source grammar AFTER', () => {
    expect(source).toMatchObject({
      so: 68,
      maMucNguon: 'Q11:SECTION_68',
      tieuDeHan: '栽種',
      tenHan: '栽種',
      trangHanMoDau: '24a',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(source.maMucNguon)).toMatchObject({
      tieuDeHan: '栽種',
      trangHanMoDau: '24a',
      nenHan: hanyi,
      kyHan: hanji,
    });
    expect(QUY_TAC_TRONG_TROT).toHaveLength(34);
    for (const rule of QUY_TAC_TRONG_TROT) {
      expect(timChuHanChoRuleNguonQ11(source.maMucNguon, rule)).not.toBeNull();
      expect(rule.nguon).toHaveLength(2);
      expect(rule.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        tap: 1,
        trang: 861,
        tenGoc: '栽種',
        daXacMinh: true,
      });
      expect(rule.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '栽種',
        daXacMinh: true,
      });
      expect(rule.nguon[1]?.ghiChu).toContain('WYG_011-24a');
    }
    const proof = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_TRONG_TROT)!;
    expect(proof).toMatchObject({
      maMucNguon: 'Q11:SECTION_68',
      trangViet: 861,
      trangHanMoDau: '24a',
      chuHanNen: hanyi,
      chuHanKy: hanji,
      soMenhDeKyGoc: 21,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(proof.cacMenhDeNen[5]!.ketQuaDieuKien).toBe(unknown);
    expect(proof.cacMenhDeKy.at(-1)).toMatchObject({
      loai: 'THO_VUONG',
      chuHan: '土王用事後',
      ketQuaDieuKien: unknown,
    });
    expect(layDauHieuNguPhapHanMucQ11(source.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({ loai: 'SAU_THO_VUONG', phia: 'JI', chuHanNguon: '土王用事後' }),
    );
    expect(proof).not.toHaveProperty('ngayTot');
  });

  it('720 month×60 CanChi: 地火 is separately named Q4 month-Yếm position, 月建/土府 different names at Q4 Kiến; 母倉 negative-only or UNKNOWN; AFTER always UNKNOWN', () => {
    let yen = 0,
      fire = 0,
      kien = 0,
      at = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const facts = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_TRONG_TROT, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: facts,
        })!;
        const officer = tinhThapNhiTruc(month, day.chi);
        const k = (name: string) =>
          proof.cacMenhDeKy.find((x) => x.chuHan === name)!.ketQuaDieuKien;
        expect(k('月建')).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(k('土府')).toBe(truth(officer === ThapNhiTruc.KIEN));
        expect(k('月破')).toBe(
          truth(day.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
        );
        expect(k('平日')).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(k('死神')).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(k('死氣')).toBe(truth(officer === ThapNhiTruc.DINH));
        expect(k('地火')).toBe(k('月厭'));
        expect(k('乙日')).toBe(truth(day.can === ThienCan.AT));
        expect(proof.cacMenhDeNen[5]!.ketQuaDieuKien).toBe(
          proof.cacMenhDeNen[5]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
        );
        expect(proof.cacMenhDeNen[5]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(k('土王用事後')).toBe(unknown);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (k('地火') === 'KHOP_DIEU_KIEN') fire++;
        if (k('月厭') === 'KHOP_DIEU_KIEN') yen++;
        if (officer === ThapNhiTruc.KIEN) kien++;
        if (day.can === ThienCan.AT) at++;
      }
    expect(yen).toBe(60);
    expect(fire).toBe(60);
    expect(kien).toBe(60);
    expect(at).toBe(72);
  }, 45000);

  it('365 real dates have 67 bilingual Q11 source texts, but no §68 whole-day source proof due independent AFTER Thổ Vượng', () => {
    let during = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        b = bundle(d),
        r = row(b),
        proof = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(proof.cacMenhDeNen).toHaveLength(13);
      expect(proof.cacMenhDeKy).toHaveLength(21);
      expect(proof.cacMenhDeNen[5]!.ketQuaDieuKien).toBe(
        proof.cacMenhDeNen[5]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
      );
      expect(proof.cacMenhDeNen[5]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(proof.cacMenhDeKy[20]!.ketQuaDieuKien).toBe(unknown);
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      if (b.thoVuong.dangThoVuong) during++;
      else outside++;
    }
    expect(during).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 90000);

  it('36 changing-month Jie ×3 IANA zones: fixed 乙日 Kị readable, all month source Yi/Ji UNKNOWN', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const t of jie) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, t), z),
          b = bundle(d, z),
          proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(t);
        expect(proof.cacMenhDeNen.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(proof.cacMenhDeKy.slice(0, 19).every((x) => x.ketQuaDieuKien === unknown)).toBe(
          true,
        );
        expect(proof.cacMenhDeKy[19]!.ketQuaDieuKien).toBe(
          truth(lich.tinhCanChiNgay(d).can === ThienCan.AT),
        );
        expect(proof.cacMenhDeKy[20]!.ketQuaDieuKien).toBe(unknown);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 date↔sowing queries reuse SAME original certificate and exactly one factor pass per date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      dates,
      zone,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      source.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const proof = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const raw = both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(raw.chungNhanTronMenhDeNguon).toBe(proof);
      expect(proof.cacMenhDeNen[5]!.ketQuaDieuKien).toBe(
        proof.cacMenhDeNen[5]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
      );
      expect(proof.cacMenhDeNen[5]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(proof.cacMenhDeKy[20]!.ketQuaDieuKien).toBe(unknown);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 30000);

  it('fail closed on wrong Hán 24b, fake original Yi 母倉 or Ji AFTER, missing/duplicated 34 rules, invented whole-day verdict', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...source, tenHan: '假栽種' }, QUY_TAC_TRONG_TROT),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...source, trangHanMoDau: '24b' }, QUY_TAC_TRONG_TROT),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(source, QUY_TAC_TRONG_TROT.slice(0, -1))).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(source, [...QUY_TAC_TRONG_TROT, QUY_TAC_TRONG_TROT[0]!]),
    ).toThrow();
    const refs = structuredClone(QUY_TAC_TRONG_TROT);
    refs[0]!.nguon[1]!.ghiChu = 'WYG_011-24b false';
    expect(() => chungNhanTronMenhDeNguonQ11(source, refs)).toThrow();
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
        x.q11.theoMuc[67]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[5]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[67]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[20]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[67]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, lich)).toThrow();
    }
  });
});

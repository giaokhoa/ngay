import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_NAP_TAI } from '../activities/nap-tai-rules';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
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
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const sec = DANH_MUC_73_DUNG_SU_Q11[52]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const sourceRow = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[52]!;
const truth = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const YI = [
  '母倉',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '民日',
  '三合',
  '滿日',
  '收日',
  '六合',
  '五富',
  '天倉',
];
const JI = [
  '月破',
  '大耗',
  '平日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '大時',
  '天吏',
  '小耗',
  '四耗',
  '四廢',
  '四窮',
  '九空',
];
const JIE = [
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

/** Source-complete TEXT, not a day verdict: Q5 母倉/土王後 is intentionally unresolved. */
describe('D4 Q11 §53 納財 12 Yi/16 Ji bilingual text, 母倉 UNKNOWN until Q5 土王後 is locked', () => {
  it('pins complete Việt 857–858 / Hán WYG_011-20b..21a and original 12/16 rules without moving 收 to Ji', () => {
    expect(sec).toMatchObject({
      so: 53,
      maMucNguon: 'Q11:SECTION_53',
      tenHan: '納財',
      maVerticalHienTai: 'NAP_TAI',
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '納財',
      trangHanMoDau: '20b',
      nenHan: '宜母倉天願月恩四相時徳民日三合滿日收日六合五富天倉',
      kyHan: '忌月破大耗平日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮九空',
    });
    expect(QUY_TAC_NAP_TAI).toHaveLength(28);
    expect(kiemKeRuleNguonQ11(rules).theoMuc[52]!.maRuleChuaCoPhepDoc).toEqual([
      'NAP_TAI_NEN_MAU_THUONG',
    ]);
    expect(QUY_TAC_NAP_TAI.filter((x) => x.tacDong === TacDongDungSu.NEN)).toHaveLength(12);
    expect(QUY_TAC_NAP_TAI.filter((x) => x.tacDong === TacDongDungSu.KY)).toHaveLength(16);
    expect(
      QUY_TAC_NAP_TAI.some(
        (x) =>
          x.tacDong === TacDongDungSu.KY &&
          x.dieuKien.loai === 'TRUC' &&
          [ThapNhiTruc.THU, ThapNhiTruc.BE].includes(x.dieuKien.truc),
      ),
    ).toBe(false);
    expect(
      QUY_TAC_NAP_TAI.some(
        (x) =>
          x.tacDong === TacDongDungSu.KY &&
          x.dieuKien.loai === 'YEU_TO' &&
          x.dieuKien.ma === MaYeuTo.NGU_MO,
      ),
    ).toBe(false);
    expect(
      QUY_TAC_NAP_TAI.every(
        (x) => x.nguon.length === 2 && x.nguon.every((ref) => ref.quyen === 11 && ref.daXacMinh),
      ),
    ).toBe(true);
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_NAP_TAI)!;
    expect(cert).toMatchObject({ daKhoaVanBanHaiChungBan: true, duocKetLuanNgay: false });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(YI);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI);
    expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
  });

  it('720 12-month×60 CanChi cases: 27 Q11 leaves are decidable on stable dates; 母倉 Yi can be FALSE outside BOTH source sets, never TRUE', () => {
    let man = 0,
      thu = 0,
      unknown = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_NAP_TAI, {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const officer = tinhThapNhiTruc(month, pair.chi);
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
          cert.cacMenhDeNen[0]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
        );
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(cert.cacMenhDeNen[7]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.MAN));
        expect(cert.cacMenhDeNen[8]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.THU));
        expect(cert.cacMenhDeKy[2]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(
          [...cert.cacMenhDeNen.slice(1), ...cert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
          cert.cacMenhDeNen[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(cert.duocKetLuanNgay).toBe(false);
        if (officer === ThapNhiTruc.MAN) man++;
        if (officer === ThapNhiTruc.THU) thu++;
        if (cert.cacMenhDeNen[0]!.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU') unknown++;
      }
    expect(man).toBe(60);
    expect(thu).toBe(60);
    expect(unknown).toBe(270);
  }, 20000);

  it('365 real civil days keep a 32-section text inventory, Mau Thuong necessary-negative or UNKNOWN and never a Q10 verdict', () => {
    let stable = 0,
      jie = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = sourceRow(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(73);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(YI);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI);
      expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
        cert.cacMenhDeNen[0]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
      );
      expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
        [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
          (item) => item.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      );
      expect(cert.duocKetLuanNgay).toBe(false);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) jie++;
      else {
        stable++;
        expect(
          [...cert.cacMenhDeNen.slice(1), ...cert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
      }
    }
    expect(stable).toBeGreaterThan(300);
    expect(jie).toBeGreaterThan(0);
  }, 90000);

  it('12 month-change Jie × 3 IANA timezones: all source predicates are UNKNOWN for a whole civil day', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of JIE) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(day, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = sourceRow(b).chungNhanTronMenhDeNguon!;
        expect(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('rejects removed Ji, forged Mẫu Thương day proof, wrong Hán anchor and invented Bế/Ngũ Mộ source rule', () => {
    expect(() => chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_NAP_TAI.slice(1))).toThrow();
    const wrong = structuredClone(QUY_TAC_NAP_TAI);
    wrong[0]!.dieuKien = { loai: 'YEU_TO', ma: MaYeuTo.THIEN_DUC };
    expect(() => chungNhanTronMenhDeNguonQ11(sec, wrong)).toThrow();
    const fakeHan = structuredClone(QUY_TAC_NAP_TAI);
    fakeHan[0]!.nguon[1]!.ghiChu = 'WYG_011-21a (không có 20b)';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, fakeHan)).toThrow();
    const extra = structuredClone(QUY_TAC_NAP_TAI);
    Object.assign(extra[0]!, {
      nguon: [...extra[0]!.nguon, { ...extra[0]!.nguon[1]!, quyen: 10 }],
    });
    expect(() => chungNhanTronMenhDeNguonQ11(sec, extra)).toThrow();
  });

  it('29 two-way source queries share one certificate/factor pass and forged completion is caught', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      days,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(days.length);
    expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(days.length);
    for (let i = 0; i < days.length; i++) {
      const row = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(row.chungNhanTronMenhDeNguon).toBe(
        dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
      );
      expect(row.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
    const b = bundle('2026-11-29'),
      copy = structuredClone(b),
      pair = lich.tinhCanChiNgay('2026-11-29');
    copy.q11.theoMuc[52]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!.ketQuaDieuKien =
      'KHOP_DIEU_KIEN';
    const calculated = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, calculated, lich)).toThrow();
  }, 20000);
});

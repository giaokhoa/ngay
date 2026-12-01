import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM } from '../activities/chan-tha-gia-suc-gia-cam-rules';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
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
const sec = DANH_MUC_73_DUNG_SU_Q11[68]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[68]!;
const truth = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const YI = [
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
const JI = [
  '月破',
  '平日',
  '死神',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '大時',
  '天吏',
  '四廢',
  '五墓',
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
const TRIGRAM = [DiaChi.MAO, DiaChi.NGO, DiaChi.DAU, DiaChi.TY];

/** Full literal Q11 text is certified, NOT 13 Yi days: Q5 母倉 remains undocumented as a whole-day oracle. */
describe('D4 Q11 §69 牧養 13 Yi / 13 Ji with unresolved Q5 母倉 and directional-trigram Yi', () => {
  it('pins exact 13/13 original Hán/Viet; no new vertical and exactly 1 source-unread legacy rule', () => {
    expect(sec).toMatchObject({
      so: 69,
      maMucNguon: 'Q11:SECTION_69',
      tenHan: '牧養',
      maVerticalHienTai: 'CHAN_THA_GIA_SUC_GIA_CAM',
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '牧養',
      trangHanMoDau: '24b',
      nenHan: '宜天徳月徳天徳合月徳合天赦母倉天願月恩四相時徳民日開日五富',
      kyHan: '忌月破平日死神劫煞災煞月煞月刑月害月厭大時天吏四廢五墓',
    });
    expect(QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM).toHaveLength(26);
    expect(
      QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM.filter((x) => x.tacDong === TacDongDungSu.NEN),
    ).toHaveLength(13);
    expect(
      QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM.filter((x) => x.tacDong === TacDongDungSu.KY),
    ).toHaveLength(13);
    expect(
      QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM.every(
        (x) => x.nguon.length === 2 && x.nguon.every((ref) => ref.quyen === 11 && ref.daXacMinh),
      ),
    ).toBe(true);
    expect(kiemKeRuleNguonQ11(rules).theoMuc[68]!.maRuleChuaCoPhepDoc).toEqual([
      'CHAN_THA_GIA_SUC_GIA_CAM_NEN_06',
    ]);
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM)!;
    expect(cert).toMatchObject({ daKhoaVanBanHaiChungBan: true, duocKetLuanNgay: false });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(YI);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI);
    expect(cert.cacMenhDeNen[5]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
  });

  it('720 months × 60 CanChi: Q5 seasonal/巳午 union FALSE-only, two trigram Yi remain UNKNOWN in four months', () => {
    let eightMonths = 0,
      fourMonths = 0,
      kha = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM, {
          canChiNgay: pair,
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const officer = tinhThapNhiTruc(month, pair.chi);
        expect(cert.cacMenhDeNen[11]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.KHAI));
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(cert.cacMenhDeNen[5]!.ketQuaDieuKien).toBe(
          cert.cacMenhDeNen[5]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
        );
        expect(cert.cacMenhDeNen[5]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
        const unknown = cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU');
        const expectedUnknown = TRIGRAM.includes(month) ? ['天徳', '天徳合'] : [];
        if (cert.cacMenhDeNen[5]!.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU') {
          expectedUnknown.push('母倉');
        }
        expect(unknown.map((x) => x.chuHan)).toEqual(expectedUnknown);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(expectedUnknown.length === 0);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (TRIGRAM.includes(month)) fourMonths++;
        else eightMonths++;
        if (officer === ThapNhiTruc.KHAI) kha++;
      }
    expect(fourMonths).toBe(240);
    expect(eightMonths).toBe(480);
    expect(kha).toBe(60);
  }, 20000);

  it('365 2026 civil days contain exactly 33 certified original TEXT headings but never a Q11 §69 whole-day proof', () => {
    let stable = 0,
      jie = 0;
    for (let i = 0; i < 365; i++) {
      const b = bundle(congNgayDanSu('2026-01-01', i)),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(73);
      expect(cert.cacMenhDeNen).toHaveLength(13);
      expect(cert.cacMenhDeKy).toHaveLength(13);
      expect(cert.cacMenhDeNen[5]!.ketQuaDieuKien).toBe(
        cert.cacMenhDeNen[5]!.chiMuaNguonMauThuongQ5!.ketQuaMenhDeNenQ11,
      );
      expect(cert.cacMenhDeNen[5]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
        [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
          (item) => item.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      );
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) jie++;
      else {
        stable++;
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
      }
    }
    expect(stable).toBeGreaterThan(300);
    expect(jie).toBeGreaterThan(0);
  }, 90000);

  it('12 solar month transitions × 3 IANA zones stay UNKNOWN on entire civil days', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z),
          b = bundle(date, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = row(b).chungNhanTronMenhDeNguon!;
        expect(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('missing rule, altered source page, bogus Mẫu Thương alias and duplicate rule fail closed', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM.slice(1)),
    ).toThrow();
    const wrong = structuredClone(QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM);
    wrong[5]!.dieuKien = { loai: 'YEU_TO', ma: MaYeuTo.NGUYET_AN };
    expect(() => chungNhanTronMenhDeNguonQ11(sec, wrong)).toThrow();
    const fakeSource = structuredClone(QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM);
    fakeSource[5]!.nguon[1]!.ghiChu = 'Wrong source without 24b';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, fakeSource)).toThrow();
    const extra = [...QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM, QUY_TAC_CHAN_THA_GIA_SUC_GIA_CAM[0]!];
    expect(() => chungNhanTronMenhDeNguonQ11(sec, extra)).toThrow();
  });

  it('29 bidirectional queries share a single source certificate and reject forged full-source Yi', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      days,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(days.length);
    for (let i = 0; i < days.length; i++) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan;
      expect(dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert?.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
    const b = bundle('2026-11-29'),
      copy = structuredClone(b),
      pair = lich.tinhCanChiNgay('2026-11-29');
    copy.q11.theoMuc[68]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[5]!.ketQuaDieuKien =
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

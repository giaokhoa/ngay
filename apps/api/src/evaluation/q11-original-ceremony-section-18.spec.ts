import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_QUAN_DAI } from '../activities/quan-dai-rules';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { THAP_NHI_TRUC_THEO_THU_TU, ThapNhiTruc } from '../calendar/domain/twelve-officer';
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

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const sec = DANH_MUC_73_DUNG_SU_Q11[17]!;
const tz = 'Asia/Ho_Chi_Minh';
const book = (date: string, z = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (b: ReturnType<typeof book>) => b.q11.theoMuc[17]!;
const trueIf = (ok: boolean) => (ok ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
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
const ji = [
  '月破',
  '平日',
  '收日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月厭',
  '大時',
  '天吏',
  '四廢',
  '五墓',
  '丑日',
];

// Exact Q11 Hán source, not the Vietnamese-only extra Bế nhật.
describe('D4 Q11 §18 冠帶: full 1 Yi, 13 Ji, independent Q10 Sửu and explicit Việt/Hán Bế discrepancy', () => {
  it('pins exact Q11 source, preserves Vietnamese discrepancy, and NEVER invents an original 閉日 Ji', () => {
    expect(sec).toMatchObject({
      so: 18,
      maMucNguon: 'Q11:SECTION_18',
      tenHan: '冠帶',
      maVerticalHienTai: 'QUAN_DAI',
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '冠帶',
      trangHanMoDau: '11a',
      nenHan: '宜定日',
      kyHan: '忌月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢五墓丑日',
    });
    expect(QUY_TAC_QUAN_DAI).toHaveLength(14);
    expect(QUY_TAC_QUAN_DAI.filter((r) => r.tacDong === TacDongDungSu.NEN)).toHaveLength(1);
    expect(QUY_TAC_QUAN_DAI.filter((r) => r.tacDong === TacDongDungSu.KY)).toHaveLength(13);
    expect(
      QUY_TAC_QUAN_DAI.some(
        (r) => r.dieuKien.loai === 'TRUC' && r.dieuKien.truc === ThapNhiTruc.BE,
      ),
    ).toBe(false);
    expect(laySaiKhacNguonHan('Q11_QUAN_DAI_VIET_THEM_BE_NHAT')).toMatchObject({
      loai: 'VIET_HAN_NOI_DUNG',
      quyen: 11,
      muc: '冠帶',
    });
    const suu = QUY_TAC_QUAN_DAI.find((r) => r.ma === 'QUAN_DAI_KY_NGAY_SUU')!;
    expect(suu.dieuKien).toEqual({ loai: 'CHI_NGAY', chi: DiaChi.SUU });
    expect(suu.nguon).toHaveLength(3);
    expect(suu.nguon.filter((ref) => ref.quyen === 11)).toHaveLength(2);
    expect(suu.nguon[2]).toMatchObject({
      quyen: 10,
      muc: '百忌日',
      tenGoc: '丑日忌冠帶',
      daXacMinh: true,
    });
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_QUAN_DAI)!;
    expect(cert).toMatchObject({
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 13,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(['定日']);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×CanChi: Q4 Trực, fixed Sửu, monthly Q5/Q6/Q20 and 13 independent Ji are all decidable on stable days', () => {
    let yi = 0,
      suu = 0,
      otherJi = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_QUAN_DAI, {
          canChiNgay: day,
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(day.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const officer = THAP_NHI_TRUC_THEO_THU_TU[offset]!;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(trueIf(officer === ThapNhiTruc.DINH));
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(trueIf(officer === ThapNhiTruc.BINH));
        expect(cert.cacMenhDeKy[2]!.ketQuaDieuKien).toBe(trueIf(officer === ThapNhiTruc.THU));
        expect(cert.cacMenhDeKy[12]!.ketQuaDieuKien).toBe(trueIf(day.chi === DiaChi.SUU));
        expect(cert.cacMenhDeNen).toHaveLength(1);
        expect(cert.cacMenhDeKy).toHaveLength(13);
        expect(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
        if (officer === ThapNhiTruc.DINH) yi++;
        if (day.chi === DiaChi.SUU) suu++;
        if (cert.cacMenhDeKy.slice(3, 12).some((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN'))
          otherJi++;
      }
    }
    expect(yi).toBe(60);
    expect(suu).toBe(60);
    expect(otherJi).toBeGreaterThan(0);
  }, 20000);

  it('365 civil dates: same Q11 compiler and source witness, no day-selection verdict even on a Yi day', () => {
    let yi = 0,
      ky = 0,
      jieCount = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = book(date),
        r = row(b),
        cert = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(43);
      expect(r.soRuleChuaDuNguon).toBe(0);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      expect(cert.cacMenhDeKy[12]!.ketQuaDieuKien).toBe(
        trueIf(lich.tinhCanChiNgay(date).chi === DiaChi.SUU),
      );
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        jieCount++;
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      } else expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
      if (r.nenCoChungCu.length) yi++;
      if (r.kyCoChungCu.length) ky++;
    }
    expect(yi).toBeGreaterThan(0);
    expect(ky).toBeGreaterThan(0);
    expect(jieCount).toBeGreaterThan(0);
  }, 20000);

  it('36 month-changing Jie in 3 IANA zones: only literal 丑日 Ji retains a whole-civil-day truth value', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = book(date, zone),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(
          cert.cacMenhDeKy.slice(0, 12).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[12]!.ketQuaDieuKien).toBe(
          trueIf(lich.tinhCanChiNgay(date).chi === DiaChi.SUU),
        );
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    }
  }, 20000);

  it('fail-closed: missing/forged original Ji, invented Bế, or altered Q10 Sửu cross-reference', () => {
    const altered = structuredClone(QUY_TAC_QUAN_DAI);
    expect(() => chungNhanTronMenhDeNguonQ11(sec, altered.slice(1))).toThrow();
    const fakeBe = structuredClone(QUY_TAC_QUAN_DAI);
    fakeBe[0]!.dieuKien = { loai: 'TRUC', truc: ThapNhiTruc.BE };
    expect(() => chungNhanTronMenhDeNguonQ11(sec, fakeBe)).toThrow();
    const fakeQ10 = structuredClone(QUY_TAC_QUAN_DAI);
    fakeQ10[13]!.nguon[2]!.tenGoc = '丑日宜冠帶';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, fakeQ10)).toThrow();
    const fakeHan = structuredClone(QUY_TAC_QUAN_DAI);
    fakeHan[0]!.nguon[1]!.ghiChu = 'Hán chưa đọc';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, fakeHan)).toThrow();
  });

  it('date→item and item→date share one certificate and one factor pass, no Q10 full-day clearance', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((c: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(c));
    const dual = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(29);
    expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(29);
    for (let i = 0; i < dates.length; i++) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan;
      expect(dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert?.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
    const sample = book('2026-11-29'),
      tampered = structuredClone(sample),
      cc = lich.tinhCanChiNgay('2026-11-29');
    tampered.q11.theoMuc[17]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
    const yin = factors.tinh({
      chiThang: sample.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: cc.can,
      chiNgay: cc.chi,
      dangThoVuong: sample.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(tampered, cc, yin, lich)).toThrow();
  }, 20000);
});

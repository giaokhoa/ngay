import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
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
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { canhBaoNguPhapNguonQ11, layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const sec = DANH_MUC_73_DUNG_SU_Q11[65]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[65]!;
const YI = '雨水後立夏前執日危日收日';
const JI = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '生氣',
  '招搖',
  '咸池',
  '八風',
  '九坎',
  '往亡',
  '觸水龍',
];
const TRIGRAM = [DiaChi.MAO, DiaChi.NGO, DiaChi.DAU, DiaChi.TY];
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

describe('D4 Q11 §66 取魚: full bilingual source, seasonal-conjunctive Yi UNKNOWN, 生氣 Ji Q4 source predicate', () => {
  it('pins exact Hán WYG_011-23b / Việt p860: one inseparable 雨水後立夏前 AND 執/危/收 Yi clause, 12 Ji', () => {
    expect(sec).toMatchObject({
      so: 66,
      maMucNguon: 'Q11:SECTION_66',
      tenHan: '取魚',
      coVerticalHienTai: false,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '取魚',
      trangHanMoDau: '24a',
      nenHan: '宜雨水後立夏前執日危日收日',
      kyHan: '忌天徳月徳天徳合月徳合天赦生氣招搖咸池八風九坎往亡觸水龍',
    });
    const marks = layDauHieuNguPhapHanMucQ11(sec.maMucNguon)!.dauHieu;
    expect(canhBaoNguPhapNguonQ11(sec.maMucNguon)).toEqual(['KHOANG_TIET_KHI']);
    expect(marks).toEqual([
      expect.objectContaining({
        loai: 'KHOANG_TIET_KHI',
        phia: 'YI',
        chuHanNguon: '雨水後立夏前',
        viTri: 1,
      }),
    ]);
    const cert = chungNhanTronMenhDeNguonQ11(sec, [])!;
    expect(cert).toMatchObject({
      trangViet: 860,
      trangHanMoDau: '24a',
      daKhoaVanBanHaiChungBan: true,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual([YI]);
    expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI);
    expect(cert.cacMenhDeKy[5]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×CanChi cases: no false standalone Yi; 12 Ji have precise SOURCE booleans or explicitly UNKNOWN', () => {
    let trigram = 0,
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
        const cert = chungNhanTronMenhDeNguonQ11(sec, [], {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(['CHUA_DU_CHUNG_CU']);
        expect(cert.cacMenhDeKy[5]!.ketQuaDieuKien).toBe(
          tinhThapNhiTruc(month, pair.chi) === ThapNhiTruc.KHAI
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(
          cert.cacMenhDeKy.slice(6, 12).every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        expect(cert.cacMenhDeKy[3]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        expect(cert.cacMenhDeKy[4]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        if (TRIGRAM.includes(month)) {
          expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(cert.cacMenhDeKy[2]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          trigram++;
        } else {
          expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
          expect(cert.cacMenhDeKy[2]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
          other++;
        }
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    expect(trigram).toBe(240);
    expect(other).toBe(480);
  }, 20000);

  it('365 civil days: 35 text headings, original seasonal interval stays separate from conjunctive Yi; exactly one factor pass', () => {
    let inside = 0,
      outside = 0;
    for (let i = 0; i < 365; i++) {
      const b = bundle(congNgayDanSu('2026-01-01', i));
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(73);
      const cert = row(b).chungNhanTronMenhDeNguon!;
      expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
        b.phuDinhNghiMuaVuQ11.find((x) => x.maMucNguon === sec.maMucNguon)!.ketQuaToanMenhDe,
      );
      expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0) {
        expect(cert.cacMenhDeKy[5]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      } else {
        expect(cert.cacMenhDeKy[5]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      }
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
        [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
          (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      );
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row(b).daKhoaToanBoMucQ11).toBe(false);
      const seasonal = b.khoangTietNguonQ11.find((x) => x.maMucNguon === sec.maMucNguon)!;
      expect(seasonal.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
      if (seasonal.ketQuaKhoang === 'KHOP_DIEU_KIEN') inside++;
      if (seasonal.ketQuaKhoang === 'KHONG_KHOP_DIEU_KIEN') outside++;
    }
    expect(inside).toBeGreaterThan(0);
    expect(outside).toBeGreaterThan(0);
  }, 90000);

  it('36 month-changing Jie × 3 zones and exact Vũ Thủy/Lập Hạ boundaries never admit a full-day Yi', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(day, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = row(b).chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
          b.phuDinhNghiMuaVuQ11.find((x) => x.maMucNguon === sec.maMucNguon)!.ketQuaToanMenhDe,
        );
        expect(cert.cacMenhDeNen[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(
          cert.cacMenhDeKy.slice(0, 5).every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(cert.cacMenhDeKy[11]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        expect(cert.duocKetLuanNgay).toBe(false);
      }
      for (const x of [
        { year: 2026, term: TietKhi.VU_THUY },
        { year: 2026, term: TietKhi.LAP_HA },
      ]) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(x.year, x.term), zone),
          b = bundle(day, zone);
        expect(
          b.khoangTietNguonQ11.find((t) => t.maMucNguon === sec.maMucNguon)?.ketQuaKhoang,
        ).toBe('CHUA_DU_CHUNG_CU');
        // At a solar-term boundary the interval alone is UNKNOWN, but
        // an independent FALSE officer still refutes the whole AND clause.
        // No positive Yi is possible in either case.
        expect(row(b).chungNhanTronMenhDeNguon?.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
          b.phuDinhNghiMuaVuQ11.find((p) => p.maMucNguon === sec.maMucNguon)!.ketQuaToanMenhDe,
        );
        expect(row(b).chungNhanTronMenhDeNguon?.cacMenhDeNen[0]!.ketQuaDieuKien).not.toBe(
          'KHOP_DIEU_KIEN',
        );
      }
    }
  }, 20000);

  it('fail-closed for a forged source heading, fake vertical rule or accidentally treating a seasonal officer as an independent Yi', () => {
    const certified = chungNhanTronMenhDeNguonQ11(sec, [])!;
    expect(certified.cacMenhDeNen).toHaveLength(1);
    expect(() => chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假取魚' }, [])).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '23b' }, [])).toThrow();
    const borrowed = rules.layQuyTac(DANH_MUC_73_DUNG_SU_Q11[68]!.maVerticalHienTai!)[0]!;
    expect(() => chungNhanTronMenhDeNguonQ11(sec, [borrowed])).toThrow();
  });

  it('29 day↔work requests share a source certificate, season witness and one factor pass; forged source Yi fails integrity', () => {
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
      expect(cert?.cacMenhDeNen[0]?.ketQuaDieuKien).toBe(
        dual.theoNgay[i]!.chiTietPhuDinhNghiMuaVu.find((x) => x.maMucNguon === sec.maMucNguon)
          ?.ketQuaToanMenhDe,
      );
      expect(dual.theoViec!.khoangTietNguonTheoNgay[i]!.chungCu).toBe(
        dual.theoNgay[i]!.chiTietKhoangTietNguon.find((x) => x.maMucNguon === sec.maMucNguon),
      );
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
    const b = bundle('2026-11-29'),
      bad = structuredClone(b),
      pair = lich.tinhCanChiNgay('2026-11-29');
    bad.q11.theoMuc[65]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!.ketQuaDieuKien =
      'KHOP_DIEU_KIEN';
    const calculated = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(bad, pair, calculated, lich)).toThrow();
  }, 20000);
});

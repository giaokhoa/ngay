import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  layNguyenVanHanMucQ11,
  LOI_KET_CHUNG_HAN_Q11,
} from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

// Independent original-book month→day maps, NOT imported from code factor definitions:
// Q4 Việt p347 / WYG_004-47b: 正月戌逆行十二辰.
// Q6 Việt p547 / WYG_006-63b/64a: 四孟丑、四仲寅、四季子.
const YEM: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.TUAT,
  [DiaChi.MAO]: DiaChi.DAU,
  [DiaChi.THIN]: DiaChi.THAN,
  [DiaChi.TI]: DiaChi.MUI,
  [DiaChi.NGO]: DiaChi.NGO,
  [DiaChi.MUI]: DiaChi.TI,
  [DiaChi.THAN]: DiaChi.THIN,
  [DiaChi.DAU]: DiaChi.MAO,
  [DiaChi.TUAT]: DiaChi.DAN,
  [DiaChi.HOI]: DiaChi.SUU,
  [DiaChi.TY]: DiaChi.TY,
  [DiaChi.SUU]: DiaChi.HOI,
};
const QUY: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.SUU,
  [DiaChi.MAO]: DiaChi.DAN,
  [DiaChi.THIN]: DiaChi.TY,
  [DiaChi.TI]: DiaChi.SUU,
  [DiaChi.NGO]: DiaChi.DAN,
  [DiaChi.MUI]: DiaChi.TY,
  [DiaChi.THAN]: DiaChi.SUU,
  [DiaChi.DAU]: DiaChi.DAN,
  [DiaChi.TUAT]: DiaChi.TY,
  [DiaChi.HOI]: DiaChi.SUU,
  [DiaChi.TY]: DiaChi.DAN,
  [DiaChi.SUU]: DiaChi.TY,
};

const sec = DANH_MUC_73_DUNG_SU_Q11[29]!;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const source = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (b: ReturnType<typeof source>) => b.q11.theoMuc[29]!;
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

describe('D4 original §30 遠迴 Từ xa về: NO Yi and exactly 月厭 + 歸忌 Ji, one Q11 compiler', () => {
  it('locks exact whole Vietnamese p852/Hán WYG_011-15a plus final common 無宜日 scope', () => {
    expect(sec).toMatchObject({
      so: 30,
      maMucNguon: 'Q11:SECTION_30',
      tenHan: '遠迴',
      trangHanMoDau: '15a',
      coVerticalHienTai: false,
    });
    expect(sec.maVerticalHienTai).toBeUndefined();
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '遠迴',
      nenHan: null,
      kyHan: '忌月厭歸忌',
      trangHanMoDau: '15a',
    });
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('遠迴乘船渡水無宜日');
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('除所忌之外無日不宜也');
    expect(layDauHieuNguPhapHanMucQ11(sec.maMucNguon)?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'KHONG_CO_DONG_NEN_RIENG',
        phia: 'LOI_KET_CHUNG',
        chuHanNguon: '遠迴乘船渡水無宜日',
      }),
    );
    const x = chungNhanTronMenhDeNguonQ11(sec, [])!;
    expect(x).toMatchObject({
      maMucNguon: 'Q11:SECTION_30',
      tenHan: '遠迴',
      trangHanMoDau: '15a',
      trangViet: 852,
      chuHanNen: null,
      chuHanKy: '忌月厭歸忌',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 2,
      daKhoaVanBanHaiChungBan: true,
      duocKetLuanNgay: false,
    });
    expect(x.cacMenhDeKy).toEqual([
      {
        chuHan: '月厭',
        loai: 'YEU_TO',
        maYeuTo: MaYeuTo.NGUYET_YEM,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      },
      {
        chuHan: '歸忌',
        loai: 'YEU_TO',
        maYeuTo: MaYeuTo.QUY_KY,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      },
    ]);
    expect(x).not.toHaveProperty('ngayTot');
    for (const [code, volume, page, han] of [
      [MaYeuTo.NGUYET_YEM, 4, 347, '月厭'],
      [MaYeuTo.QUY_KY, 6, 547, '歸忌'],
    ] as const) {
      const detail = layDacTaYeuToThangDaKhoaQ11(code)!;
      expect(detail).toMatchObject({ quyen: volume, tenHan: han });
      expect(detail.danhMuc.filter((d) => d.ma === code)).toHaveLength(1);
      expect(detail.danhMuc.find((d) => d.ma === code)!.nguon).toEqual([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          quyen: volume,
          trang: page,
          tenGoc: han,
          daXacMinh: true,
        }),
        expect.objectContaining({
          loaiNguon: 'HAN_BAN',
          quyen: volume,
          tenGoc: han,
          daXacMinh: true,
        }),
      ]);
      if (code === MaYeuTo.QUY_KY) {
        expect(detail.danhMuc[0]!.nguon[1]?.ghiChu).toContain('WYG_006-63b/64a');
      }
    }
  });

  it('12 month branches × 60 Can Chi =720 independent Q4/Q6 calendar proofs; non-Ki does NOT become Yi', () => {
    let yemHits = 0,
      quyHits = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, [], {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay: day,
          yeuTo,
        })!;
        expect(cert.cacMenhDeNen).toEqual([]);
        expect(cert.cacMenhDeKy.map((c) => c.ketQuaDieuKien)).toEqual([
          day.chi === YEM[month] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          day.chi === QUY[month] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        ]);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cert.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        expect(cert.duocKetLuanNgay).toBe(false);
        if (day.chi === YEM[month]) yemHits++;
        if (day.chi === QUY[month]) quyHits++;
      }
    }
    expect(yemHits).toBe(60);
    expect(quyHits).toBe(60);
  }, 20000);

  it('365 real days: source-only §30 has whole original predicate proof but NO raw Ji/Yi and never Q10/date verdict', () => {
    let matches = 0,
      nonMatches = 0,
      unknown = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = source(date);
      const x = row(b);
      const cert = x.chungNhanTronMenhDeNguon!;
      expect(b.q11.theoMuc.filter((r) => r.chungNhanTronMenhDeNguon)).toHaveLength(70);
      expect(x.nenCoChungCu).toEqual([]);
      expect(x.kyCoChungCu).toEqual([]);
      expect(x.soRuleChuaDuNguon).toBe(0);
      expect(x.chungNhanTronMenhDeNguon?.cacMenhDeNen).toEqual([]);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b).not.toHaveProperty('ngayTot');
      expect(x.daKhoaToanBoMucQ11).toBe(false);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        unknown++;
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.cacMenhDeKy.every((y) => y.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
      } else {
        const month = b.q10.ngay.chiThangTaiGiuaNgay;
        const branch = lich.tinhCanChiNgay(date).chi;
        expect(cert.cacMenhDeKy.map((c) => c.ketQuaDieuKien)).toEqual([
          branch === YEM[month] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          branch === QUY[month] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        ]);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        if (cert.cacMenhDeKy.some((c) => c.ketQuaDieuKien === 'KHOP_DIEU_KIEN')) matches++;
        else nonMatches++;
      }
    }
    expect(matches).toBeGreaterThan(0);
    expect(nonMatches).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
  }, 90000);

  it('12 changing solar-term month boundaries × three IANA zones: both month-based Ji UNKNOWN for whole day', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = source(day, z);
        const x = row(b);
        const cert = x.chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeKy.every((p) => p.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(x.nenCoChungCu).toEqual([]);
        expect(x.kyCoChungCu).toEqual([]);
      }
    }
  }, 20000);

  it('date→section and section→date share the SAME §30 object, one factor pass/day and 5/73 stable predicates', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const compute = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const result = traChungCuHaiChieuQ11(
      days,
      zone,
      { lich, yeuTo: { tinh: compute }, quyTac: rules },
      'Q11:SECTION_30',
    );
    expect(compute).toHaveBeenCalledTimes(days.length);
    for (const [i, d] of result.theoNgay.entries()) {
      const chosen = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const sourceProof = d.mucDaKhoaTronNguonQ11.find((r) => r.maMucNguon === 'Q11:SECTION_30');
      if (sourceProof) {
        expect(sourceProof).toBe(chosen);
        expect(sourceProof.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(true);
      } else {
        expect(chosen.chungNhanTronMenhDeNguon?.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      }
      expect(chosen.nenCoChungCu).toEqual([]);
      expect(chosen.kyCoChungCu).toEqual([]);
      expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 20000);

  it('forged Q4/Q6 factor, changed source, extra rule, false certificate or fake day completion is blocked', () => {
    const month = DiaChi.DAN;
    const pair = { can: THIEN_CAN_THEO_THU_TU[0]!, chi: DiaChi.TUAT };
    const original = factors.tinh({
      chiThang: month,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: false,
    });
    const context = {
      chiThangTheoTiet: month,
      tietKhiDoiChiThangTrongNgay: [],
      canChiNgay: pair,
      yeuTo: original,
    };
    const cert = chungNhanTronMenhDeNguonQ11(sec, [], context)!;
    expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [], {
        ...context,
        yeuTo: original.filter((x) => x.ma !== MaYeuTo.NGUYET_YEM),
      }),
    ).toThrow(/Q11|Nguyệt Yếm|月厭/);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [], {
        ...context,
        yeuTo: [...original, ...original.filter((x) => x.ma === MaYeuTo.NGUYET_YEM)],
      }),
    ).toThrow(/trùng|Nguồn/);
    // Choose the Q6 hit itself (Dần month / Sửu day) before forging its
    // provenance; a day without 歸忌 cannot test a forged existing factor.
    const quyPair = { can: THIEN_CAN_THEO_THU_TU[1]!, chi: DiaChi.SUU };
    const quyFactors = factors.tinh({
      chiThang: month,
      canNgay: quyPair.can,
      chiNgay: quyPair.chi,
      dangThoVuong: false,
    });
    expect(quyFactors.some((x) => x.ma === MaYeuTo.QUY_KY)).toBe(true);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [], {
        ...context,
        canChiNgay: quyPair,
        yeuTo: quyFactors.map((x) => (x.ma === MaYeuTo.QUY_KY ? { ...x, nguon: [] } : x)),
      }),
    ).toThrow(/Q11|Nguồn|Quy Kị/);
    const b = source('2026-11-29');
    const canChi = lich.tinhCanChiNgay('2026-11-29');
    const input = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const altered = structuredClone(b);
    altered.q11.theoMuc[29]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[0]!.ketQuaDieuKien =
      'CHUA_DU_CHUNG_CU';
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(altered, canChi, input, lich)).toThrow(
      'Q11 có chứng nhận toàn mệnh đề giả',
    );
  });
});

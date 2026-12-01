import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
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
import { canhBaoNguPhapNguonQ11, layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapChungCuKhoangTietNguonQ11 } from './q11-seasonal-source-interval';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const source = DANH_MUC_73_DUNG_SU_Q11[62]!;
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const row = (value: ReturnType<typeof bundle>) => value.q11.theoMuc[62]!;
const yi = '立冬後立春前危日午日申日';
const ji = ['月建', '月破', '月厭', '生氣'];
const valueOf = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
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

describe('D4 Q11 §63 伐木: ONE winter-window conjunctive Yi and four source Ji', () => {
  it('pins exact Việt I p860/PDF867 + Hán WYG_011-23b; winter conjunctive Yi is NOT separate 危/午/申 permissions', () => {
    expect(source).toMatchObject({
      so: 63,
      maMucNguon: 'Q11:SECTION_63',
      tenHan: '伐木',
      coVerticalHienTai: false,
    });
    expect(layNguyenVanHanMucQ11(source.maMucNguon)).toMatchObject({
      trangHanMoDau: '23b',
      nenHan: '宜立冬後立春前危日午日申日',
      kyHan: '忌月建月破月厭生氣',
    });
    expect(canhBaoNguPhapNguonQ11(source.maMucNguon)).toEqual(['KHOANG_TIET_KHI']);
    expect(layDauHieuNguPhapHanMucQ11(source.maMucNguon)?.dauHieu).toEqual([
      expect.objectContaining({
        loai: 'KHOANG_TIET_KHI',
        phia: 'YI',
        chuHanNguon: '立冬後立春前',
        viTri: 1,
      }),
    ]);
    const proof = chungNhanTronMenhDeNguonQ11(source, [])!;
    expect(proof).toMatchObject({
      maMucNguon: source.maMucNguon,
      trangViet: 860,
      trangHanMoDau: '23b',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 4,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeNen.map((x) => x.chuHan)).toEqual([yi]);
    expect(proof.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(laySaiKhacNguonHan('Q11_CHAT_CAY_VIET_THIEU_NGUYET_YEM')).toMatchObject({
      quyen: 11,
      muc: '伐木',
      loai: 'VIET_HAN_NOI_DUNG',
    });
    expect(proof.cacMenhDeNen[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(proof.cacMenhDeKy[3]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(proof).not.toHaveProperty('ngayTot');
  });

  it('720 month×CanChi: 月建=Trực Kiến; 月破 opposite branch; 月厭 independent Q4; 生氣 Trực Khai source-known; whole Yi UNKNOWN', () => {
    let kien = 0,
      pha = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(source, [], {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        })!;
        const isKien = pair.chi === month;
        const isPha =
          DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12] === pair.chi;
        expect(proof.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(valueOf(isKien));
        expect(proof.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(valueOf(isPha));
        expect(proof.cacMenhDeKy[2]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
        expect(proof.cacMenhDeKy[3]!.ketQuaDieuKien).toBe(
          tinhThapNhiTruc(month, pair.chi) === ThapNhiTruc.KHAI
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(proof.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(['CHUA_DU_CHUNG_CU']);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (isKien) kien++;
        if (isPha) pha++;
      }
    }
    expect(kien).toBe(60);
    expect(pha).toBe(60);
  }, 20000);

  it('365 civil days: 37 bilingual source contracts, no Q10 day verdict, unchanged single factor pass', () => {
    let windowInside = 0,
      windowOutside = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        r = row(b),
        proof = r.chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(r.nenCoChungCu).toEqual([]);
      expect(r.kyCoChungCu).toEqual([]);
      expect(proof.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
        b.phuDinhNghiMuaVuQ11.find((x) => x.maMucNguon === source.maMucNguon)!.ketQuaToanMenhDe,
      );
      expect(proof.cacMenhDeNen[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0) {
        expect(proof.cacMenhDeKy[3]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      } else {
        expect(proof.cacMenhDeKy[3]!.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
      }
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(
        [...proof.cacMenhDeNen, ...proof.cacMenhDeKy].every(
          (item) => item.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
        ),
      );
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(r.daKhoaToanBoMucQ11).toBe(false);
      const seasonal = b.khoangTietNguonQ11.find((x) => x.maMucNguon === source.maMucNguon)!;
      if (seasonal.ketQuaKhoang === 'KHOP_DIEU_KIEN') windowInside++;
      if (seasonal.ketQuaKhoang === 'KHONG_KHOP_DIEU_KIEN') windowOutside++;
      expect(seasonal.ketQuaToanMenhDe).toBe('CHUA_DU_CHUNG_CU');
    }
    expect(windowInside).toBeGreaterThan(0);
    expect(windowOutside).toBeGreaterThan(0);
  }, 90000);

  it('all 12 Jie×3 IANA zones preserve UNKNOWN on day-spanning month-change; no false source day', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone),
          proof = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(proof.cacMenhDeNen[0]!.ketQuaDieuKien).toBe(
          b.phuDinhNghiMuaVuQ11.find((x) => x.maMucNguon === source.maMucNguon)!.ketQuaToanMenhDe,
        );
        expect(proof.cacMenhDeNen[0]!.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
        expect(proof.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
      }
  }, 20000);

  it('Lập Đông/Lập Xuân calendar boundary evidence cannot become the composite 伐木 Yi', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of [TietKhi.LAP_DONG, TietKhi.LAP_XUAN]) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const seasonal = lapChungCuKhoangTietNguonQ11(date, zone, lich).find(
          (x) => x.maMucNguon === source.maMucNguon,
        )!;
        expect(seasonal).toMatchObject({
          chuHanKhoang: '立冬後立春前',
          ketQuaKhoang: 'CHUA_DU_CHUNG_CU',
          ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU',
          duocKetLuanNgay: false,
        });
      }
    }
  }, 20000);

  it('29 bidirectional queries reuse exactly one factor pass per date, never recommend a date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const two = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      source.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(29);
    expect(two.theoViec!.chungNhanNguonQ11TheoNgay).toHaveLength(29);
    expect(two.theoViec!.ngayCoChungCuNenNguon).toEqual([]);
    expect(two.theoViec!.ngayCoChungCuKyNguon).toEqual([]);
    for (let i = 0; i < dates.length; i++) {
      const cert = two.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(two.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(cert);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(two.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('fail-closed on forged title, wrong WYG, fake rule, or fake whole-day assertion', () => {
    expect(() => chungNhanTronMenhDeNguonQ11({ ...source, tenHan: '假伐木' }, [])).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11({ ...source, trangHanMoDau: '24a' }, [])).toThrow();
    const wrongVertical = { ...source, coVerticalHienTai: true };
    expect(() => chungNhanTronMenhDeNguonQ11(wrongVertical, [])).toThrow();
    const b = bundle('2026-11-29'),
      pair = lich.tinhCanChiNgay('2026-11-29');
    const actual = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[62]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!.ketQuaDieuKien =
          'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        const condition = x.q11.theoMuc[62]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[3]!;
        condition.ketQuaDieuKien =
          condition.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? 'KHONG_KHOP_DIEU_KIEN' : 'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[62]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, actual, lich)).toThrow();
    }
  });
});

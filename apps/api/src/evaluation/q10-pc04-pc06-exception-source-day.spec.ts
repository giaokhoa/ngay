import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { MUC_Q11_KHOAN_06 } from './q10-annotation-priority-proof';
import { doiChieuPC04PC06NgoaiLeNguonTheoNgay } from './q10-pc04-pc06-exception-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (d: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, tz, calendar, factors, activities);
const matched = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const contracts = [
  [28, '進人口', 851, '14a', 7, 17],
  [31, '安牀', 852, '15a', 1, 14],
  [49, '經絡', 856, '19b', 5, 11],
  [50, '醞釀', 857, '20a', 4, 11],
  [51, '開市', 857, '20a', 6, 19],
  [52, '立劵交易', 857, '20b', 7, 19],
  [53, '納財', 857, '20b', 12, 16],
  [54, '開倉庫出貨財', 858, '21a', 5, 23],
] as const;

describe('Q10 PC04/05/06: virtue Ji exceptions and eight use scopes without a day ranking', () => {
  it('pins Hán WYG_010-73b/74a and Viet p835, no erasure on virtue or balance alone', () => {
    expect(
      DIEU_LE_PHO_CHU_Q10.slice(3, 6).map((x) => [x.so, x.trangViet, x.trangHan.join(',')]),
    ).toEqual([
      [4, 835, '73b'],
      [5, 835, '74a'],
      [6, 835, '74a'],
    ]);
    expect(DIEU_LE_PHO_CHU_Q10[3]?.nguyenVanHan).toBe(
      '凡吉足勝凶從宜不從忌者如遇徳猶忌之事則仍註忌',
    );
    expect(DIEU_LE_PHO_CHU_Q10[4]?.nguyenVanHan).toBe(
      '凡吉凶相抵不註宜亦不註忌者如遇徳猶忌之事則仍註忌',
    );
    expect(DIEU_LE_PHO_CHU_Q10[5]?.nguyenVanHan).toBe(
      '凡徳合赦願月恩四相時徳等日不註忌進人口安牀經絡醖釀開市立劵交易納財開倉庫出貨財如遇徳猶忌及從忌不從宜之日則仍註忌',
    );
    expect(MUC_Q11_KHOAN_06).toEqual(contracts.map((r) => 'Q11:SECTION_' + r[0]));
    const b = day('2026-11-29');
    const c = b.ngoaiLeGiuKyPC04PC06;
    expect(c.baKhoan).toMatchObject([
      {
        maKhoan: 'Q10:PHO_CHU_04',
        phepCanNguon: 'CAT_THANG_HUNG_THEO_NEN',
        ngoaiLe: 'GAP_DUC_VAN_KY_THI_GIU_KY',
        duocPhepBoChuKy: false,
      },
      {
        maKhoan: 'Q10:PHO_CHU_05',
        phepCanNguon: 'CAT_HUNG_CAN_BANG_KHONG_CHU',
        ngoaiLe: 'GAP_DUC_VAN_KY_THI_GIU_KY',
        duocPhepBoChuKy: false,
      },
      {
        maKhoan: 'Q10:PHO_CHU_06',
        nguonCatThan: '徳合赦願月恩四相時徳等日',
        chuHanQ10DungDiDanh: '醖釀',
        chuHanQ11DungDiDanh: '醞釀',
        ngoaiLe: ['GAP_DUC_VAN_KY_THI_GIU_KY', 'THEO_KY_KHONG_THEO_NEN_THI_GIU_KY'],
        tinhTrangCatThan: 'CHUA_CO_ORACLE_Q10_CAT_THAN_DU_DIEU_KIEN',
        duocPhepBoChuKy: false,
      },
    ]);
    expect(c.baKhoan[2].danhSachTamLa).toEqual(contracts.map((r) => 'Q11:SECTION_' + r[0]));
    expect(
      c.tamMucQ11.map((r) => [
        Number(r.maMucNguon.slice(-2)),
        r.tenHan,
        r.trangViet,
        r.trangHanMoDau,
        r.soNghiGoc,
        r.soKyGoc,
      ]),
    ).toEqual(contracts);
    expect(c).not.toHaveProperty('ngayTot');
    expect(c.duocKetLuanNgay).toBe(false);
  });

  it('720 month×60 CanChi: fixed Thân, Canh, Tân, Giáp Ji not lost among 8 source rows', () => {
    for (const chiThangTheoTiet of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: chiThangTheoTiet,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        for (const [n, , , , yi, ji] of contracts) {
          const source = DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
          const rules = source.coVerticalHienTai
            ? activities.layQuyTac(source.maVerticalHienTai!)
            : [];
          const cert = chungNhanTronMenhDeNguonQ11(source, rules, {
            chiThangTheoTiet,
            tietKhiDoiChiThangTrongNgay: [],
            canChiNgay,
            yeuTo,
          })!;
          expect(cert.cacMenhDeNen).toHaveLength(yi);
          expect(cert.cacMenhDeKy).toHaveLength(ji);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (n === 31)
            expect(cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(
              matched(canChiNgay.chi === DiaChi.THAN),
            );
          if (n === 49)
            expect(cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(
              matched(canChiNgay.can === ThienCan.CANH),
            );
          if (n === 50)
            expect(cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(
              matched(canChiNgay.can === ThienCan.TAN),
            );
          if (n === 54)
            expect(cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(
              matched(canChiNgay.can === ThienCan.GIAP),
            );
        }
      }
    }
  }, 90000);

  it('365 2026 dates: exception and source-only status never become Q10 annotated Ji', () => {
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i);
      const b = day(d);
      const c = b.ngoaiLeGiuKyPC04PC06;
      expect(c.ngayDanSu).toBe(d);
      expect(c.baKhoan.every((r) => !r.duocPhepBoChuKy)).toBe(true);
      expect(c.tamMucQ11).toHaveLength(8);
      for (const r of c.tamMucQ11) {
        expect(r.nghiNguon).toHaveLength(r.soNghiGoc);
        expect(r.kyNguon).toHaveLength(r.soKyGoc);
        expect(r.soKyDocDuoc).toBeLessThanOrEqual(r.soKyGoc);
      }
      expect(c.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie×3 IANA: fixed Can/Chi Ji stays readable, monthly Ji unknown; virtue exceptions remain', () => {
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
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(d, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const source = b.ngoaiLeGiuKyPC04PC06;
        const fixed = new Map([
          [31, '申日'],
          [49, '庚日'],
          [50, '辛日'],
          [54, '甲日'],
        ]);
        for (const row of source.tamMucQ11) {
          expect(row.kyNguon.some((r) => r.ketQua === 'CHUA_DU_CHUNG_CU')).toBe(true);
          const symbol = fixed.get(Number(row.maMucNguon.slice(-2)));
          if (symbol) {
            expect(row.kyNguon.at(-1)?.chuHan).toBe(symbol);
            expect(row.kyNguon.at(-1)?.ketQua).not.toBe('CHUA_DU_CHUNG_CU');
          }
        }
        expect(source.baKhoan.every((x) => x.duocPhepBoChuKy === false)).toBe(true);
      }
    }
  }, 90000);

  it('rejects forged §50 醞/醖 alias, exact pages, missing Ji, and fixed source stems', () => {
    const correct = day('2026-11-29');
    const mutate: Array<(b: typeof correct) => void> = [
      (b) => Object.assign(b.q11.theoMuc[49]!.chungNhanTronMenhDeNguon!, { tenHan: '醖釀' }),
      (b) => Object.assign(b.q11.theoMuc[48]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '20a' }),
      (b) => Object.assign(b.q11.theoMuc[53]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 22 }),
      (b) =>
        Object.assign(b.q11.theoMuc[30]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '酉日',
        }),
      (b) =>
        Object.assign(b.q11.theoMuc[52]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[0]!, {
          chuHan: '假星',
        }),
    ];
    for (const fn of mutate) {
      const b = structuredClone(correct);
      fn(b);
      expect(() => doiChieuPC04PC06NgoaiLeNguonTheoNgay(b)).toThrow('Q10 PC04/05/06');
    }
  });

  it('factor once, common fail-closed gate rejects fake balance/virtue Ji suppression', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      activities,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC04PC06NgoaiLeNguonTheoNgay(b)).toEqual(b.ngoaiLeGiuKyPC04PC06);
    expect(spy).toHaveBeenCalledTimes(1);
    const fake = structuredClone(b);
    Object.assign(fake.ngoaiLeGiuKyPC04PC06.baKhoan[2], {
      tinhTrangCatThan: 'CO_CAT',
      tinhTrangNgoaiLe: 'KHONG_DUC',
      duocPhepBoChuKy: true,
    });
    Object.assign(fake.ngoaiLeGiuKyPC04PC06, { duocKetLuanNgay: true });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, f)).toThrow('Q10 PC04/05/06 giả');
  });
});

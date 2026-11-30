import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_MAY_DO } from '../activities/may-do-rules';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const { DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU } = DiaChi;
const { GIAP, AT, BINH, DINH, MAU, KY, CANH, TAN, NHAM, QUY } = ThienCan;
const MONTHS = [DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU] as const;
const PHUC: readonly ThienCan[] = [GIAP, AT, MAU, BINH, DINH, KY, CANH, TAN, MAU, NHAM, QUY, KY];
const TAM_HOP: readonly (readonly DiaChi[])[] = [
  [NGO, TUAT],
  [MUI, HOI],
  [TY, THAN],
  [SUU, DAU],
  [DAN, TUAT],
  [MAO, HOI],
  [TY, THIN],
  [SUU, TI],
  [DAN, NGO],
  [MAO, MUI],
  [THIN, THAN],
  [TI, DAU],
];
const S = DANH_MUC_73_DUNG_SU_Q11[38]!;
const BASE = DANH_MUC_73_DUNG_SU_Q11[9]!;
const ID = 'Q11:SECTION_39';
const YI = '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日三合滿日開日復日';
const JI = '忌月破平日收日劫煞災煞月煞月刑月厭四廢';
const YI_NAMES = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '王日',
  '三合',
  '滿日',
  '開日',
  '復日',
];
const JI_NAMES = ['月破', '平日', '收日', '劫煞', '災煞', '月煞', '月刑', '月厭', '四廢'];
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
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
const tr = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
function oracle(
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  base: NonNullable<ReturnType<typeof chungNhanTronMenhDeNguonQ11>>,
  boundary: boolean,
) {
  const idx = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const off = tinhThapNhiTruc(month, day.chi),
    u = 'CHUA_DU_CHUNG_CU';
  const o = (x: ThapNhiTruc) => (boundary ? u : tr(off === x));
  const yi = [
    ...base.cacMenhDeNen.slice(0, 10).map((x) => x.ketQuaDieuKien),
    boundary ? u : tr(TAM_HOP[idx]!.includes(day.chi)),
    o(ThapNhiTruc.MAN),
    o(ThapNhiTruc.KHAI),
    boundary ? u : tr(PHUC[idx] === day.can),
  ];
  const ji = [
    ...base.cacMenhDeKy.slice(0, 3).map((x) => x.ketQuaDieuKien),
    ...base.cacMenhDeKy.slice(5, 9).map((x) => x.ketQuaDieuKien),
    base.cacMenhDeKy[9]!.ketQuaDieuKien,
    base.cacMenhDeKy[12]!.ketQuaDieuKien,
  ];
  return { yi, ji, complete: !boundary && ![MAO, NGO, DAU, TY].includes(month) };
}
describe('Q11 §39 裁製(裁衣同/): 14 Yi, 9 Ji, existing production MAY_DO vertical', () => {
  it('pins direct Vietnamese p854/PDF861 and WYG_011-17a original parenthetical heading', () => {
    expect(S).toMatchObject({
      so: 39,
      maMucNguon: ID,
      tieuDeHan: '裁製(裁衣同/)',
      tenHan: '裁製',
      trangHanMoDau: '17a',
      coVerticalHienTai: true,
      maVerticalHienTai: 'MAY_DO',
    });
    expect(layNguyenVanHanMucQ11(ID)).toMatchObject({
      tieuDeHan: '裁製(裁衣同/)',
      trangHanMoDau: '17a',
      nenHan: YI,
      kyHan: JI,
    });
    expect(QUY_TAC_MAY_DO.filter((x) => x.tacDong === TacDongDungSu.NEN)).toHaveLength(14);
    expect(QUY_TAC_MAY_DO.filter((x) => x.tacDong === TacDongDungSu.KY)).toHaveLength(9);
    expect(QUY_TAC_MAY_DO).toHaveLength(23);
    expect(
      QUY_TAC_MAY_DO.every(
        (x) =>
          x.nguon.length === 2 &&
          x.nguon.some(
            (r) =>
              r.loaiNguon === 'BAN_VIET' &&
              r.tap === 1 &&
              r.quyen === 11 &&
              r.trang === 854 &&
              r.tenGoc === '裁製' &&
              r.daXacMinh,
          ) &&
          x.nguon.some(
            (r) =>
              r.loaiNguon === 'HAN_BAN' &&
              r.quyen === 11 &&
              r.tenGoc === '裁製' &&
              r.muc === '裁製(裁衣同/)' &&
              r.ghiChu?.includes('WYG_011-17a') &&
              r.daXacMinh,
          ),
      ),
    ).toBe(true);
    const cert = chungNhanTronMenhDeNguonQ11(S, QUY_TAC_MAY_DO)!;
    expect(cert).toMatchObject({
      maMucNguon: ID,
      tenHan: '裁製',
      trangHanMoDau: '17a',
      trangViet: 854,
      chuHanNen: YI,
      chuHanKy: JI,
      soMenhDeKyGoc: 9,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(YI_NAMES);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(JI_NAMES);
    const spec = layDacTaNguonQ5MoRong(MaYeuTo.PHUC_NHAT)!;
    expect(spec).toMatchObject({
      ma: MaYeuTo.PHUC_NHAT,
      tenHan: '復日',
      phuongPhap: 'CAN_NGAY_THEO_CHI_THANG',
    });
    expect(spec.dinhNghia.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 464, tenGoc: '復日' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '復日' }),
    ]);
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...S, tenHan: S.tieuDeHan }, QUY_TAC_MAY_DO),
    ).toThrow(/Q11/);
    expect(() => chungNhanTronMenhDeNguonQ11(S, QUY_TAC_MAY_DO.slice(1))).toThrow(/Q11/);
  });
  it('720 month×CanChi checks original 14 Yi / 9 Ji against §10 plus independent Q5 復日 table', () => {
    let all = 0,
      directional = 0,
      phuc = 0,
      tamHop = 0;
    for (const month of MONTHS)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo,
        };
        const base = chungNhanTronMenhDeNguonQ11(BASE, [], ctx)!;
        const c = chungNhanTronMenhDeNguonQ11(S, QUY_TAC_MAY_DO, ctx)!;
        const exp = oracle(month, day, base, false);
        expect(c.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(c.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(c.daKhoaToanBoMucQ11TrongNgay).toBe(exp.complete);
        expect(c.duocKetLuanNgay).toBe(false);
        expect(c.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toHaveLength(
          exp.complete ? 0 : 2,
        );
        if (exp.complete) all++;
        else directional++;
        if (exp.yi[13] === 'KHOP_DIEU_KIEN') phuc++;
        if (exp.yi[10] === 'KHOP_DIEU_KIEN') tamHop++;
      }
    expect(all).toBe(480);
    expect(directional).toBe(240);
    expect(phuc).toBe(72);
    expect(tamHop).toBe(120);
  }, 20000);
  it('365 real 2026 dates retain original raw production traces and never choose day', () => {
    let full = 0,
      partial = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(50);
      const month = b.q10.ngay.chiThangTaiGiuaNgay,
        pair = lich.tinhCanChiNgay(date);
      const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const source = factors.tinh({
        chiThang: month,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      const base = chungNhanTronMenhDeNguonQ11(BASE, [], {
        chiThangTheoTiet: month,
        canChiNgay: pair,
        tietKhiDoiChiThangTrongNgay: b.q10.ngay.tietKhiDoiChiThangTrongNgay,
        yeuTo: source,
      })!;
      const cert = b.q11.theoMuc[38]!.chungNhanTronMenhDeNguon!;
      const exp = oracle(month, pair, base, changing);
      expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
      expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(exp.complete);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(b.q11.theoMuc[38]!.soRuleChuaDuNguon).toBe(0);
      expect(b.q11.theoMuc[38]!.daKhoaToanBoMucQ11).toBe(false);
      if (exp.complete) full++;
      else partial++;
    }
    expect(full).toBeGreaterThan(0);
    expect(partial).toBeGreaterThan(0);
  }, 20000);
  it('36 changing Jie × 3 IANA zones keep ALL 14 Yi and 9 Ji UNKNOWN', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = b.q11.theoMuc[38]!.chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen).toHaveLength(14);
        expect(cert.cacMenhDeKy).toHaveLength(9);
        expect(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
          ),
        ).toBe(true);
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 20000);
  it('29 date↔activity queries use same cert and exactly one factor pass per date', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      ID,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, item] of dual.theoNgay.entries()) {
      const row = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(row.chungNhanTronMenhDeNguon).toBe(
        dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan,
      );
      expect(row.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(item.ngayDanSu);
    }
  }, 20000);
  it('forged original Yi/Ji, fixed source name or full-day verdict fail closed', () => {
    const b = bundle('2026-11-29'),
      pair = lich.tinhCanChiNgay('2026-11-29');
    const source = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const attack of [
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[38]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天徳';
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[38]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[13]!.ketQuaDieuKien =
          'CHUA_DU_CHUNG_CU';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[38]!.chungNhanTronMenhDeNguon!, { cacMenhDeKy: [] });
      },
      (x: ReturnType<typeof bundle>) => {
        x.q11.theoMuc[38]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[38]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const fake = structuredClone(b);
      attack(fake);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, source, lich)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });
});

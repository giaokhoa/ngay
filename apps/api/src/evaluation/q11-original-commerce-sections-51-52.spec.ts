import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_KHAI_TRUONG } from '../activities/khai-truong-rules';
import { QUY_TAC_LAP_KHE_UOC_GIAO_DICH } from '../activities/lap-khe-uoc-giao-dich-rules';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layDacTaNguonQ5MoRong } from '../factors/q5-extended-source-proof';
import { layDacTaYeuToTrucDaKhoaQ11 } from '../factors/q11-officer-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import type { ChungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const { TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI } = DiaChi;
const { NHAM, AT, MAU, TAN } = ThienCan;
const MONTHS = [DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU] as const;
const NGU_PHU: readonly DiaChi[] = [HOI, DAN, TI, THAN, HOI, DAN, TI, THAN, HOI, DAN, TI, THAN];
const TU_HAO: Readonly<Record<Mua, readonly [ThienCan, DiaChi]>> = {
  [Mua.XUAN]: [NHAM, TY],
  [Mua.HA]: [AT, MAO],
  [Mua.THU]: [MAU, NGO],
  [Mua.DONG]: [TAN, DAU],
};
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
const SOURCES = [
  {
    n: 51,
    id: 'Q11:SECTION_51',
    han: '開市',
    page: '20a',
    viet: 857,
    yi: '宜天願民日滿日成日開日五富',
    ji: '忌月破大耗平日收日閉日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空',
    namesYi: ['天願', '民日', '滿日', '成日', '開日', '五富'],
    namesJi: [
      '月破',
      '大耗',
      '平日',
      '收日',
      '閉日',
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
      '五墓',
      '九空',
    ],
    rules: QUY_TAC_KHAI_TRUONG,
  },
  {
    n: 52,
    id: 'Q11:SECTION_52',
    han: '立劵交易',
    page: '20b',
    viet: 857,
    yi: '宜天願民日三合滿日六合五富五合',
    ji: '忌月破大耗平日收日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮五墓九空五離',
    namesYi: ['天願', '民日', '三合', '滿日', '六合', '五富', '五合'],
    namesJi: [
      '月破',
      '大耗',
      '平日',
      '收日',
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
      '五墓',
      '九空',
      '五離',
    ],
    rules: QUY_TAC_LAP_KHE_UOC_GIAO_DICH,
  },
] as const;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, activities);
const truth = (matched: boolean) => (matched ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
function expected(
  section: (typeof SOURCES)[number],
  month: DiaChi,
  day: { can: ThienCan; chi: DiaChi },
  base: ChungNhanTronMenhDeNguonQ11,
  changing: boolean,
) {
  const chiIndex = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  const officer = tinhThapNhiTruc(month, day.chi);
  const season = tinhMuaTheoChiThang(month),
    fourHao = TU_HAO[season];
  const inherited = new Map(
    [...base.cacMenhDeNen, ...base.cacMenhDeKy].map((x) => [x.chuHan, x.ketQuaDieuKien]),
  );
  function value(han: string) {
    if (han === '大耗') return changing ? unknown : truth(officer === ThapNhiTruc.PHA);
    if (han === '小耗') return changing ? unknown : truth(officer === ThapNhiTruc.CHAP);
    if (han === '四耗')
      return changing ? unknown : truth(day.can === fourHao[0] && day.chi === fourHao[1]);
    if (han === '五富') return changing ? unknown : truth(day.chi === NGU_PHU[chiIndex]);
    if (han === '五合') return truth(day.chi === DAN || day.chi === MAO);
    if (han === '五離') return truth(day.chi === THAN || day.chi === DAU);
    if (han === '成日') return changing ? unknown : truth(officer === ThapNhiTruc.THANH);
    if (han === '開日') return changing ? unknown : truth(officer === ThapNhiTruc.KHAI);
    if (han === '收日') return changing ? unknown : truth(officer === ThapNhiTruc.THU);
    const inheritedStatus = inherited.get(han);
    if (!inheritedStatus) throw new Error('Không có nguồn §28 cho ' + han);
    return inheritedStatus;
  }
  return {
    yi: section.namesYi.map(value),
    ji: section.namesJi.map(value),
  };
}
describe('Q11 D4 §§51/52 commerce: original production vertical rules without a second day engine', () => {
  it('pins Vietnamese p857 and Hán WYG_011-20a/20b, exactly 6/7 Yi + 19 Ji', () => {
    for (const h of SOURCES) {
      const section = DANH_MUC_73_DUNG_SU_Q11[h.n - 1]!;
      expect(section).toMatchObject({
        so: h.n,
        maMucNguon: h.id,
        tenHan: h.han,
        tieuDeHan: h.han,
        trangHanMoDau: h.page,
        coVerticalHienTai: true,
      });
      expect(layNguyenVanHanMucQ11(h.id)).toMatchObject({
        tieuDeHan: h.han,
        trangHanMoDau: h.page,
        nenHan: h.yi,
        kyHan: h.ji,
      });
      expect(h.rules.filter((x) => x.tacDong === TacDongDungSu.NEN)).toHaveLength(h.namesYi.length);
      expect(h.rules.filter((x) => x.tacDong === TacDongDungSu.KY)).toHaveLength(19);
      expect(h.rules).toHaveLength(h.namesYi.length + 19);
      expect(
        h.rules.every(
          (r) =>
            r.nguon.length === 2 &&
            r.nguon.some(
              (ref) =>
                ref.loaiNguon === 'BAN_VIET' &&
                ref.quyen === 11 &&
                ref.trang === h.viet &&
                ref.daXacMinh,
            ) &&
            r.nguon.some(
              (ref) =>
                ref.loaiNguon === 'HAN_BAN' &&
                ref.quyen === 11 &&
                ref.ghiChu?.includes('WYG_011-' + h.page) &&
                ref.daXacMinh,
            ),
        ),
      ).toBe(true);
      const cert = chungNhanTronMenhDeNguonQ11(section, h.rules)!;
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.han,
        trangHanMoDau: h.page,
        trangViet: h.viet,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: 19,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(h.namesYi);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(h.namesJi);
    }
    for (const [code, han, page, officer] of [
      [MaYeuTo.DAI_HAO, '大耗', 321, ThapNhiTruc.PHA],
      [MaYeuTo.TIEU_HAO, '小耗', 319, ThapNhiTruc.CHAP],
    ] as const) {
      const src = layDacTaYeuToTrucDaKhoaQ11(code)!;
      const original = src.danhMuc.find((x) => x.ma === code)!;
      expect(src).toMatchObject({ quyen: 4, tenHan: han });
      expect(original.viTri).toEqual([{ truc: officer }]);
      expect(original.nguon).toEqual([
        expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 4, trang: page, tenGoc: han }),
        expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 4, tenGoc: han }),
      ]);
    }
    const four = layDacTaNguonQ5MoRong(MaYeuTo.TU_HAO)!;
    expect(four).toMatchObject({ tenHan: '四耗', phuongPhap: 'CAN_CHI_THEO_MUA' });
    expect(four.dinhNghia.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 436, tenGoc: '四耗' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '四耗' }),
    ]);
  });
  it('720 month×CanChi contrasts both 25/26 named Yi/Ji against existing §28 source oracle plus independent Q4/Q5/Q6', () => {
    let cases = 0,
      large = 0,
      small = 0,
      four = 0,
      rich = 0,
      fixedYi = 0,
      fixedJi = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const fromService = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: fromService,
        };
        const base = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[27]!, [], ctx)!;
        expect(base.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        for (const h of SOURCES) {
          const cert = chungNhanTronMenhDeNguonQ11(
            DANH_MUC_73_DUNG_SU_Q11[h.n - 1]!,
            h.rules,
            ctx,
          )!;
          const exp = expected(h, month, day, base, false);
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
          expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
          expect(cert.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
          expect(cert.duocKetLuanNgay).toBe(false);
          if (h.n === 51) {
            if (exp.ji[1] === 'KHOP_DIEU_KIEN') large++;
            if (exp.ji[13] === 'KHOP_DIEU_KIEN') small++;
            if (exp.ji[14] === 'KHOP_DIEU_KIEN') four++;
            if (exp.yi[5] === 'KHOP_DIEU_KIEN') rich++;
          } else {
            if (exp.yi[6] === 'KHOP_DIEU_KIEN') fixedYi++;
            if (exp.ji[18] === 'KHOP_DIEU_KIEN') fixedJi++;
          }
        }
        cases++;
      }
    }
    expect(cases).toBe(720);
    expect(large).toBe(60);
    expect(small).toBe(60);
    expect(four).toBe(12);
    expect(rich).toBe(60);
    expect(fixedYi).toBe(120);
    expect(fixedJi).toBe(120);
  }, 20000);
  it('365 civil 2026 dates: production raw rule witnesses equal complete source proof on stable days', () => {
    let stable = 0,
      boundaries = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const day = bundle(date);
      expect(day.soLanTinhYeuToNgay).toBe(1);
      expect(day.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(44);
      const month = day.q10.ngay.chiThangTaiGiuaNgay;
      const pair = lich.tinhCanChiNgay(date);
      const boundary = day.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const serviceFactors = factors.tinh({
        chiThang: month,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: day.thoVuong.dangThoVuong,
      });
      const base = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[27]!, [], {
        chiThangTheoTiet: month,
        canChiNgay: pair,
        tietKhiDoiChiThangTrongNgay: day.q10.ngay.tietKhiDoiChiThangTrongNgay,
        yeuTo: serviceFactors,
      })!;
      for (const h of SOURCES) {
        const row = day.q11.theoMuc[h.n - 1]!,
          cert = row.chungNhanTronMenhDeNguon!;
        const exp = expected(h, month, pair, base, boundary);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!boundary);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(row.soRuleChuaDuNguon).toBe(0);
        expect(row.nenCoChungCu.every((x) => x.tacDong === TacDongDungSu.NEN)).toBe(true);
        expect(row.kyCoChungCu.every((x) => x.tacDong === TacDongDungSu.KY)).toBe(true);
        expect(row.daKhoaToanBoMucQ11).toBe(false);
      }
      if (boundary) boundaries++;
      else stable++;
    }
    expect(stable).toBeGreaterThan(320);
    expect(boundaries).toBeGreaterThan(0);
  }, 20000);
  it('36 changing Jie × 3 IANA zones: §51 all UNKNOWN, §52 fixed 五合/五離 remain exact', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const day = lich.tinhCanChiNgay(date);
        for (const h of SOURCES) {
          const cert = b.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!;
          expect(cert.cacMenhDeNen).toHaveLength(h.namesYi.length);
          expect(cert.cacMenhDeKy).toHaveLength(19);
          const fixedYi = h.n === 52 ? cert.cacMenhDeNen[6] : null;
          const fixedJi = h.n === 52 ? cert.cacMenhDeKy[18] : null;
          if (h.n === 52) {
            expect(fixedYi?.ketQuaDieuKien).toBe(truth(day.chi === DAN || day.chi === MAO));
            expect(fixedJi?.ketQuaDieuKien).toBe(truth(day.chi === THAN || day.chi === DAU));
            expect(cert.cacMenhDeNen.slice(0, 6).every((x) => x.ketQuaDieuKien === unknown)).toBe(
              true,
            );
            expect(cert.cacMenhDeKy.slice(0, 18).every((x) => x.ketQuaDieuKien === unknown)).toBe(
              true,
            );
          } else {
            expect(
              [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
                (x) => x.ketQuaDieuKien === unknown,
              ),
            ).toBe(true);
          }
          expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 20000);
  it('29 bidirectional date/activity searches reuse one source object and a single factor pass', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const h of SOURCES) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const dual = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac: activities },
        h.id,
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
    }
  }, 20000);
  it('source consistency rejects forged original Hán/Yi/Ji, tampered fixed Yi, and fake date verdicts', () => {
    const stable = bundle('2026-11-29');
    const day = lich.tinhCanChiNgay('2026-11-29');
    const serviceFactors = factors.tinh({
      chiThang: stable.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: day.can,
      chiNgay: day.chi,
      dangThoVuong: stable.thoVuong.dangThoVuong,
    });
    for (const h of SOURCES) {
      const attacks = [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天願';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[13]!.ketQuaDieuKien =
            unknown;
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!, { cacMenhDeKy: [] });
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!.daKhoaToanBoMucQ11TrongNgay = false;
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!, {
            duocKetLuanNgay: true,
          });
        },
      ];
      if (h.n === 52)
        attacks.push((x) => {
          x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[6]!.ketQuaDieuKien =
            unknown;
        });
      for (const attack of attacks) {
        const fake = structuredClone(stable);
        attack(fake);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, day, serviceFactors, lich)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả',
        );
      }
    }
  });
});

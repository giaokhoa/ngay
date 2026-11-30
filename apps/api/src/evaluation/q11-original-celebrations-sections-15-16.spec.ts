import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_KHANH_THUONG } from '../activities/khanh-thuong-rules';
import { QUY_TAC_YEN_HOI } from '../activities/yen-hoi-rules';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DINH_NGHIA_THIEN_AN } from '../factors/fixed-seasonal-factor-definitions';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import type { ChungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const { DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU } = DiaChi;
const MONTHS = [DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU] as const;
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
const YI15 = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天恩',
  '天赦',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '王日',
  '三合',
  '福徳',
  '天喜',
  '開日',
] as const;
const JI15 = [
  '月破',
  '平日',
  '收日',
  '閉日',
  '劫煞',
  '災煞',
  '月煞',
  '月刑',
  '月害',
  '月厭',
  '四廢',
  '五離',
] as const;
const cases = [
  {
    n: 15,
    id: 'Q11:SECTION_15',
    title: '慶賜賞賀',
    name: '慶賜賞賀',
    han: '10a',
    yi: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日三合福徳天喜開日',
    ji: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離',
    yiNames: YI15,
    jiNames: JI15,
    rules: QUY_TAC_KHANH_THUONG,
  },
  {
    n: 16,
    id: 'Q11:SECTION_16',
    title: '宴會(㑹親友同/)',
    name: '宴會',
    han: '10b',
    yi: '宜天徳月徳天徳合月徳合天恩天赦天願月恩四相時徳王日民日三合福徳天喜開日六合五合',
    ji: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
    yiNames: [...YI15.slice(0, 11), '民日', ...YI15.slice(11), '六合', '五合'],
    jiNames: [...JI15, '酉日'],
    rules: QUY_TAC_YEN_HOI,
  },
] as const;
const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);
const truth = (value: boolean) => (value ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
function oracle(
  section: (typeof cases)[number],
  pair: { can: ThienCan; chi: DiaChi },
  chief: ChungNhanTronMenhDeNguonQ11,
  civilians: ChungNhanTronMenhDeNguonQ11,
  memorial: ChungNhanTronMenhDeNguonQ11,
) {
  const c = chief.cacMenhDeNen,
    ji = chief.cacMenhDeKy;
  const gr = DINH_NGHIA_THIEN_AN.canChiNgay.some((x) => x.can === pair.can && x.chi === pair.chi);
  const yi15 = [
    ...c.slice(0, 4).map((x) => x.ketQuaDieuKien),
    truth(gr),
    ...c.slice(4, 10).map((x) => x.ketQuaDieuKien),
    civilians.cacMenhDeNen[2]!.ketQuaDieuKien,
    memorial.cacMenhDeNen[7]!.ketQuaDieuKien,
    c[12]!.ketQuaDieuKien,
    c[13]!.ketQuaDieuKien,
  ];
  const ji15 = [
    ...ji.slice(0, 3).map((x) => x.ketQuaDieuKien),
    ji[4]!.ketQuaDieuKien,
    ...ji.slice(5, 9).map((x) => x.ketQuaDieuKien),
    civilians.cacMenhDeKy[8]!.ketQuaDieuKien,
    ji[9]!.ketQuaDieuKien,
    ji[12]!.ketQuaDieuKien,
    truth(pair.chi === THAN || pair.chi === DAU),
  ];
  return section.n === 15
    ? { yi: yi15, ji: ji15 }
    : {
        yi: [
          ...yi15.slice(0, 11),
          civilians.cacMenhDeNen[1]!.ketQuaDieuKien,
          ...yi15.slice(11),
          civilians.cacMenhDeNen[5]!.ketQuaDieuKien,
          truth(pair.chi === DAN || pair.chi === MAO),
        ],
        ji: [...ji15, truth(pair.chi === DAU)],
      };
}
describe('Q11 §§15/16 original celebration/banquet 15/18 Yi, 12/13 Ji; Q10 PC10 source-only', () => {
  it('pins exact Vietnamese p848 and Hán 10a/10b with authentic parenthetical', () => {
    for (const h of cases) {
      const section = DANH_MUC_73_DUNG_SU_Q11[h.n - 1]!;
      expect(section).toMatchObject({
        so: h.n,
        maMucNguon: h.id,
        tieuDeHan: h.title,
        tenHan: h.name,
        trangHanMoDau: h.han,
        coVerticalHienTai: true,
      });
      expect(layNguyenVanHanMucQ11(h.id)).toMatchObject({
        tieuDeHan: h.title,
        nenHan: h.yi,
        kyHan: h.ji,
        trangHanMoDau: h.han,
      });
      expect(h.rules.filter((x) => x.tacDong === TacDongDungSu.NEN)).toHaveLength(h.yiNames.length);
      expect(h.rules.filter((x) => x.tacDong === TacDongDungSu.KY)).toHaveLength(h.jiNames.length);
      expect(h.rules).toHaveLength(h.yiNames.length + h.jiNames.length);
      expect(
        h.rules.every(
          (x) =>
            x.nguon.length === 2 &&
            x.nguon.some(
              (r) =>
                r.loaiNguon === 'BAN_VIET' &&
                r.tap === 1 &&
                r.quyen === 11 &&
                r.trang === 848 &&
                r.daXacMinh &&
                r.tenGoc === h.name,
            ) &&
            x.nguon.some(
              (r) =>
                r.loaiNguon === 'HAN_BAN' &&
                r.quyen === 11 &&
                r.daXacMinh &&
                r.tenGoc === h.name &&
                r.ghiChu?.includes('WYG_011-' + h.han) &&
                (h.n === 15 || r.muc === h.title),
            ),
        ),
      ).toBe(true);
      const cert = chungNhanTronMenhDeNguonQ11(section, h.rules)!;
      expect(cert).toMatchObject({
        maMucNguon: h.id,
        tenHan: h.name,
        trangHanMoDau: h.han,
        trangViet: 848,
        chuHanNen: h.yi,
        chuHanKy: h.ji,
        soMenhDeKyGoc: h.jiNames.length,
        daKhoaVanBanHaiChungBan: true,
        daKhoaToanBoMucQ11TrongNgay: false,
        duocKetLuanNgay: false,
      });
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(h.yiNames);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(h.jiNames);
    }
    expect(DINH_NGHIA_THIEN_AN.nguon).toEqual([
      expect.objectContaining({ loaiNguon: 'BAN_VIET', quyen: 5, trang: 404, tenGoc: '天恩' }),
      expect.objectContaining({ loaiNguon: 'HAN_BAN', quyen: 5, tenGoc: '天恩' }),
    ]);
  });
  it('720 Chi month×60 CanChi: two original headings match independent Q5/Q6, Q4 positions and fixed day branches', () => {
    let stable = 0,
      trigram = 0,
      grace = 0,
      wuhe = 0,
      wuli = 0,
      jiYou = 0;
    for (const month of MONTHS) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const source = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: source,
        };
        const chief = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[9]!, [], ctx)!;
        const civilians = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[27]!, [], ctx)!;
        const memorial = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[3]!, [], ctx)!;
        const noTrigram = ![MAO, NGO, DAU, TY].includes(month);
        for (const h of cases) {
          const cert = chungNhanTronMenhDeNguonQ11(
            DANH_MUC_73_DUNG_SU_Q11[h.n - 1]!,
            h.rules,
            ctx,
          )!;
          const exp = oracle(h, pair, chief, civilians, memorial);
          expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
          expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(noTrigram);
          expect(
            cert.cacMenhDeNen.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU'),
          ).toHaveLength(noTrigram ? 0 : 2);
          expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')).toBe(true);
          expect(cert.duocKetLuanNgay).toBe(false);
          if (h.n === 15 && exp.yi[4] === 'KHOP_DIEU_KIEN') grace++;
          if (h.n === 16) {
            if (exp.yi[17] === 'KHOP_DIEU_KIEN') wuhe++;
            if (exp.ji[11] === 'KHOP_DIEU_KIEN') wuli++;
            if (exp.ji[12] === 'KHOP_DIEU_KIEN') jiYou++;
          }
        }
        if (noTrigram) stable++;
        else trigram++;
      }
    }
    expect(stable).toBe(480);
    expect(trigram).toBe(240);
    expect(grace).toBeGreaterThan(0);
    expect(wuhe).toBe(120);
    expect(wuli).toBe(120);
    expect(jiYou).toBe(60);
  }, 20000);
  it('365 real 2026 dates: one factor pass, inherited Q10 PC10 remains only source linkage', () => {
    let full = 0,
      partial = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon)).toHaveLength(45);
      const month = b.q10.ngay.chiThangTaiGiuaNgay;
      const pair = lich.tinhCanChiNgay(date);
      const source = factors.tinh({
        chiThang: month,
        canNgay: pair.can,
        chiNgay: pair.chi,
        dangThoVuong: b.thoVuong.dangThoVuong,
      });
      const ctx = {
        chiThangTheoTiet: month,
        canChiNgay: pair,
        tietKhiDoiChiThangTrongNgay: b.q10.ngay.tietKhiDoiChiThangTrongNgay,
        yeuTo: source,
      };
      const chief = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[9]!, [], ctx)!;
      const civ = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[27]!, [], ctx)!;
      const mem = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[3]!, [], ctx)!;
      const complete =
        b.q10.ngay.tietKhiDoiChiThangTrongNgay.length === 0 && ![MAO, NGO, DAU, TY].includes(month);
      for (const h of cases) {
        const row = b.q11.theoMuc[h.n - 1]!,
          cert = row.chungNhanTronMenhDeNguon!;
        const exp = oracle(h, pair, chief, civ, mem);
        expect(cert.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual(exp.yi);
        expect(cert.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual(exp.ji);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(complete);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(row.soRuleChuaDuNguon).toBe(0);
        expect(row.daKhoaToanBoMucQ11).toBe(false);
      }
      if (complete) full++;
      else partial++;
    }
    expect(full).toBeGreaterThan(0);
    expect(partial).toBeGreaterThan(0);
  }, 20000);
  it('12 changing Jie×3 IANA zones: only fixed TianEn, WuLi, WuHe, literal 酉日 are true/false', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const pair = lich.tinhCanChiNgay(date);
        for (const h of cases) {
          const cert = b.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!;
          const fixedYi = h.n === 15 ? [4] : [4, 17];
          const fixedJi = h.n === 15 ? [11] : [11, 12];
          expect(cert.cacMenhDeNen).toHaveLength(h.yiNames.length);
          expect(cert.cacMenhDeKy).toHaveLength(h.jiNames.length);
          expect(
            cert.cacMenhDeNen.every((x, i) =>
              fixedYi.includes(i)
                ? x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'
                : x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
            ),
          ).toBe(true);
          expect(
            cert.cacMenhDeKy.every((x, i) =>
              fixedJi.includes(i)
                ? x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'
                : x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
            ),
          ).toBe(true);
          expect(cert.cacMenhDeKy[11]?.ketQuaDieuKien).toBe(
            truth(pair.chi === THAN || pair.chi === DAU),
          );
          if (h.n === 16) {
            expect(cert.cacMenhDeNen[17]?.ketQuaDieuKien).toBe(
              truth(pair.chi === DAN || pair.chi === MAO),
            );
            expect(cert.cacMenhDeKy[12]?.ketQuaDieuKien).toBe(truth(pair.chi === DAU));
          }
          expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 20000);
  it('29 dual-query days share exact source certificate with one factor pass, no Q10 conclusion', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    for (const h of cases) {
      const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const dual = traChungCuHaiChieuQ11(
        dates,
        tz,
        { lich, yeuTo: { tinh: spy }, quyTac: rules },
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
  it('source consistency rejects tampered long Hán scope, fixed day Ji, source completeness or Q10 verdict', () => {
    const b = bundle('2026-11-29'),
      pair = lich.tinhCanChiNgay('2026-11-29');
    const source = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const h of cases) {
      const attacks = [
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!.chuHanNen = '宜天徳月徳';
        },
        (x: ReturnType<typeof bundle>) => {
          x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[11]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        },
        (x: ReturnType<typeof bundle>) => {
          Object.assign(x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!, { cacMenhDeNen: [] });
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
      if (h.n === 16)
        attacks.push((x) => {
          x.q11.theoMuc[h.n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[12]!.ketQuaDieuKien =
            'CHUA_DU_CHUNG_CU';
        });
      for (const attack of attacks) {
        const copy = structuredClone(b);
        attack(copy);
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, source, lich)).toThrow(
          'Q11 có chứng nhận toàn mệnh đề giả',
        );
      }
    }
  });
});

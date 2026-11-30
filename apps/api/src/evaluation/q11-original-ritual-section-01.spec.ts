import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_TE_TU } from '../activities/te-tu-rules';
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
import { MaYeuTo } from '../factors/domain/factor-code';
import { laySaiKhacNguonHan } from '../sources/han-source-discrepancies';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { sourceRuleQ11DaKhoa } from './q11-native-fact-witness';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { kiemKeRuleNguonQ11 } from './q11-source-coverage-audit';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const section = DANH_MUC_73_DUNG_SU_Q11[0]!;
const bundle = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[0]!;
const truth = (x: boolean) => (x ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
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
const yi = [
  '天徳',
  '月徳',
  '天徳合',
  '月徳合',
  '天赦',
  '天願',
  '月恩',
  '四相',
  '時徳',
  '天巫',
  '開日',
  '普護',
  '福生',
  '聖心',
  '益後',
  '續世',
];
const ji = ['天狗', '寅日'];
const qiSourceRows: Readonly<
  Record<
    MaYeuTo.PHO_HO | MaYeuTo.PHUC_SINH | MaYeuTo.THANH_TAM | MaYeuTo.ICH_HAU | MaYeuTo.TUC_THE,
    readonly DiaChi[]
  >
> = {
  [MaYeuTo.PHO_HO]: [
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.THAN,
    DiaChi.DAN,
    DiaChi.DAU,
    DiaChi.MAO,
    DiaChi.TUAT,
    DiaChi.THIN,
    DiaChi.HOI,
    DiaChi.TI,
    DiaChi.TY,
    DiaChi.NGO,
  ],
  [MaYeuTo.PHUC_SINH]: [
    DiaChi.DAN,
    DiaChi.THAN,
    DiaChi.DAU,
    DiaChi.MAO,
    DiaChi.TUAT,
    DiaChi.THIN,
    DiaChi.HOI,
    DiaChi.TI,
    DiaChi.TY,
    DiaChi.NGO,
    DiaChi.SUU,
    DiaChi.MUI,
  ],
  [MaYeuTo.THANH_TAM]: [
    DiaChi.THIN,
    DiaChi.TUAT,
    DiaChi.HOI,
    DiaChi.TI,
    DiaChi.TY,
    DiaChi.NGO,
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.THAN,
    DiaChi.MAO,
    DiaChi.DAU,
  ],
  [MaYeuTo.ICH_HAU]: [
    DiaChi.TI,
    DiaChi.HOI,
    DiaChi.TY,
    DiaChi.NGO,
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.THAN,
    DiaChi.MAO,
    DiaChi.DAU,
    DiaChi.THIN,
    DiaChi.TUAT,
  ],
  [MaYeuTo.TUC_THE]: [
    DiaChi.NGO,
    DiaChi.TY,
    DiaChi.SUU,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.THAN,
    DiaChi.MAO,
    DiaChi.DAU,
    DiaChi.THIN,
    DiaChi.TUAT,
    DiaChi.TI,
    DiaChi.HOI,
  ],
};
const q6Indices: Readonly<Record<keyof typeof qiSourceRows, string>> = {
  [MaYeuTo.PHO_HO]: '普護',
  [MaYeuTo.PHUC_SINH]: '福生',
  [MaYeuTo.THANH_TAM]: '聖心',
  [MaYeuTo.ICH_HAU]: '益後',
  [MaYeuTo.TUC_THE]: '續世',
};

describe('D4 Q11 §01 祭祀 Cúng tế: 16 Yi, 2 Ji; 福生 Hán-only Q11+Q6 and Q4 天狗 申月戌日', () => {
  it('original Hán WYG_011-6a is 16 Yi/2 Ji; Việt I p844/PDF851 omits 福生 Yi: NEVER fabricate Vietnamese ref', () => {
    expect(section).toMatchObject({
      so: 1,
      maMucNguon: 'Q11:SECTION_01',
      tenHan: '祭祀',
      trangHanMoDau: '6a',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(section.maMucNguon)).toMatchObject({
      tieuDeHan: '祭祀',
      trangHanMoDau: '6a',
      nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳天巫開日普護福生聖心益後續世',
      kyHan: '忌天狗寅日',
    });
    expect(laySaiKhacNguonHan('Q11_TE_TU_VIET_THIEU_PHUC_SINH')).toMatchObject({
      quyen: 11,
      muc: '祭祀',
      loai: 'VIET_HAN_NOI_DUNG',
      anchorHan: 'KR3g0051_WYG_011-6a',
    });
    expect(QUY_TAC_TE_TU.filter((x) => x.tacDong === 'NEN')).toHaveLength(16);
    expect(QUY_TAC_TE_TU.filter((x) => x.tacDong === 'KY')).toHaveLength(2);
    const phuc = QUY_TAC_TE_TU.find((x) => x.ma === 'TE_TU_NEN_PHUC_SINH')!;
    expect(phuc.nguon).toHaveLength(2);
    expect(phuc.nguon.map((x) => x.loaiNguon)).toEqual(['HAN_BAN', 'HAN_BAN']);
    expect(phuc.nguon.map((x) => x.quyen)).toEqual([11, 6]);
    expect(phuc.nguon[0]?.ghiChu).toContain('WYG_011-6a');
    expect(phuc.nguon[1]?.ghiChu).toContain('WYG_006-40b..41a');
    expect(sourceRuleQ11DaKhoa(phuc.nguon, '祭祀')).toBe(true);
    for (const rule of QUY_TAC_TE_TU) {
      expect(timChuHanChoRuleNguonQ11(section.maMucNguon, rule)).not.toBeNull();
      expect(sourceRuleQ11DaKhoa(rule.nguon, '祭祀')).toBe(true);
      if (rule.ma !== 'TE_TU_NEN_PHUC_SINH') {
        expect(rule.nguon.map((x) => x.loaiNguon)).toContain('BAN_VIET');
        expect(rule.nguon.map((x) => x.loaiNguon)).toContain('HAN_BAN');
      }
    }
    const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TE_TU)!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_01',
      trangViet: 844,
      trangHanMoDau: '6a',
      soMenhDeKyGoc: 2,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('720 month×60 CanChi Q4 天巫=Trực Mãn; Q4 天狗 occurs ONLY 申-month 戌-day; five Q6 spirits tested against INDEPENDENT source tables', () => {
    let tianwu = 0,
      tiangou = 0,
      dan = 0,
      complete = 0,
      conditional = 0;
    const q6Seen = new Map<string, number>();
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const ys = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TE_TU, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: ys,
        })!;
        const at = (name: string, side: 'nen' | 'ky' = 'nen') =>
          (side === 'nen' ? cert.cacMenhDeNen : cert.cacMenhDeKy).find((x) => x.chuHan === name)!
            .ketQuaDieuKien;
        expect(at('天巫')).toBe(truth(tinhThapNhiTruc(month, day.chi) === ThapNhiTruc.MAN));
        expect(at('天狗', 'ky')).toBe(truth(month === DiaChi.THAN && day.chi === DiaChi.TUAT));
        expect(at('寅日', 'ky')).toBe(truth(day.chi === DiaChi.DAN));
        const mi = DIA_CHI_THEO_THU_TU.indexOf(month);
        for (const [code, table] of Object.entries(qiSourceRows)) {
          const han = q6Indices[code as keyof typeof qiSourceRows];
          expect(at(han)).toBe(truth(table[mi] === day.chi));
          if (table[mi] === day.chi) q6Seen.set(code, (q6Seen.get(code) ?? 0) + 1);
        }
        if (tinhThapNhiTruc(month, day.chi) === ThapNhiTruc.MAN) tianwu++;
        if (month === DiaChi.THAN && day.chi === DiaChi.TUAT) tiangou++;
        if (day.chi === DiaChi.DAN) dan++;
        if (cert.daKhoaToanBoMucQ11TrongNgay) complete++;
        else conditional++;
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    expect(complete).toBe(480); // 8 of 12 original Q5 trigram-months decidable
    expect(conditional).toBe(240); // 4 trigram-months fail-closed UNKNOWN
    expect(tianwu).toBe(60);
    expect(tiangou).toBe(5);
    expect(dan).toBe(60);
    expect(Array.from(q6Seen.values())).toEqual([60, 60, 60, 60, 60]);
  }, 45000);

  it('365 real 2026 civil days: original 60 source certificates, 8 non-trigram months read whole Q11, still Q10 no day conclusion', () => {
    let sourceComplete = 0,
      sourceUnknown = 0,
      thienCauMatch = 0,
      phucSinhMatch = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        cert = row(b).chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(67);
      expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
      expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
      expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(
        truth(lich.tinhCanChiNgay(date).chi === DiaChi.DAN),
      );
      expect(cert.duocKetLuanNgay).toBe(false);
      if (cert.daKhoaToanBoMucQ11TrongNgay) sourceComplete++;
      else sourceUnknown++;
      if (cert.cacMenhDeKy[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') thienCauMatch++;
      if (cert.cacMenhDeNen[12]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') phucSinhMatch++;
    }
    expect(sourceComplete).toBeGreaterThan(0);
    expect(sourceUnknown).toBeGreaterThan(0);
    expect(thienCauMatch).toBeGreaterThan(0);
    expect(phucSinhMatch).toBeGreaterThan(0);
  }, 60000);

  it('36 changing-month Jie ×3 zones: monthly Yi and 天狗 UNKNOWN, day branch 寅日 remains Q11 fixed Ji', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const day = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z),
          b = bundle(day, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const cert = row(b).chungNhanTronMenhDeNguon!;
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(unknown);
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(
          truth(lich.tinhCanChiNgay(day).chi === DiaChi.DAN),
        );
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 bidirectional date↔activity searches share source certificate and exactly one factors pass/day, never a chosen day', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const dual = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac: rules },
      section.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(dual.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(dates.length);
    for (let i = 0; i < dates.length; i++) {
      const cert = dual.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const original = dual.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(original.chungNhanTronMenhDeNguon).toBe(cert);
      expect(cert.cacMenhDeNen).toHaveLength(16);
      expect(cert.cacMenhDeKy).toHaveLength(2);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(dual.theoViec!.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 30000);

  it('fail closed on forged/duplicated Hán-only 福生, invented Việt provenance, source pages, missing rule or Q10 full-day verdict', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, tenHan: '假祭祀' }, QUY_TAC_TE_TU),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...section, trangHanMoDau: '6b' }, QUY_TAC_TE_TU),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(section, QUY_TAC_TE_TU.slice(0, -1))).toThrow();
    const fakeH = structuredClone(QUY_TAC_TE_TU);
    fakeH.find((x) => x.ma === 'TE_TU_NEN_PHUC_SINH')!.nguon[1]!.ghiChu = 'fake Q6 source';
    expect(() => chungNhanTronMenhDeNguonQ11(section, fakeH)).toThrow();
    const fakeV = structuredClone(QUY_TAC_TE_TU);
    const phuc = fakeV.find((x) => x.ma === 'TE_TU_NEN_PHUC_SINH')!;
    Object.assign(phuc, {
      nguon: [
        ...phuc.nguon,
        {
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 11,
          trang: 844,
          muc: 'Cúng tế',
          tenGoc: '祭祀',
          daXacMinh: true,
        },
      ],
    });
    expect(() => chungNhanTronMenhDeNguonQ11(section, fakeV)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = lich.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        const leaf = x.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[12]!;
        leaf.ketQuaDieuKien =
          leaf.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? 'CHUA_DU_CHUNG_CU' : 'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        const cert = x.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!;
        Object.assign(cert, { daKhoaToanBoMucQ11TrongNgay: !cert.daKhoaToanBoMucQ11TrongNgay });
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, lich)).toThrow();
    }
  });

  it('audit the legacy 765 code rules unchanged; only genuine original Q11 Hán-only Phúc Sinh gains source admissibility', () => {
    const audit = kiemKeRuleNguonQ11(rules);
    expect(audit.soRuleTongTrongCode).toBe(765);
    expect(audit.soRuleDaKhoaNguonQ11TrongCode).toBe(698);
    expect(audit.soRuleDaCoPhepDocDieuKien).toBe(688);
    expect(audit.soRuleKhongThuocNguonQ11).toBe(67);
    expect(audit.soRuleChuaCoPhepDocDieuKien).toBe(10);
  });
});

import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { QUY_TAC_CUOI_HOI } from '../activities/cuoi-hoi-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { nguonBatTuongQ4ChuaDuPhepNoiNen } from '../factors/q4-bat-tuong-12-original-han-months';
import { layDacTaCanChiQ5DaKhoaQ11 } from '../factors/q5-source-can-chi-proof';
import { layDacTaTapCanChiTheoChiThangQ11 } from '../factors/q4-monthly-can-chi-set-source-proof';
import { layDacTaYeuToThangDaKhoaQ11 } from '../factors/q11-monthly-verified-registry';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const sec = DANH_MUC_73_DUNG_SU_Q11[26]!;
const bundle = (d: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, z, calendar, factors, rules);
const row = (b: ReturnType<typeof bundle>) => b.q11.theoMuc[26]!;
const truth = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const unknown = 'CHUA_DU_CHUNG_CU';
const yi = ['天徳', '月徳', '天徳合', '月徳合', '天赦', '天願', '三合', '天喜', '六合', '不將'];
const ji = [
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
  '厭對',
  '大時',
  '天吏',
  '四廢',
  '四忌',
  '四窮',
  '五墓',
  '往亡',
  '八專',
  '亥日',
];
const hanyi = '宜天徳月徳天徳合月徳合天赦天願三合天喜六合不將';
const hanji = '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭厭對大時天吏四廢四忌四窮五墓往亡八專亥日';
const jue = [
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

describe('D4 Q11 §27 嫁娶 wedding: 10 Yi/20 Ji, original Q4 陰陽不將 and independent 厭對', () => {
  it('pins original Hán Q11 WYG_011-14a and Việt I p851/PDF858, exact 10 Yi/20 Ji; 十亥日 fixed Ji', () => {
    expect(sec).toMatchObject({
      so: 27,
      maMucNguon: 'Q11:SECTION_27',
      tenHan: '嫁娶',
      tieuDeHan: '嫁娶',
      trangHanMoDau: '14a',
      coVerticalHienTai: true,
    });
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      tieuDeHan: '嫁娶',
      trangHanMoDau: '14a',
      nenHan: hanyi,
      kyHan: hanji,
    });
    expect(QUY_TAC_CUOI_HOI).toHaveLength(30);
    for (const r of QUY_TAC_CUOI_HOI) {
      expect(timChuHanChoRuleNguonQ11(sec.maMucNguon, r)).not.toBeNull();
      expect(r.nguon).toHaveLength(2);
      expect(r.nguon[0]).toMatchObject({
        loaiNguon: 'BAN_VIET',
        quyen: 11,
        tap: 1,
        trang: 851,
        tenGoc: '嫁娶',
        daXacMinh: true,
      });
      expect(r.nguon[1]).toMatchObject({
        loaiNguon: 'HAN_BAN',
        quyen: 11,
        tenGoc: '嫁娶',
        daXacMinh: true,
      });
      expect(r.nguon[1]?.ghiChu).toContain('WYG_011-14a');
    }
    const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CUOI_HOI)!;
    expect(cert).toMatchObject({
      maMucNguon: 'Q11:SECTION_27',
      trangHanMoDau: '14a',
      trangViet: 851,
      chuHanNen: hanyi,
      chuHanKy: hanji,
      soMenhDeKyGoc: 20,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toEqual(yi);
    expect(cert.cacMenhDeKy.map((x) => x.chuHan)).toEqual(ji);
    expect(cert.cacMenhDeKy[19]).toMatchObject({
      loai: 'CHI_NGAY',
      chi: DiaChi.HOI,
      chuHan: '亥日',
    });
    expect(cert).not.toHaveProperty('ngayTot');
  });

  it('Q4 不將 is 陰陽不將 set of exact CanChi, NOT a monthly day-branch star; 厭對 is distinct from 月厭 by Q4 original p353', () => {
    const six = layDacTaTapCanChiTheoChiThangQ11(MaYeuTo.BAT_TUONG)!;
    const aversion = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.YEM_DOI)!;
    const moon = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.NGUYET_YEM)!;
    expect(six).toMatchObject({
      quyen: 4,
      tenHan: '陰陽不將',
      phuongPhap: 'TAP_CAN_CHI_THEO_CHI_THANG',
    });
    expect(six.dinhNghia.nguon).toHaveLength(2);
    expect(six.dinhNghia.nguon).toContainEqual(
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        quyen: 4,
        trang: 356,
        tenGoc: '陰陽不將',
        daXacMinh: true,
      }),
    );
    expect(Object.keys(six.dinhNghia.tapCanChiNgayTheoChiThang)).toHaveLength(12);
    expect(six.dinhNghia.tapCanChiNgayTheoChiThang[DiaChi.THIN]).toContainEqual({
      can: 'AT',
      chi: 'DAU',
    });
    expect(aversion).toMatchObject({ quyen: 4, tenHan: '厭對' });
    expect(moon).toMatchObject({ quyen: 4, tenHan: '月厭' });
    expect(aversion.danhMuc.find((x) => x.ma === MaYeuTo.YEM_DOI)?.nguon).toContainEqual(
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        quyen: 4,
        trang: 353,
        tenGoc: '厭對',
        daXacMinh: true,
      }),
    );
    const aversionTable = aversion.danhMuc.find(
      (x) => x.ma === MaYeuTo.YEM_DOI,
    )!.chiNgayTheoChiThang;
    const moonTable = moon.danhMuc.find((x) => x.ma === MaYeuTo.NGUYET_YEM)!.chiNgayTheoChiThang;
    expect(aversionTable[DiaChi.DAN]).not.toEqual(moonTable[DiaChi.DAN]);
  });

  it('720 month×60 CanChi: Q4 exact 不將 CanChi sets, Q4 厭對/ 月厭 distinct, Q5 八專 and fixed 亥日; never verdict', () => {
    let aversion = 0,
      moon = 0,
      hoi = 0;
    const sets = layDacTaTapCanChiTheoChiThangQ11(MaYeuTo.BAT_TUONG)!.dinhNghia
      .tapCanChiNgayTheoChiThang;
    const a = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.YEM_DOI)!.danhMuc.find(
      (x) => x.ma === MaYeuTo.YEM_DOI,
    )!.chiNgayTheoChiThang;
    const m = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.NGUYET_YEM)!.danhMuc.find(
      (x) => x.ma === MaYeuTo.NGUYET_YEM,
    )!.chiNgayTheoChiThang;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const day = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const f = factors.tinh({
          chiThang: month,
          canNgay: day.can,
          chiNgay: day.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CUOI_HOI, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: f,
        })!;
        const y = (han: string) => proof.cacMenhDeNen.find((x) => x.chuHan === han)!.ketQuaDieuKien;
        const k = (han: string) => proof.cacMenhDeKy.find((x) => x.chuHan === han)!.ketQuaDieuKien;
        const officer = tinhThapNhiTruc(month, day.chi);
        expect(y('不將')).toBe(
          nguonBatTuongQ4ChuaDuPhepNoiNen(month, day.can, day.chi)
            ? 'CHUA_DU_CHUNG_CU'
            : truth(sets[month].some((x) => x.can === day.can && x.chi === day.chi)),
        );
        expect(k('厭對')).toBe(truth(a[month].includes(day.chi)));
        expect(k('月厭')).toBe(truth(m[month].includes(day.chi)));
        expect(k('平日')).toBe(truth(officer === ThapNhiTruc.BINH));
        expect(k('收日')).toBe(truth(officer === ThapNhiTruc.THU));
        expect(k('閉日')).toBe(truth(officer === ThapNhiTruc.BE));
        expect(k('月破')).toBe(
          truth(day.chi === DIA_CHI_THEO_THU_TU[(DIA_CHI_THEO_THU_TU.indexOf(month) + 6) % 12]),
        );
        expect(k('亥日')).toBe(truth(day.chi === DiaChi.HOI));
        expect(proof.duocKetLuanNgay).toBe(false);
        if (k('厭對') === 'KHOP_DIEU_KIEN') aversion++;
        if (k('月厭') === 'KHOP_DIEU_KIEN') moon++;
        if (k('亥日') === 'KHOP_DIEU_KIEN') hoi++;
      }
    expect(aversion).toBe(60);
    expect(moon).toBe(60);
    expect(hoi).toBe(60);
  }, 45000);

  it('four exact Q4 Bất Tương disputed/forbidden cells stay UNKNOWN in Q11 §27, never turn a table match into a full-day Yi', () => {
    const blocked = [
      {
        month: DiaChi.MUI,
        can: ThienCan.MAU,
        chi: DiaChi.NGO,
        reason: 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG',
      },
      {
        month: DiaChi.DAU,
        can: ThienCan.QUY,
        chi: DiaChi.TI,
        reason: 'CHU_HAN_KHONG_THANH_CAN_CHI',
      },
      {
        month: DiaChi.DAU,
        can: ThienCan.CANH,
        chi: DiaChi.THIN,
        reason: 'HAI_CAP_BAN_VIET_THIEU_HAN',
      },
      {
        month: DiaChi.DAU,
        can: ThienCan.CANH,
        chi: DiaChi.NGO,
        reason: 'HAI_CAP_BAN_VIET_THIEU_HAN',
      },
    ] as const;
    for (const { month, can, chi, reason } of blocked) {
      const list = factors.tinh({
        chiThang: month,
        canNgay: can,
        chiNgay: chi,
        dangThoVuong: false,
      });
      expect(nguonBatTuongQ4ChuaDuPhepNoiNen(month, can, chi)).toBe(reason);
      expect(list.some((item) => item.ma === MaYeuTo.BAT_TUONG)).toBe(true);
      const proof = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CUOI_HOI, {
        chiThangTheoTiet: month,
        canChiNgay: { can, chi },
        tietKhiDoiChiThangTrongNgay: [],
        yeuTo: list,
      })!;
      expect(proof.cacMenhDeNen.find((row) => row.chuHan === '不將')?.ketQuaDieuKien).toBe(
        'CHUA_DU_CHUNG_CU',
      );
      expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
    }
  });

  it('Q11 adapter source trace refuses all 4 book-disputed Bất Tương cells despite the Q4 factor being present', () => {
    const disputed = [
      {
        month: DiaChi.MUI,
        can: ThienCan.MAU,
        chi: DiaChi.NGO,
        reason: 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG',
      },
      {
        month: DiaChi.DAU,
        can: ThienCan.QUY,
        chi: DiaChi.TI,
        reason: 'CHU_HAN_KHONG_THANH_CAN_CHI',
      },
      {
        month: DiaChi.DAU,
        can: ThienCan.CANH,
        chi: DiaChi.THIN,
        reason: 'HAI_CAP_BAN_VIET_THIEU_HAN',
      },
      {
        month: DiaChi.DAU,
        can: ThienCan.CANH,
        chi: DiaChi.NGO,
        reason: 'HAI_CAP_BAN_VIET_THIEU_HAN',
      },
    ] as const;
    for (const { month, can, chi, reason } of disputed) {
      const proofInput = factors.tinh({
        chiThang: month,
        canNgay: can,
        chiNgay: chi,
        dangThoVuong: false,
      });
      expect(proofInput.some((row) => row.ma === MaYeuTo.BAT_TUONG)).toBe(true);
      expect(nguonBatTuongQ4ChuaDuPhepNoiNen(month, can, chi)).toBe(reason);
      const witness = layChungCuTungRuleNguonQ11(
        sec,
        QUY_TAC_CUOI_HOI,
        proofInput,
        { can, chi },
        { chiThangTheoTiet: month, tietKhiDoiChiThangTrongNgay: [] },
      );
      const original = witness.chungNhanTronMenhDeNguon!;
      expect(original.cacMenhDeNen.find((row) => row.chuHan === '不將')?.ketQuaDieuKien).toBe(
        'CHUA_DU_CHUNG_CU',
      );
      expect(witness.nenCoChungCu.some((row) => row.maYeuTo === MaYeuTo.BAT_TUONG)).toBe(false);
      expect(witness.soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
      expect(witness.daKhoaToanBoMucQ11).toBe(false);
    }
  });

  it('365 actual 2026 civil dates: 69 text certificates, §27 source-complete on eight nontrigram months only, no wedding date recommendation', () => {
    let full = 0,
      missing = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        cert = row(b).chungNhanTronMenhDeNguon!;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(cert.cacMenhDeNen).toHaveLength(10);
      expect(cert.cacMenhDeKy).toHaveLength(20);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(row(b).daKhoaToanBoMucQ11).toBe(false);
      if (cert.daKhoaToanBoMucQ11TrongNgay) full++;
      else missing++;
    }
    expect(full).toBeGreaterThan(200);
    expect(missing).toBeGreaterThan(50);
  }, 60000);

  it('36 changing-month Jie in 3 IANA zones: Q4 不將/Yếm Đối monthly UNKNOWN, fixed 亥日 still known', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const t of jue) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, t), z),
          b = bundle(date, z),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(t);
        expect(cert.cacMenhDeNen.every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        // 八專 Q5 is a FIXED five-CanChi Ji, still true or false
        // during a changing solar-month Jie. Only first 18 Ji are monthly.
        expect(cert.cacMenhDeKy.slice(0, 18).every((x) => x.ketQuaDieuKien === unknown)).toBe(true);
        const pair = calendar.tinhCanChiNgay(date);
        const fixed = layDacTaCanChiQ5DaKhoaQ11(MaYeuTo.BAT_CHUYEN)!;
        if (fixed.loai !== 'CAN_CHI_CO_DINH') throw new Error('Q5 八專 is fixed CanChi');
        expect(cert.cacMenhDeKy[18]!.ketQuaDieuKien).toBe(
          truth(fixed.dinhNghia.canChiNgay.some((x) => x.can === pair.can && x.chi === pair.chi)),
        );
        expect(cert.cacMenhDeKy[19]!.ketQuaDieuKien).toBe(
          truth(calendar.tinhCanChiNgay(date).chi === DiaChi.HOI),
        );
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 date↔wedding queries share identical exact 10+20 original contract and ONE factor pass/day', () => {
    const days = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      days,
      zone,
      { lich: calendar, yeuTo: { tinh: spy }, quyTac: rules },
      sec.maMucNguon,
    );
    expect(spy).toHaveBeenCalledTimes(days.length);
    expect(both.theoViec?.chungNhanNguonQ11TheoNgay).toHaveLength(days.length);
    for (let i = 0; i < days.length; i++) {
      const cert = both.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(both.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon.chungNhanTronMenhDeNguon).toBe(
        cert,
      );
      expect(cert.cacMenhDeNen).toHaveLength(10);
      expect(cert.cacMenhDeKy).toHaveLength(20);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(both.theoViec!.ngayChuaDuChungCuKetLuan).toContain(days[i]);
    }
  }, 30000);

  it('fail closed on forged Hán source 14b, missing/duplicated rules, false 不將 Yi, injected Q10 overall verdict', () => {
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '假嫁娶' }, QUY_TAC_CUOI_HOI),
    ).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, trangHanMoDau: '14b' }, QUY_TAC_CUOI_HOI),
    ).toThrow();
    expect(() => chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CUOI_HOI.slice(0, -1))).toThrow();
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [...QUY_TAC_CUOI_HOI, QUY_TAC_CUOI_HOI[0]!]),
    ).toThrow();
    const wrong = structuredClone(QUY_TAC_CUOI_HOI);
    wrong[0]!.nguon[1]!.ghiChu = 'WYG_011-14b forged';
    expect(() => chungNhanTronMenhDeNguonQ11(sec, wrong)).toThrow();
    const date = '2026-11-29',
      b = bundle(date),
      pair = calendar.tinhCanChiNgay(date);
    const f = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const poison of [
      (x: ReturnType<typeof bundle>) => {
        const leaf = x.q11.theoMuc[26]!.chungNhanTronMenhDeNguon!.cacMenhDeNen[9]!;
        leaf.ketQuaDieuKien = leaf.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? unknown : 'KHOP_DIEU_KIEN';
      },
      (x: ReturnType<typeof bundle>) => {
        Object.assign(x.q11.theoMuc[26]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true });
      },
    ]) {
      const copy = structuredClone(b);
      poison(copy);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(copy, pair, f, calendar)).toThrow();
    }
  });
});

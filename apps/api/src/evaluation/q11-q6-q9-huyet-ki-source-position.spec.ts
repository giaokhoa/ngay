import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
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
import { DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6 } from '../factors/q6-ritual-factor-definitions';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import {
  doiChieuViTriHuyetKiQ6Q9ChoMuc38,
  layBangViTriHuyetKiQ9DaKhoa,
} from './q11-q6-q9-huyet-ki-source-position';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const vn = 'Asia/Ho_Chi_Minh';
const sec = DANH_MUC_73_DUNG_SU_Q11[37]!;
const day = (date: string, zone = vn) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);
const K = 'KHOP_DIEU_KIEN';
const N = 'KHONG_KHOP_DIEU_KIEN';
const U = 'CHUA_DU_CHUNG_CU';

// Independent transcription from USER'S ORIGINAL VIET Q9 SCAN
// printed p747/PDF754, precise "Tục thế - Huyết kị" monthly row;
// not inferred from either new code mapping or the old Q6 factor table.
const SCAN_Q9_BY_MONTH: readonly [DiaChi, DiaChi][] = [
  [DiaChi.DAN, DiaChi.SUU],
  [DiaChi.MAO, DiaChi.MUI],
  [DiaChi.THIN, DiaChi.DAN],
  [DiaChi.TI, DiaChi.THAN],
  [DiaChi.NGO, DiaChi.MAO],
  [DiaChi.MUI, DiaChi.DAU],
  [DiaChi.THAN, DiaChi.THIN],
  [DiaChi.DAU, DiaChi.TUAT],
  [DiaChi.TUAT, DiaChi.TI],
  [DiaChi.HOI, DiaChi.HOI],
  [DiaChi.TY, DiaChi.NGO],
  [DiaChi.SUU, DiaChi.TY],
];

describe('D4 Q6/Q9 Huyết Kị 血忌 source POSITION for Q11 §38 針刺 only', () => {
  it('byte-exact Q6/Q9/Q10/Q11 Hán, actual Q9 Việt twelve cells and Q10 activity-specific Ji', () => {
    for (const [file, sha] of [
      ['006', 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      ['009', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const raw = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + file + '.txt'),
      );
      expect(createHash('sha256').update(raw).digest('hex')).toBe(sha);
      const han = raw.toString('utf8');
      if (file === '006') {
        expect(han).toContain('續世(血忌/)');
        expect(han).toContain('<pb:KR3g0051_WYG_006-44b>');
        expect(han).toContain('歴例曰續世者正月丑二月未');
        expect(han).toContain('三月寅四月申五月夘六月酉七月辰八月戌九月巳');
        expect(han).toContain('十月亥十一月午十二月子是也');
        expect(han).toContain('樞要歴曰續世者月中善神也');
      } else if (file === '009') {
        // Hán Q9 transcription preserves the SECTION HEADING but
        // its scanned table cells were omitted in plain-text archive.
        // User's Vietnamese Q9 p747 original image was inspected
        // separately: no pretence the Hán archive contains missing cells.
        expect(han).toContain('月神隨月建隂陽順行六辰者');
        expect(han).toContain('<pb:KR3g0051_WYG_009-28a>');
      } else if (file === '010') {
        expect(han).toContain('血忌¶\n　忌針刺¶\n　與德合赦願併猶忌');
        expect(han).toContain('益後　續世');
      } else {
        expect(han).toContain('針刺¶\n　忌血支血忌');
      }
    }
    expect(SCAN_Q9_BY_MONTH).toHaveLength(12);
  });

  it('12×12 original Q9 monthly positions and independent existing Q6 positive 續世 factor agree, WITHOUT equal action effects', () => {
    const monthly = layBangViTriHuyetKiQ9DaKhoa();
    expect(Object.isFrozen(monthly)).toBe(true);
    expect(Object.keys(monthly)).toHaveLength(12);
    expect(SCAN_Q9_BY_MONTH.map(([month]) => month).sort()).toEqual(
      [...DIA_CHI_THEO_THU_TU].sort(),
    );
    const tucThe = DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6.find((x) => x.ma === MaYeuTo.TUC_THE)!;
    expect(tucThe.tenKhac).not.toContain('Huyết Kị');
    let matched = 0,
      excluded = 0;
    for (const [month, branch] of SCAN_Q9_BY_MONTH) {
      expect(monthly[month]).toBe(branch);
      expect(tucThe.chiNgayTheoChiThang[month]).toEqual([branch]);
      for (const actual of DIA_CHI_THEO_THU_TU) {
        const expected = actual === branch;
        const proof = doiChieuViTriHuyetKiQ6Q9ChoMuc38(month, actual, true);
        expect(proof).toBe(expected ? K : N);
        if (expected) matched++;
        else excluded++;
      }
    }
    expect([matched, excluded]).toEqual([12, 132]);
    expect(doiChieuViTriHuyetKiQ6Q9ChoMuc38(DiaChi.DAN, DiaChi.SUU, false)).toBe(U);
    expect(doiChieuViTriHuyetKiQ6Q9ChoMuc38(undefined, DiaChi.SUU, true)).toBe(U);
    expect(doiChieuViTriHuyetKiQ6Q9ChoMuc38(DiaChi.DAN, undefined, true)).toBe(U);
  });

  it('12 months ×60 valid CanChi days: Huyết Kị and Huyết Chi are INDEPENDENT original Ji source predicates', () => {
    let blood = 0,
      closed = 0;
    for (const [month, branch] of SCAN_Q9_BY_MONTH)
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const raw = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(sec, [], {
          chiThangTheoTiet: month,
          canChiNgay: pair,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: raw,
        })!;
        const monthIndex = DIA_CHI_THEO_THU_TU.indexOf(month);
        const chiIndex = DIA_CHI_THEO_THU_TU.indexOf(pair.chi);
        const sourceBe = DIA_CHI_THEO_THU_TU[(monthIndex + 11) % 12] === pair.chi;
        expect(cert.cacMenhDeNen).toEqual([]);
        expect(cert.cacMenhDeKy).toHaveLength(2);
        expect(cert.cacMenhDeKy[0]!.ketQuaDieuKien).toBe(sourceBe ? K : N);
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(pair.chi === branch ? K : N);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cert.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(cert.cacMenhDeKy[1]!.loai).toBe('CHUA_KHOA');
        if (sourceBe) closed++;
        if (chiIndex === DIA_CHI_THEO_THU_TU.indexOf(branch)) blood++;
      }
    expect([blood, closed]).toEqual([60, 60]);
  }, 30000);

  it('365 actual 2026 + leap 366 in 2028: source-only §38 complete outside Jie; no Q10 or medical-day verdict', () => {
    let complete = 0,
      transitions = 0,
      blood = 0;
    for (const [start, days] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const)
      for (let i = 0; i < days; i++) {
        const date = congNgayDanSu(start, i),
          b = day(date);
        const cert = b.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!;
        const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
        const expected =
          layBangViTriHuyetKiQ9DaKhoa()[b.q10.ngay.chiThangTaiGiuaNgay] === b.q10.ngay.chiNgay;
        expect(cert.cacMenhDeKy[1]!.ketQuaDieuKien).toBe(changing ? U : expected ? K : N);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!changing);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(
          b.nguonSauKhoanConLaiQ10.pc01.trangThaiNguonTheoNgay.daKhoaCanCatHungVaNgoaiLeQ10,
        ).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (changing) transitions++;
        else complete++;
        if (!changing && expected) blood++;
      }
    expect(complete).toBeGreaterThan(690);
    expect(transitions).toBeGreaterThan(20);
    expect(blood).toBeGreaterThan(30);
  }, 90000);

  it('12 month-changing Jie ×3 IANA zones: BOTH Ji UNKNOWN for entire local civil day', () => {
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
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = day(date, zone),
          cert = b.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === U)).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
  }, 30000);

  it('29 two-way day↔original section searches share ONE source object/factor pass; no vertical or medical advice', () => {
    const dates = Array.from({ length: 29 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((x: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(x));
    const result = traChungCuHaiChieuQ11(
      dates,
      vn,
      {
        lich: calendar,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      'Q11:SECTION_38',
    );
    expect(spy).toHaveBeenCalledTimes(29);
    expect(result.theoViec!.ngayCoChungCuNenNguon).toEqual([]);
    expect(result.theoViec!.ngayCoChungCuKyNguon).toEqual([]);
    expect(result.theoViec!.ngayChuaDuChungCuKetLuan).toEqual(dates);
    for (const [i, r] of result.theoNgay.entries()) {
      const cert = result.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      const source = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(cert).toBe(source.chungNhanTronMenhDeNguon);
      expect(cert.cacMenhDeKy).toHaveLength(2);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(r).not.toHaveProperty('ngayTot');
      expect(source.kyCoChungCu).toEqual([]);
    }
  }, 30000);

  it('tamper with Q6 續世 factor provenance/presence, with Q11 original Ji status and Q10 selected-day permission is rejected', () => {
    const date = '2026-11-29',
      b = day(date),
      sex = calendar.tinhCanChiNgay(date);
    const raw = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: sex.can,
      chiNgay: sex.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, sex, raw, calendar)).not.toThrow();
    const tucThe = raw.filter((x) => x.ma === MaYeuTo.TUC_THE);
    if (tucThe.length) {
      expect(() =>
        doiChieuViTriHuyetKiQ6Q9ChoMuc38(
          b.q10.ngay.chiThangTaiGiuaNgay,
          sex.chi,
          true,
          raw.filter((x) => x.ma !== MaYeuTo.TUC_THE),
        ),
      ).toThrow('Q11 §38');
    } else {
      const source = DINH_NGHIA_CAC_THAN_TE_TU_QUYEN_6.find((x) => x.ma === MaYeuTo.TUC_THE)!;
      expect(() =>
        doiChieuViTriHuyetKiQ6Q9ChoMuc38(b.q10.ngay.chiThangTaiGiuaNgay, sex.chi, true, [
          ...raw,
          { ma: MaYeuTo.TUC_THE, loai: raw[0]!.loai, nguon: source.nguon, tenKhac: [] },
        ]),
      ).toThrow('Q11 §38');
    }
    for (const tamper of [
      (o: typeof b) =>
        Object.assign(o.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[1]!, {
          ketQuaDieuKien: U,
        }),
      (o: typeof b) =>
        Object.assign(o.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[1]!, {
          ketQuaDieuKien: K,
        }),
      (o: typeof b) =>
        Object.assign(o.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!, { duocKetLuanNgay: true }),
      (o: typeof b) =>
        Object.assign(o.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!, { chuHanKy: '忌續世' }),
      (o: typeof b) =>
        Object.assign(o.q11.theoMuc[37]!.chungNhanTronMenhDeNguon!, {
          daKhoaToanBoMucQ11TrongNgay: false,
        }),
      (o: typeof b) => Object.assign(o.q11.theoMuc[37]!, { nenCoChungCu: [{ maRule: 'FAKE' }] }),
    ]) {
      const fake = structuredClone(b);
      tamper(fake);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, sex, raw, calendar)).toThrow();
    }
  }, 30000);
});

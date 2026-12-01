import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { chungNhanTronMenhDeNguonQ11 } from '../evaluation/q11-original-section-closure';
import { lapBoChungCuNguonQ10Q11TheoNgay } from '../evaluation/q10-q11-source-day-bundle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { TinhYeuToNgayService } from './factors.service';
import {
  NGUON_BINH_CAT_Q6,
  doiChieuBinhCatNguonQ6,
  kiemTraNguonBinhCatKhongGopBinhPhucBaoQ6,
} from './q6-binh-cat-original-military-source';

/** INDEPENDENT Vietnamese printed p504/PDF511 circular table, plus Q6
 * Hán original WYG_006-28b–29a: four ordered Chi for each Jie month. */
const MONTHS: readonly DiaChi[] = [
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
  DiaChi.THAN,
  DiaChi.DAU,
  DiaChi.TUAT,
  DiaChi.HOI,
  DiaChi.TY,
  DiaChi.SUU,
];
const TABLE: readonly (readonly DiaChi[])[] = [
  [DiaChi.TY, DiaChi.SUU, DiaChi.DAN, DiaChi.MAO],
  [DiaChi.HOI, DiaChi.TY, DiaChi.SUU, DiaChi.DAN],
  [DiaChi.TUAT, DiaChi.HOI, DiaChi.TY, DiaChi.SUU],
  [DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI, DiaChi.TY],
  [DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI],
  [DiaChi.MUI, DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT],
  [DiaChi.NGO, DiaChi.MUI, DiaChi.THAN, DiaChi.DAU],
  [DiaChi.TI, DiaChi.NGO, DiaChi.MUI, DiaChi.THAN],
  [DiaChi.THIN, DiaChi.TI, DiaChi.NGO, DiaChi.MUI],
  [DiaChi.MAO, DiaChi.THIN, DiaChi.TI, DiaChi.NGO],
  [DiaChi.DAN, DiaChi.MAO, DiaChi.THIN, DiaChi.TI],
  [DiaChi.SUU, DiaChi.DAN, DiaChi.MAO, DiaChi.THIN],
];
const HAN =
  '歴例曰兵吉者正月子丑寅卯二月亥子丑寅三月戌亥子丑四月酉戌亥子五月申酉戌亥六月未申酉戌七月午未申酉八月巳午未申九月辰巳午未十月夘辰巳午十一月寅夘辰巳十二月丑寅夘辰';
const JIE: readonly TietKhi[] = [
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
const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const bundle = (date: string, z = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, calendar, factors, rules);
const military = [20, 21, 22] as const;
const status = (on: boolean) => (on ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const leaf = (q: ReturnType<typeof bundle>, n: number) =>
  q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.find((x) => x.chuHan === '兵吉')!;

describe('D4 Q6 兵吉: 12×four original month positions, source membership not selected military days', () => {
  it('pin original Hán raw SHA, all 12 month groups, no 兵福/兵寶 synonym invented', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_006.txt'),
    );
    const sha = createHash('sha256').update(bytes).digest('hex');
    expect(sha).toBe('f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a');
    expect(HAN_CORPUS_MANIFEST.find((x) => x.quyen === 6)?.sha256).toBe(sha);
    const source = bytes.toString('utf8');
    expect(source).toContain('<pb:KR3g0051_WYG_006-28b>');
    expect(source).toContain('<pb:KR3g0051_WYG_006-29a>');
    expect(source.replace(/<pb:[^>]+>|[¶\s\u3000]/g, '')).toContain(HAN);
    expect(source).toContain('按兵吉者皆太陽後四辰也');
    expect(NGUON_BINH_CAT_Q6).toMatchObject({
      tenHan: '兵吉',
      tenKhongPhaiAlias: ['兵福', '兵寶'],
      trangViet: [504, 505],
      trangPdf: [511, 512],
      folio: 'WYG_006-28b..29a',
      mucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
      duocKetLuanNgay: false,
    });
    kiemTraNguonBinhCatKhongGopBinhPhucBaoQ6();
  });

  it('12 months×60 sexagenary combinations: 240 positive/480 negative, THREE military source clauses only', () => {
    let positive = 0,
      negative = 0;
    for (const [i, month] of MONTHS.entries())
      for (let j = 0; j < 60; j++) {
        const chi = DIA_CHI_THEO_THU_TU[j % 12]!;
        const expected = status(TABLE[i]!.includes(chi));
        const own = doiChieuBinhCatNguonQ6(month, chi, true);
        expect(own.ketQuaDieuKien).toBe(expected);
        expect(own.cacChiBinhCat).toEqual(TABLE[i]);
        expect(own.nguon.map((x) => x.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
        if (expected === 'KHOP_DIEU_KIEN') positive++;
        else negative++;
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: { can: THIEN_CAN_THEO_THU_TU[j % 10]!, chi },
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors.tinh({
            chiThang: month,
            canNgay: THIEN_CAN_THEO_THU_TU[j % 10]!,
            chiNgay: chi,
            dangThoVuong: false,
          }),
        };
        for (const n of military) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[n - 1]!, [], ctx)!;
          expect(cert.cacMenhDeNen.filter((x) => x.chuHan === '兵吉')).toHaveLength(1);
          expect(cert.cacMenhDeNen.find((x) => x.chuHan === '兵吉')!.ketQuaDieuKien).toBe(expected);
          for (const han of ['兵福', '兵寶']) {
            const source = cert.cacMenhDeNen.find((x) => x.chuHan === han)!;
            expect(source.ketQuaDieuKien).toBe(
              source.viTriNguonQ4?.ketQuaViTriQ4 === 'KHONG_KHOP_DIEU_KIEN'
                ? 'KHONG_KHOP_DIEU_KIEN'
                : 'CHUA_DU_CHUNG_CU',
            );
            expect(source.viTriNguonQ4?.ketQuaNenQuanSuQ11).toBe('CHUA_DU_CHUNG_CU');
            expect(source.ketQuaDieuKien).not.toBe('KHOP_DIEU_KIEN');
          }
          expect(cert.duocKetLuanNgay).toBe(false);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
              (clause) => clause.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
          );
        }
      }
    expect(positive).toBe(240);
    expect(negative).toBe(480);
  }, 30000);

  it('365 real 2026 dates: one shared factor pass, Binh Cat exact original but military verdict stays blocked', () => {
    let hits = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      const month = b.q10.ngay.chiThangTaiGiuaNgay,
        day = calendar.tinhCanChiNgay(date);
      const change = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      const expected = change
        ? 'CHUA_DU_CHUNG_CU'
        : status(TABLE[MONTHS.indexOf(month)]!.includes(day.chi));
      for (const n of military) {
        expect(leaf(b, n).ketQuaDieuKien).toBe(expected);
        const cert = b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!;
        for (const han of ['兵福', '兵寶']) {
          const source = cert.cacMenhDeNen.find((x) => x.chuHan === han)!;
          expect(source.ketQuaDieuKien).toBe(
            source.viTriNguonQ4?.ketQuaViTriQ4 === 'KHONG_KHOP_DIEU_KIEN'
              ? 'KHONG_KHOP_DIEU_KIEN'
              : 'CHUA_DU_CHUNG_CU',
          );
          expect(source.viTriNguonQ4?.ketQuaNenQuanSuQ11).toBe('CHUA_DU_CHUNG_CU');
        }
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
          [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
            (clause) => clause.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ),
        );
        expect(b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
        expect(b.q11.theoMuc[n - 1]!.nenCoChungCu).toEqual([]);
      }
      if (expected === 'KHOP_DIEU_KIEN') hits++;
    }
    expect(hits).toBeGreaterThan(0);
  }, 90000);

  it('12 month-changing Jie ×3 IANA zones ×3 source sections: 108 original Yi leaves UNKNOWN', () => {
    let probes = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const q = bundle(date, zone);
        expect(q.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const n of military) {
          expect(leaf(q, n).ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          probes++;
        }
      }
    expect(probes).toBe(108);
  }, 20000);

  it('missing day, missing month, forged Chi and forged source membership cannot be admitted', () => {
    for (const x of [
      [undefined, DiaChi.TY, true],
      [DiaChi.DAN, undefined, true],
      [DiaChi.DAN, DiaChi.TY, false],
      [DiaChi.DAN, DiaChi.TY, undefined],
    ] as const)
      expect(doiChieuBinhCatNguonQ6(x[0], x[1], x[2]).ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    for (const x of [
      ['BAD', DiaChi.TY],
      [DiaChi.DAN, 'BAD'],
    ] as const)
      expect(() => doiChieuBinhCatNguonQ6(x[0] as DiaChi, x[1] as DiaChi, true)).toThrow('Địa Chi');
    for (const fake of [
      { ...NGUON_BINH_CAT_Q6, trangViet: [505, 506] },
      { ...NGUON_BINH_CAT_Q6, tenKhongPhaiAlias: ['兵吉'] },
      { ...NGUON_BINH_CAT_Q6, hanSha256: 'FAKE' },
      { ...NGUON_BINH_CAT_Q6, chuHanBang12Thang: HAN.replace('七月午未申酉', '七月子丑寅卯') },
      { ...NGUON_BINH_CAT_Q6, chuHanBinh: '按兵吉為兵福也' },
      { ...NGUON_BINH_CAT_Q6, mucQ11: ['Q11:SECTION_20'] },
      { ...NGUON_BINH_CAT_Q6, duocKetLuanNgay: true },
    ])
      expect(() =>
        kiemTraNguonBinhCatKhongGopBinhPhucBaoQ6(fake as typeof NGUON_BINH_CAT_Q6),
      ).toThrow('nguồn bị giả');
  });
});

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from './factors.service';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { chungNhanTronMenhDeNguonQ11 } from '../evaluation/q11-original-section-closure';
import { lapBoChungCuNguonQ10Q11TheoNgay } from '../evaluation/q10-q11-source-day-bundle';
import {
  NGUON_LAM_NHAT_Q6,
  doiChieuLamNhatNguonQ6,
  kiemTraNguonLamNhatKhongNhanKyQ6,
} from './q6-lam-nhat-original-source';

/** These are INDEPENDENT transcriptions from Vietnamese I p479/PDF486 and
 * Hán WYG_006-6b; the expected mapping never reads production's map. */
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
const LAM: readonly DiaChi[] = [
  DiaChi.NGO,
  DiaChi.HOI,
  DiaChi.THAN,
  DiaChi.SUU,
  DiaChi.TUAT,
  DiaChi.MAO,
  DiaChi.TY,
  DiaChi.TI,
  DiaChi.DAN,
  DiaChi.MUI,
  DiaChi.THIN,
  DiaChi.DAU,
];
const HAN_MONTHS =
  '歴例曰臨日者正月午二月亥三月申四月丑五月戌六月夘七月子八月巳九月寅十月未十一月辰十二月酉';
const SOURCES = [4, 5, 23, 24] as const;
const jie: readonly TietKhi[] = [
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
const activities = new DungSuService();
const bundle = (d: string, z = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, z, calendar, factors, activities);
const section = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const sourceLeaf = (q: ReturnType<typeof bundle>, n: number) =>
  q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeNen.filter((x) => x.chuHan === '臨日');

describe('D4 Q6 臨日 bilingual AUTHOR-corrected source and Q11 four original Yi leaves', () => {
  it('pinned Kanripo full original archive and BOTH paragraphs WYG_006-6b..7a', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_006.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a',
    );
    expect(HAN_CORPUS_MANIFEST.find((x) => x.quyen === 6)?.sha256).toBe(
      createHash('sha256').update(bytes).digest('hex'),
    );
    const raw = bytes.toString('utf8');
    expect(raw).toContain('<pb:KR3g0051_WYG_006-6b>');
    expect(raw).toContain('<pb:KR3g0051_WYG_006-7a>');
    const compact = raw.replace(/<pb:[^>]+>|[¶\s\u3000]/g, '');
    expect(compact).toContain(HAN_MONTHS);
    expect(compact).toContain('樞要歴曰臨日者上臨下之義也其日忌臨民訴訟');
    expect(compact).toContain('是宜為臨民受訟之吉占乃樞要歴以為忌者蓋誤也');
    expect(NGUON_LAM_NHAT_Q6).toMatchObject({
      tenHan: '臨日',
      trangViet: [479, 480],
      trangPdf: [486, 487],
      folio: 'WYG_006-6b..7a',
      sections: ['Q11:SECTION_04', 'Q11:SECTION_05', 'Q11:SECTION_23', 'Q11:SECTION_24'],
      duocKetLuanNgay: false,
    });
    kiemTraNguonLamNhatKhongNhanKyQ6();
  });

  it('12 Jie months×60 sexagenary civil-day stems/branches =720 positive/negative source oracle independently', () => {
    let positive = 0,
      negative = 0;
    for (const [i, month] of MONTHS.entries()) {
      expect(doiChieuLamNhatNguonQ6(month, LAM[i], true)).toMatchObject({
        ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        chiLamNhat: LAM[i],
        duocKetLuanNgay: false,
      });
      for (let day = 0; day < 60; day++) {
        const chi = DIA_CHI_THEO_THU_TU[day % 12]!;
        const c = doiChieuLamNhatNguonQ6(month, chi, true);
        const want = chi === LAM[i] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN';
        expect(c.ketQuaDieuKien).toBe(want);
        expect(c.nguon.map((x) => x.loaiNguon)).toEqual(['BAN_VIET', 'HAN_BAN']);
        if (want === 'KHOP_DIEU_KIEN') positive++;
        else negative++;
        const ctx = {
          chiThangTheoTiet: month,
          canChiNgay: { can: THIEN_CAN_THEO_THU_TU[day % 10]!, chi },
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors.tinh({
            chiThang: month,
            canNgay: THIEN_CAN_THEO_THU_TU[day % 10]!,
            chiNgay: chi,
            dangThoVuong: false,
          }),
        };
        for (const n of SOURCES) {
          const cert = chungNhanTronMenhDeNguonQ11(section(n), [], ctx)!;
          const leaf = cert.cacMenhDeNen.filter((x) => x.chuHan === '臨日');
          expect(leaf).toHaveLength(1);
          expect(leaf[0]!.ketQuaDieuKien).toBe(want);
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    }
    expect(positive).toBe(60);
    expect(negative).toBe(660);
  }, 20000);

  it('365 actual 2026 dates one factor pass/day; four source leaves never grant Q10 final judgement', () => {
    let stable = 0,
      change = 0,
      matched = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const q = bundle(date);
      const month = q.q10.ngay.chiThangTaiGiuaNgay;
      const index = MONTHS.indexOf(month);
      const day = calendar.tinhCanChiNgay(date);
      const transition = q.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      expect(index).toBeGreaterThanOrEqual(0);
      expect(q.soLanTinhYeuToNgay).toBe(1);
      const wanted = transition
        ? 'CHUA_DU_CHUNG_CU'
        : day.chi === LAM[index]
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
      for (const n of SOURCES) {
        const leaf = sourceLeaf(q, n);
        expect(leaf).toHaveLength(1);
        expect(leaf[0]!.ketQuaDieuKien).toBe(wanted);
        expect(q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
      }
      if (transition) change++;
      else stable++;
      if (wanted === 'KHOP_DIEU_KIEN') matched++;
    }
    expect(stable).toBeGreaterThan(340);
    expect(change).toBe(12);
    expect(matched).toBeGreaterThan(0);
  }, 90000);

  it('12 month-changing Jie ×3 IANA zones: all FOUR original Yi leaves UNKNOWN for entire day', () => {
    let checks = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const q = bundle(date, zone);
        expect(q.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const n of SOURCES) {
          expect(sourceLeaf(q, n)[0]!.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          checks++;
        }
      }
    }
    expect(checks).toBe(144);
  }, 20000);

  it('invalid or missing month/day context and forged source definitions fail closed', () => {
    for (const [m, d, s] of [
      [undefined, DiaChi.NGO, true],
      [DiaChi.DAN, undefined, true],
      [DiaChi.DAN, DiaChi.NGO, false],
      [DiaChi.DAN, DiaChi.NGO, undefined],
    ] as const)
      expect(doiChieuLamNhatNguonQ6(m, d, s).ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    for (const [m, d] of [
      ['BAD', DiaChi.NGO],
      [DiaChi.DAN, 'BAD'],
    ] as const)
      expect(() => doiChieuLamNhatNguonQ6(m as DiaChi, d as DiaChi, true)).toThrow('12 Địa Chi');
    for (const fake of [
      { ...NGUON_LAM_NHAT_Q6, trangViet: [480, 481] },
      { ...NGUON_LAM_NHAT_Q6, hanSha256: 'FAKE' },
      { ...NGUON_LAM_NHAT_Q6, chuHanNguonThang: HAN_MONTHS.replace('七月子', '七月午') },
      { ...NGUON_LAM_NHAT_Q6, chuHanBacCachKy: 'Kị Lâm dân' },
      { ...NGUON_LAM_NHAT_Q6, duocKetLuanNgay: true },
      { ...NGUON_LAM_NHAT_Q6, sections: ['Q11:SECTION_04'] },
    ])
      expect(() => kiemTraNguonLamNhatKhongNhanKyQ6(fake as typeof NGUON_LAM_NHAT_Q6)).toThrow(
        'nguyên thư',
      );
  });
});

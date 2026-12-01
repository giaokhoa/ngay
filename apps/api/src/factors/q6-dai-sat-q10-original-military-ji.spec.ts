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
  NGUON_DAI_SAT_Q6_Q10,
  doiChieuDaiSatNguonQ6Q10,
  kiemTraNguonDaiSatQ6Q10,
} from './q6-dai-sat-q10-original-military-ji';

/** Independent transcribed from Li Dingzuo Q6 and scanned Vietnamese I p545, not the runtime map. */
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
const JI: readonly DiaChi[] = [
  DiaChi.TUAT,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.HOI,
  DiaChi.TY,
  DiaChi.SUU,
  DiaChi.THAN,
  DiaChi.DAU,
];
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
const activities = new DungSuService();
const MILITARY = [20, 21, 22] as const;
const bundle = (d: string, z = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, z, calendar, factors, activities);
const leaf = (q: ReturnType<typeof bundle>, n: number) =>
  q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find((x) => x.chuHan === '大煞')!;
const bool = (v: boolean) => (v ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');

describe('D4 original Q6 大煞 12-month Ji and Q10 author-restricted three military cases; 赦願 cannot coincide', () => {
  it('byte-locked Hán Q6/Q10 and explicit original-author DELETION of quoted older broad Ji', () => {
    for (const [book, sha] of [
      [6, 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      [10, '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
    ] as const) {
      const bytes = readFileSync(
        resolve(
          process.cwd(),
          `src/sources/source-archive/KR3g0051_${String(book).padStart(3, '0')}.txt`,
        ),
      );
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
      expect(HAN_CORPUS_MANIFEST.find((x) => x.quyen === book)?.sha256).toBe(sha);
    }
    const q6 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_006.txt'),
      'utf8',
    );
    const q10 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
      'utf8',
    );
    expect(q6).toContain('<pb:KR3g0051_WYG_006-61b>');
    expect(q6).toContain('<pb:KR3g0051_WYG_006-62a>');
    expect(q10).toContain('<pb:KR3g0051_WYG_010-63a>');
    const clean = (s: string) => s.replace(/<pb:[^>]+>|[¶\s\u3000]/g, '');
    expect(clean(q6)).toContain(
      '李鼎祚曰大煞者正月在戌二月在巳三月在午四月在未五月在寅六月在夘七月在辰八月在亥九月在子十月在丑十一月在申十二月在酉',
    );
    expect(clean(q6)).toContain(
      '神樞經曰大煞者月中亷察也所值之日忌出軍征討嫁娶納財豎柱上樑移徙置室',
    );
    expect(clean(q10)).toContain(
      '大煞忌安撫邊境選將訓兵出師與德合併猶忌(赦願不得/與大煞併)按舊本並忌進人口納財豎柱上梁其義不倫故刪',
    );
    expect(clean(q10)).toContain('兵禁忌安撫邊境選將訓兵出師與德合赦願併猶忌');
    expect(NGUON_DAI_SAT_Q6_Q10).toMatchObject({
      ma: 'Q6:大煞',
      tenHan: '大煞',
      khongPhai: ['兵禁', '兵吉', '兵福', '兵寶'],
      banVietQ6: { tap: 1, quyen: 6, trangIn: [545, 546], trangPdf: [552, 553] },
      banVietQ10: { tap: 1, quyen: 10, trangIn: 821, trangPdf: 828 },
      baMucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
      duocPhepHoaGiaiKyDaiSatBoiDucHop: false,
      duocKetLuanNgay: false,
    });
    kiemTraNguonDaiSatQ6Q10();
  });

  it('12 original Jie months ×60 CanChi => 60 match /660 not, each on exactly THREE original Q11 military Ji', () => {
    let positive = 0,
      negative = 0;
    for (const [i, m] of MONTHS.entries())
      for (let j = 0; j < 60; j++) {
        const chi = DIA_CHI_THEO_THU_TU[j % 12]!,
          can = THIEN_CAN_THEO_THU_TU[j % 10]!;
        const want = bool(chi === JI[i]);
        const proof = doiChieuDaiSatNguonQ6Q10(m, chi, true);
        expect(proof.ketQuaDieuKien).toBe(want);
        expect(proof.chiDaiSat).toBe(JI[i]);
        expect(proof.nguon.map((x) => [x.loaiNguon, x.quyen, x.trang ?? null])).toEqual([
          ['BAN_VIET', 6, 545],
          ['HAN_BAN', 6, null],
          ['BAN_VIET', 10, 821],
          ['HAN_BAN', 10, null],
        ]);
        expect(proof.nguonQ10).toBe(
          want === 'KHOP_DIEU_KIEN'
            ? 'DAI_SAT_GAP_DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_THE_DONG_HOI'
            : 'KHONG_CO_DAI_SAT',
        );
        expect(proof.duocPhepHoaGiaiKyDaiSatBoiDucHop).toBe(false);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (want === 'KHOP_DIEU_KIEN') positive++;
        else negative++;
        const ctx = {
          chiThangTheoTiet: m,
          canChiNgay: { can, chi },
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors.tinh({ chiThang: m, canNgay: can, chiNgay: chi, dangThoVuong: false }),
        };
        for (const n of MILITARY) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[n - 1]!, [], ctx)!;
          expect(cert.cacMenhDeKy.find((x) => x.chuHan === '大煞')?.ketQuaDieuKien).toBe(want);
          expect(
            cert.cacMenhDeKy
              .filter((x) => ['專日', '伐日'].includes(x.chuHan))
              .every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
          ).toBe(true);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
              (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
          );
          expect(cert.duocKetLuanNgay).toBe(false);
        }
      }
    expect([positive, negative]).toEqual([60, 660]);
  }, 30000);

  it('365 actual 2026 days, exactly one factor pass per day and no full Q10 balance/verdict', () => {
    let seen = 0;
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i),
        q = bundle(d),
        month = q.q10.ngay.chiThangTaiGiuaNgay,
        day = calendar.tinhCanChiNgay(d),
        jie = q.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      expect(q.soLanTinhYeuToNgay).toBe(1);
      const status = jie ? 'CHUA_DU_CHUNG_CU' : bool(day.chi === JI[MONTHS.indexOf(month)]);
      const proof = doiChieuDaiSatNguonQ6Q10(month, day.chi, !jie);
      expect(proof.ketQuaDieuKien).toBe(status);
      for (const n of MILITARY) {
        expect(leaf(q, n).ketQuaDieuKien).toBe(status);
        expect(q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
        const originalCert = q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!;
        expect(originalCert.daKhoaToanBoMucQ11TrongNgay).toBe(
          [...originalCert.cacMenhDeNen, ...originalCert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ),
        );
      }
      expect(proof.duocPhepHoaGiaiKyDaiSatBoiDucHop).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      if (status === 'KHOP_DIEU_KIEN') seen++;
    }
    expect(seen).toBeGreaterThan(0);
  }, 90000);

  it('12 Jie month-changing boundaries ×3 IANA zones ×3 original military Ji leaves: 108 UNKNOWN', () => {
    let count = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          q = bundle(date, zone);
        expect(q.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const n of MILITARY) {
          expect(leaf(q, n).ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          count++;
        }
        expect(
          doiChieuDaiSatNguonQ6Q10(
            q.q10.ngay.chiThangTaiGiuaNgay,
            calendar.tinhCanChiNgay(date).chi,
            false,
          ).nguonQ10,
        ).toBe('CHUA_DU_CHUNG_CU');
      }
    expect(count).toBe(108);
  }, 20000);

  it('missing month, bad branch or forged old broad Ji and false claims Xá/Nguyện can coincide are blocked', () => {
    for (const c of [
      [undefined, DiaChi.TUAT, true],
      [DiaChi.DAN, undefined, true],
      [DiaChi.DAN, DiaChi.TUAT, false],
      [DiaChi.DAN, DiaChi.TUAT, undefined],
    ] as const) {
      expect(doiChieuDaiSatNguonQ6Q10(c[0], c[1], c[2])).toMatchObject({
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        nguonQ10: 'CHUA_DU_CHUNG_CU',
        duocPhepHoaGiaiKyDaiSatBoiDucHop: false,
        duocKetLuanNgay: false,
      });
    }
    for (const [m, d] of [
      ['INVALID', DiaChi.TUAT],
      [DiaChi.DAN, 'INVALID'],
    ] as const)
      expect(() => doiChieuDaiSatNguonQ6Q10(m as DiaChi, d as DiaChi, true)).toThrow(
        'không hợp lệ',
      );
    const c = NGUON_DAI_SAT_Q6_Q10;
    for (const fake of [
      { ...c, hanQ6: { ...c.hanQ6, sha256: 'FAKE' } },
      { ...c, hanQ6: { ...c.hanQ6, bang: c.hanQ6.bang.replace('五月在寅', '五月在午') } },
      { ...c, banVietQ6: { ...c.banVietQ6, trangIn: [546, 547] } },
      { ...c, hanQ10: { ...c.hanQ10, gapDucHop: '與德合併不忌' } },
      { ...c, hanQ10: { ...c.hanQ10, khongTheDongHoiXaNguyen: '(赦願可與大煞併)' } },
      { ...c, hanQ10: { ...c.hanQ10, chinhTacGiaXoaLoiCu: '按舊本並忌納財仍從之' } },
      { ...c, baMucQ11: ['Q11:SECTION_53'] },
      { ...c, khongGopQuyTacBinhCam: 'HOA_GIAI_NHU_BINH_CAM' },
      { ...c, duocPhepHoaGiaiKyDaiSatBoiDucHop: true },
      { ...c, duocKetLuanNgay: true },
    ])
      expect(() => kiemTraNguonDaiSatQ6Q10(fake as typeof c)).toThrow('hiệu đính');
  });
});

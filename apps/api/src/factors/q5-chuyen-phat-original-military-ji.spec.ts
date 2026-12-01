import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { tinhCanChiTheoChiSo } from '../calendar/sexagenary-day';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { chungNhanTronMenhDeNguonQ11 } from '../evaluation/q11-original-section-closure';
import { lapBoChungCuNguonQ10Q11TheoNgay } from '../evaluation/q10-q11-source-day-bundle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { TinhYeuToNgayService } from './factors.service';
import {
  NGUON_CHUYEN_PHAT_Q5_Q10,
  doiChieuChuyenPhatNguonQ5Q10,
  kiemTraNguonChuyenPhatQ5Q10,
} from './q5-chuyen-phat-original-military-ji';

/** Independent transcription of 24 fixed pairs from Vietnamese I p451/PDF458
 * and Hán Q5 WYG_005-52a; do NOT derive expected from the runtime map. */
const CHUYEN: readonly (readonly [ThienCan, DiaChi])[] = [
  [ThienCan.GIAP, DiaChi.DAN],
  [ThienCan.AT, DiaChi.MAO],
  [ThienCan.DINH, DiaChi.TI],
  [ThienCan.BINH, DiaChi.NGO],
  [ThienCan.CANH, DiaChi.THAN],
  [ThienCan.TAN, DiaChi.DAU],
  [ThienCan.QUY, DiaChi.HOI],
  [ThienCan.NHAM, DiaChi.TY],
  [ThienCan.MAU, DiaChi.THIN],
  [ThienCan.MAU, DiaChi.TUAT],
  [ThienCan.KY, DiaChi.SUU],
  [ThienCan.KY, DiaChi.MUI],
];
const PHAT: readonly (readonly [ThienCan, DiaChi])[] = [
  [ThienCan.CANH, DiaChi.NGO],
  [ThienCan.TAN, DiaChi.TI],
  [ThienCan.BINH, DiaChi.TY],
  [ThienCan.MAU, DiaChi.DAN],
  [ThienCan.KY, DiaChi.MAO],
  [ThienCan.QUY, DiaChi.MUI],
  [ThienCan.QUY, DiaChi.SUU],
  [ThienCan.GIAP, DiaChi.THAN],
  [ThienCan.AT, DiaChi.DAU],
  [ThienCan.DINH, DiaChi.HOI],
  [ThienCan.NHAM, DiaChi.THIN],
  [ThienCan.NHAM, DiaChi.TUAT],
];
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
const military = [20, 21, 22] as const;
const bundle = (d: string, z = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, z, calendar, factors, activities);
const leaf = (q: ReturnType<typeof bundle>, n: number, name: string) =>
  q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find((x) => x.chuHan === name)!;
const expected = (yes: boolean) => (yes ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
const match = (table: readonly (readonly [ThienCan, DiaChi])[], can: ThienCan, chi: DiaChi) =>
  table.some(([c, d]) => c === can && d === chi);

describe('D4 Q5 寶義制專伐日 original 專/伐 twelve day CanChi sets, Q10 Ji military-only, not 八專', () => {
  it('pins original Hán Q5+Q10, source-author corrects old all-day 專 Ji and exact Vietnamese pages', () => {
    for (const [book, sha] of [
      [5, '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4'],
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
    const raw5 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'),
      'utf8',
    );
    const raw10 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
      'utf8',
    );
    expect(raw5).toContain('<pb:KR3g0051_WYG_005-51b>');
    expect(raw5).toContain('<pb:KR3g0051_WYG_005-52a>');
    expect(raw5).toContain('<pb:KR3g0051_WYG_005-52b>');
    expect(raw10).toContain('<pb:KR3g0051_WYG_010-66b>');
    const clean = (s: string) => s.replace(/<pb:[^>]+>|[¶\s\u3000]/g, '');
    expect(clean(raw5)).toContain(
      '伐日者庚午辛巳丙子戊寅己夘癸未癸丑甲申乙酉丁亥壬辰壬戌也專日者甲寅乙夘丁巳丙午庚申辛酉癸亥壬子戊辰戊戌己丑己未',
    );
    expect(clean(raw5)).toContain(
      '按淮南以專日為吉謂以專從事則有功而遁甲則以專日為凶今按專日所忌止在行軍其他固當從淮南並以吉日論',
    );
    expect(clean(raw10)).toContain('專日伐日忌安撫邊境選將訓兵出師與德合赦願併猶忌');
    expect(NGUON_CHUYEN_PHAT_Q5_Q10).toMatchObject({
      ma: 'Q5:專日/伐日',
      tenHan: ['專日', '伐日'],
      banVietQ5: { tap: 1, quyen: 5, trangIn: [450, 451, 452], trangPdf: [457, 458, 459] },
      banVietQ10: { tap: 1, quyen: 10, trangIn: 825, trangPdf: 832 },
      khongDongNhatVoiBatChuyen: true,
      duocPhepXoaKyKhiGapDucHopXaNguyen: false,
      duocKetLuanNgay: false,
    });
    kiemTraNguonChuyenPhatQ5Q10();
  });

  it('60 source sexagenary days × 12 month contexts: 12+12 positive pairs, DISTINCT from 八專, no solar Jie dependence', () => {
    expect(CHUYEN).toHaveLength(12);
    expect(PHAT).toHaveLength(12);
    let countChuyen = 0,
      countPhat = 0;
    for (let i = 0; i < 60; i++) {
      const day = tinhCanChiTheoChiSo(i),
        chuyen = match(CHUYEN, day.can, day.chi),
        phat = match(PHAT, day.can, day.chi);
      if (chuyen) countChuyen++;
      if (phat) countPhat++;
      expect(chuyen && phat).toBe(false);
      for (const month of MONTHS) {
        for (const [name, on, arr] of [
          ['專日', chuyen, CHUYEN],
          ['伐日', phat, PHAT],
        ] as const) {
          const w = doiChieuChuyenPhatNguonQ5Q10(name, day);
          expect(w.ketQuaDieuKien).toBe(expected(on));
          expect(w.capCanChiKhopNguon).toEqual(arr);
          expect(w.thamChieu.map((x) => [x.loaiNguon, x.quyen, x.trang ?? null])).toEqual([
            ['BAN_VIET', 5, 450],
            ['HAN_BAN', 5, null],
            ['BAN_VIET', 10, 825],
            ['HAN_BAN', 10, null],
          ]);
          expect(w.duocPhepXoaKyKhiGapDucHopXaNguyen).toBe(false);
        }
        const context = {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors.tinh({
            chiThang: month,
            canNgay: day.can,
            chiNgay: day.chi,
            dangThoVuong: false,
          }),
        };
        for (const n of military) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[n - 1]!, [], context)!;
          expect(cert.cacMenhDeKy.find((x) => x.chuHan === '專日')?.ketQuaDieuKien).toBe(
            expected(chuyen),
          );
          expect(cert.cacMenhDeKy.find((x) => x.chuHan === '伐日')?.ketQuaDieuKien).toBe(
            expected(phat),
          );
          expect(cert.duocKetLuanNgay).toBe(false);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
              (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
          );
        }
      }
    }
    expect([countChuyen, countPhat]).toEqual([12, 12]);
  }, 30000);

  it('365 real 2026 days: one shared factor pass; exact fixed day Ji, other military sources still UNKNOWN', () => {
    let chuyen = 0,
      phat = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        day = calendar.tinhCanChiNgay(date);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      for (const [name, table] of [
        ['專日', CHUYEN],
        ['伐日', PHAT],
      ] as const) {
        const want = expected(match(table, day.can, day.chi));
        for (const n of military) {
          expect(leaf(b, n, name).ketQuaDieuKien).toBe(want);
          expect(b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
        }
        if (want === 'KHOP_DIEU_KIEN') {
          if (name === '專日') chuyen++;
          else phat++;
        }
      }
    }
    expect(chuyen).toBeGreaterThan(0);
    expect(phat).toBeGreaterThan(0);
  }, 90000);

  it('12 changing Jie ×3 IANA zones ×3 military clauses: fixed-day 專/伐 remain resolvable, monthly other Ji can be UNKNOWN', () => {
    let fixedDayJi = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of JIE) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone),
          day = calendar.tinhCanChiNgay(date);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const n of military) {
          for (const [name, table] of [
            ['專日', CHUYEN],
            ['伐日', PHAT],
          ] as const) {
            expect(leaf(b, n, name).ketQuaDieuKien).toBe(expected(match(table, day.can, day.chi)));
            fixedDayJi++;
          }
          expect(leaf(b, n, '兵禁').ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(leaf(b, n, '大煞').ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        }
      }
    expect(fixedDayJi).toBe(216);
  }, 20000);

  it('missing date UNKNOWN; forged impossible sexagenary pair, fake book clause, or false all-activity Ji rejected', () => {
    expect(doiChieuChuyenPhatNguonQ5Q10('專日', undefined).ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
    expect(() => doiChieuChuyenPhatNguonQ5Q10('八專' as '專日', tinhCanChiTheoChiSo(0))).toThrow(
      'tên thần sai',
    );
    expect(() =>
      doiChieuChuyenPhatNguonQ5Q10('伐日', { can: ThienCan.GIAP, chi: DiaChi.SUU }),
    ).toThrow('vòng 60');
    const c = NGUON_CHUYEN_PHAT_Q5_Q10;
    for (const fake of [
      { ...c, hanQ5: { ...c.hanQ5, sha256: 'FAKE' } },
      { ...c, hanQ5: { ...c.hanQ5, chuyen: c.hanQ5.chuyen.replace('甲寅', '甲子') } },
      { ...c, hanQ5: { ...c.hanQ5, hieuDinh: '按專日忌諸事' } },
      { ...c, hanQ10: { ...c.hanQ10, gapDucHopXaNguyen: '與德合赦願併皆不忌' } },
      { ...c, hanQ10: { ...c.hanQ10, gioiHanKy: '專日伐日忌諸事' } },
      { ...c, banVietQ10: { ...c.banVietQ10, trangIn: 824 } },
      { ...c, khongDongNhatVoiBatChuyen: false },
      { ...c, duocPhepXoaKyKhiGapDucHopXaNguyen: true },
      { ...c, duocKetLuanNgay: true },
    ])
      expect(() => kiemTraNguonChuyenPhatQ5Q10(fake as typeof c)).toThrow('sai 24 CanChi');
  });
});

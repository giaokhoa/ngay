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
  NGUON_BINH_CAM_Q6_Q10,
  doiChieuBinhCamNguonQ6Q10,
  kiemTraNguonBinhCamQ6Q10,
} from './q6-binh-cam-q10-nonwaivable-military-ji';

/** Both independent transcriptions: Vietnamese I in534–535/PDF541–542,
 * Hán Q6 兵禁 正月寅...十二月辰, Q10 in821/PDF828 WYG_010-62b. */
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
  DiaChi.DAN,
  DiaChi.TY,
  DiaChi.TUAT,
  DiaChi.THAN,
  DiaChi.NGO,
  DiaChi.THIN,
  DiaChi.DAN,
  DiaChi.TY,
  DiaChi.TUAT,
  DiaChi.THAN,
  DiaChi.NGO,
  DiaChi.THIN,
];
const TERM: readonly TietKhi[] = [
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
const bundle = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, activities);
const leaf = (q: ReturnType<typeof bundle>, n: number) =>
  q.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find((x) => x.chuHan === '兵禁')!;
const expected = (yes: boolean) => (yes ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');

describe('D4 Q6/Q10 兵禁 original 12-month Ji and nonwaivable even in coincidence with 德合赦願', () => {
  it('pins exact Q6 AND Q10 original bytes, four Vietnamese/Hán anchored refs and separately scoped Dai Sat', () => {
    for (const [n, sha] of [
      [6, 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      [10, '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
    ] as const) {
      const path = resolve(
        process.cwd(),
        `src/sources/source-archive/KR3g0051_${String(n).padStart(3, '0')}.txt`,
      );
      const bytes = readFileSync(path);
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(sha);
      expect(HAN_CORPUS_MANIFEST.find((x) => x.quyen === n)?.sha256).toBe(sha);
    }
    const q6 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_006.txt'),
      'utf8',
    );
    const q10 = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
      'utf8',
    );
    expect(q6).toContain('<pb:KR3g0051_WYG_006-52b>');
    expect(q6).toContain('<pb:KR3g0051_WYG_006-53a>');
    expect(q10).toContain('<pb:KR3g0051_WYG_010-62b>');
    const compact = (s: string) => s.replace(/<pb:[^>]+>|[¶\s\u3000]/g, '');
    expect(compact(q6)).toContain('總要歴曰兵禁者用兵凶辰也其日忌出師振旅閱武教戰');
    expect(compact(q6)).toContain('歴例曰兵禁者正月起寅逆行六陽辰');
    expect(compact(q10)).toContain(
      '兵禁忌安撫邊境選將訓兵出師與德合赦願併猶忌按兵禁取逆義故忌軍事雖與德合赦願併無解於其逆也故猶忌大煞倣此',
    );
    expect(compact(q10)).toContain('大煞忌安撫邊境選將訓兵出師與德合併猶忌(赦願不得/與大煞併)');
    expect(NGUON_BINH_CAM_Q6_Q10).toMatchObject({
      ma: 'Q6:兵禁',
      tenHan: '兵禁',
      khongPhai: ['兵吉', '兵福', '兵寶'],
      banVietQ6: { tap: 1, quyen: 6, trangIn: [534, 535], trangPdf: [541, 542] },
      banVietQ10: { tap: 1, quyen: 10, trangIn: 821, trangPdf: 828 },
      baMucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
      duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen: false,
      duocKetLuanNgay: false,
    });
    kiemTraNguonBinhCamQ6Q10();
  });

  it('12 original Jie months × 60 CanChi = 60 positive/660 negative with all THREE military original Ji clauses', () => {
    let hits = 0,
      misses = 0;
    for (const [i, m] of MONTHS.entries())
      for (let d = 0; d < 60; d++) {
        const chi = DIA_CHI_THEO_THU_TU[d % 12]!;
        const status = expected(chi === JI[i]);
        const w = doiChieuBinhCamNguonQ6Q10(m, chi, true);
        expect(w.ketQuaDieuKien).toBe(status);
        expect(w.chiBinhCam).toBe(JI[i]);
        expect(w.nguon.map((r) => [r.loaiNguon, r.quyen, r.trang ?? null])).toEqual([
          ['BAN_VIET', 6, 534],
          ['HAN_BAN', 6, null],
          ['BAN_VIET', 10, 821],
          ['HAN_BAN', 10, null],
        ]);
        expect(w.ngoaiLeQ10).toBe(
          status === 'KHOP_DIEU_KIEN'
            ? 'CHI_NGUON_BINH_CAM_DUC_HOP_XA_NGUYEN_VAN_KY'
            : 'KHONG_CO_BINH_CAM',
        );
        expect(w.duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen).toBe(false);
        expect(w.duocKetLuanNgay).toBe(false);
        if (status === 'KHOP_DIEU_KIEN') hits++;
        else misses++;
        const can = THIEN_CAN_THEO_THU_TU[d % 10]!;
        const ctx = {
          chiThangTheoTiet: m,
          canChiNgay: { can, chi },
          tietKhiDoiChiThangTrongNgay: [],
          yeuTo: factors.tinh({ chiThang: m, canNgay: can, chiNgay: chi, dangThoVuong: false }),
        };
        for (const n of military) {
          const cert = chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[n - 1]!, [], ctx)!;
          expect(cert.cacMenhDeKy.find((x) => x.chuHan === '兵禁')?.ketQuaDieuKien).toBe(status);
          expect(
            cert.cacMenhDeKy
              .filter((x) => ['專日', '伐日'].includes(x.chuHan))
              .every((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
          ).toBe(true);
          expect(cert.duocKetLuanNgay).toBe(false);
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
              (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
          );
        }
      }
    expect([hits, misses]).toEqual([60, 660]);
  }, 30000);

  it('365 real 2026 civil dates: one shared factor pass, Ji only source and Q10 no-waiver never a final verdict', () => {
    let present = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i),
        b = bundle(date),
        month = b.q10.ngay.chiThangTaiGiuaNgay,
        day = calendar.tinhCanChiNgay(date),
        changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      expect(b.soLanTinhYeuToNgay).toBe(1);
      const expectedJi = changing
        ? 'CHUA_DU_CHUNG_CU'
        : expected(day.chi === JI[MONTHS.indexOf(month)]);
      const w = doiChieuBinhCamNguonQ6Q10(month, day.chi, !changing);
      expect(w.ketQuaDieuKien).toBe(expectedJi);
      for (const n of military) {
        expect(leaf(b, n).ketQuaDieuKien).toBe(expectedJi);
        expect(b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!.duocKetLuanNgay).toBe(false);
        const originalCert = b.q11.theoMuc[n - 1]!.chungNhanTronMenhDeNguon!;
        expect(originalCert.daKhoaToanBoMucQ11TrongNgay).toBe(
          [...originalCert.cacMenhDeNen, ...originalCert.cacMenhDeKy].every(
            (x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
          ),
        );
      }
      if (expectedJi === 'KHOP_DIEU_KIEN') present++;
      expect(w.duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen).toBe(false);
      expect(w.duocKetLuanNgay).toBe(false);
    }
    expect(present).toBeGreaterThan(0);
  }, 90000);

  it('12 changing Jie ×3 IANA zones ×3 original military Ji: 108 UNKNOWN rather than noontime Ji', () => {
    let count = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of TERM) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone),
          b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const n of military) {
          expect(leaf(b, n).ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          count++;
        }
        expect(
          doiChieuBinhCamNguonQ6Q10(
            b.q10.ngay.chiThangTaiGiuaNgay,
            calendar.tinhCanChiNgay(date).chi,
            false,
          ).ngoaiLeQ10,
        ).toBe('CHUA_DU_CHUNG_CU');
      }
    expect(count).toBe(108);
  }, 20000);

  it('no context => UNKNOWN; false Hán/Việt or swapping Dai Sat exemption => hard failure, never a fake military date verdict', () => {
    for (const a of [
      [undefined, DiaChi.DAN, true],
      [DiaChi.DAN, undefined, true],
      [DiaChi.DAN, DiaChi.DAN, false],
      [DiaChi.DAN, DiaChi.DAN, undefined],
    ] as const)
      expect(doiChieuBinhCamNguonQ6Q10(a[0], a[1], a[2])).toMatchObject({
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        ngoaiLeQ10: 'CHUA_DU_CHUNG_CU',
        duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen: false,
        duocKetLuanNgay: false,
      });
    for (const [m, d] of [
      ['FAKE', DiaChi.DAN],
      [DiaChi.DAN, 'FAKE'],
    ] as const)
      expect(() => doiChieuBinhCamNguonQ6Q10(m as DiaChi, d as DiaChi, true)).toThrow(
        'không hợp lệ',
      );
    const c = NGUON_BINH_CAM_Q6_Q10;
    for (const fake of [
      { ...c, hanQ6: { ...c.hanQ6, sha256: 'FAKE' } },
      { ...c, hanQ6: { ...c.hanQ6, quyTacThang: '正月起子逆行六陽辰' } },
      { ...c, banVietQ6: { ...c.banVietQ6, trangIn: [535, 536] } },
      { ...c, hanQ10: { ...c.hanQ10, khongHoaGiai: '與德合赦願併皆不忌' } },
      { ...c, hanQ10: { ...c.hanQ10, lyDo: '按兵吉可化解兵禁' } },
      { ...c, hanQ10: { ...c.hanQ10, loaiKy: '大煞忌軍事' } },
      { ...c, khongDongNhatNgoaiLeDaiSat: 'NGANG_NHAU' },
      { ...c, duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen: true },
      { ...c, duocKetLuanNgay: true },
    ])
      expect(() => kiemTraNguonBinhCamQ6Q10(fake as typeof c)).toThrow('không hóa giải');
  });
});

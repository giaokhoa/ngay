/**
 * A5 M4 / #444 — 38 real legacy routes, no fake book verdict.
 *
 * Route↔Q11 expectations below are manually double-entered from Q11's
 * 73 original headings (Hán KR3g0051_011 WYG_011-6a..25b; Việt I in844–862)
 * and the product's registered legacy URL names. These are migration keys,
 * NOT 38 production book-level oracles.
 *
 * Focused tests executed locally (5 passed, 2 TODO); CI is prohibited.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { DANH_MUC_73_DUNG_SU_Q11 } from '../../../api/src/sources/hiep-ky-q11-73-sections';
import type { DanhMucDungSuQ11Api } from './book';
import { taoLinkNguonTheoVertical, timMucNguonQ11TheoVertical } from './canonical-legacy-crosswalk';
import {
  taoDuongDanTraNguonTheoNgay,
  taoDuongDanTraNguonTheoViecTrongNgay,
} from './source-deep-links';
import { nhanDauHieuNgayLegacy } from './legacy-date-indication';
import { kiemTraOutcomeNguonQ11ChuaDuKetLuan } from './book-outcome';
import { CanhBaoDanhGiaLegacy } from '../components/legacy-evaluation-notice';
import { DUONG_DAN } from '../routes';

const EXPECTED_Q11_TO_ROUTE = [
  [1, 'TE_TU'],
  [2, 'CAU_PHUC'],
  [3, 'CAU_TU'],
  [15, 'KHANH_THUONG'],
  [16, 'YEN_HOI'],
  [17, 'NHAP_HOC'],
  [18, 'QUAN_DAI'],
  [19, 'XUAT_HANH'],
  [27, 'CUOI_HOI'],
  [29, 'DI_CHUYEN'],
  [31, 'AN_GIUONG'],
  [32, 'GIAI_TRU'],
  [33, 'TAM_GOI'],
  [34, 'CHINH_DUNG_CAT_TOC'],
  [35, 'SUA_MONG_TAY_CHAN'],
  [36, 'CAU_Y_TRI_BENH'],
  [37, 'CHUA_MAT'],
  [39, 'MAY_DO'],
  [41, 'SUA_CUNG_THAT'],
  [44, 'DONG_THO'],
  [51, 'KHAI_TRUONG'],
  [52, 'LAP_KHE_UOC_GIAO_DICH'],
  [53, 'NAP_TAI'],
  [54, 'MO_KHO_XUAT_HANG_TIEN'],
  [55, 'SUA_BUONG_SAN_PHU'],
  [57, 'DAT_COI_XAY_GIA'],
  [59, 'QUET_DON_NHA_CUA'],
  [60, 'TRANG_TRI_TUONG'],
  [61, 'SUA_SANG_DUONG_SA'],
  [62, 'PHA_NHA_HUY_TUONG'],
  [64, 'TROC_NA_BAT_BO'],
  [67, 'DI_THUYEN_VUOT_SONG_NUOC'],
  [68, 'TRONG_TROT'],
  [69, 'CHAN_THA_GIA_SUC_GIA_CAM'],
  [70, 'NHAN_NAP_GIA_SUC'],
  [71, 'PHA_VO_DAT'],
  [72, 'AN_TANG'],
  [73, 'CAI_TANG_KHAI_TOAN'],
] as const;
const NAV = new Set(['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU']);
const SECTION = (n: number) => 'Q11:SECTION_' + String(n).padStart(2, '0');
function catalog(): DanhMucDungSuQ11Api {
  return {
    quyen: 11,
    loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY',
    soMuc: 73,
    soMucCoVertical: 38,
    soMucChuaCoVertical: 35,
    muc: DANH_MUC_73_DUNG_SU_Q11.map((item) => ({
      so: item.so,
      maMucNguon: item.maMucNguon,
      tieuDeHan: item.tieuDeHan,
      tenHan: item.tenHan,
      trangHanMoDau: item.trangHanMoDau,
      coVerticalHienTai: item.coVerticalHienTai,
      ...(item.maVerticalHienTai ? { maVerticalHienTai: item.maVerticalHienTai } : {}),
    })),
  };
}

describe('A5 M4: all 38 existing URL aliases are traceable to exactly one Q11 heading', () => {
  it('compares every route/source pair to a manually enumerated migration ledger', () => {
    expect(EXPECTED_Q11_TO_ROUTE).toHaveLength(38);
    const actualKeys = Object.keys(DUONG_DAN).filter((key) => !NAV.has(key));
    expect(actualKeys).toHaveLength(38);
    expect(new Set(actualKeys)).toEqual(new Set(EXPECTED_Q11_TO_ROUTE.map((row) => row[1])));
    const source = catalog();
    for (const [n, key] of EXPECTED_Q11_TO_ROUTE) {
      expect(DANH_MUC_73_DUNG_SU_Q11[n - 1]?.maVerticalHienTai).toBe(key);
      expect(timMucNguonQ11TheoVertical(source, key)).toBe(SECTION(n));
      const path = DUONG_DAN[key as keyof typeof DUONG_DAN];
      expect(path).toMatch(/^\/[a-z-]+$/);
      expect(path).not.toBe('/chon-ngay');
    }
    expect(source.muc.filter((item) => !item.coVerticalHienTai)).toHaveLength(35);
  });

  it('all 38 links to source-only J2 preserve the original section/month, never DOB or score', () => {
    const source = catalog();
    for (const [n, route] of EXPECTED_Q11_TO_ROUTE) {
      const path = taoLinkNguonTheoVertical(source, route, '2028-02');
      expect(path).not.toBeNull();
      const [base, query] = path!.split('?');
      expect(base).toBe('/chon-ngay');
      const params = new URLSearchParams(query);
      expect(params.get('maMucNguon')).toBe(SECTION(n));
      expect(params.get('tuNgay')).toBe('2028-02-01');
      expect(params.get('denNgay')).toBe('2028-02-29');
      for (const forbidden of [
        'ngaySinh',
        'TOT',
        'TRUNG_BINH',
        'DAI_KY',
        'chuaKetLuan',
        'selectedDate',
      ]) {
        expect(params.has(forbidden)).toBe(false);
      }
    }
  });

  it('legacy labels stay provisional while all 38 routes share a visible disclaimer', () => {
    expect(nhanDauHieuNgayLegacy('TOT')).toBe('Có dấu hiệu thuận');
    expect(nhanDauHieuNgayLegacy('TRUNG_BINH')).toBe('Chưa rõ');
    expect(nhanDauHieuNgayLegacy('DAI_KY')).toBe('Có dấu hiệu cản trở');
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <CanhBaoDanhGiaLegacy />
      </MemoryRouter>,
    );
    expect(markup).toContain('chưa phải ngày tốt/xấu theo toàn bộ sách');
    expect(markup).toContain('Nhãn Tốt, Trung bình, Nên tránh và Đại kỵ');
    expect(markup).toContain('không có chứng cứ không đồng nghĩa ngày xấu');
    expect(markup).toContain('href="/lich"');
    expect(markup).toContain('href="/tra-cuu"');
  });

  it('rejects legacy TOT/TRUNG_BINH/DAI_KY as a book-source selected-day outcome', () => {
    const id = SECTION(36);
    const day = '2028-02-29';
    const gate = ['Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'];
    const book = {
      maDungSu: id,
      ngayIso: day,
      ruleRevision: 'Q10:' + 'a'.repeat(64) + ';Q11:' + 'b'.repeat(64),
      trangThaiChungMinh: 'CHUA_KHOA_NGUON',
      phoChu: { loai: 'CHUA_KET_LUAN' },
      khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
      bangChung: {
        nguon: [],
        yeuTo: [],
        quyTacQ11: [],
        quyTacQ10: [],
        quyTacBiBoQua: [],
        thieuDauVao: [],
        gioiHanPhamVi: 'SOURCE_ONLY_Q11_NOT_Q10_VERDICT: ' + gate.join('; '),
      },
    };
    expect(kiemTraOutcomeNguonQ11ChuaDuKetLuan(book, id, day, gate)).toBe(true);
    for (const old of ['TOT', 'TRUNG_BINH', 'DAI_KY'] as const) {
      expect(
        kiemTraOutcomeNguonQ11ChuaDuKetLuan({ ...book, trangThaiChungMinh: old }, id, day, gate),
      ).toBe(false);
      expect(
        kiemTraOutcomeNguonQ11ChuaDuKetLuan({ ...book, phoChu: { loai: old } }, id, day, gate),
      ).toBe(false);
      expect(
        kiemTraOutcomeNguonQ11ChuaDuKetLuan({ ...book, khaNangTuyenChon: old }, id, day, gate),
      ).toBe(false);
    }
  });

  it('J1→J2/J4 maintains exact book section and civil day, no personal data', () => {
    for (const day of ['2026-02-04', '2026-11-29', '2028-02-29']) {
      for (const n of [2, 36, 55, 68, 71]) {
        const id = SECTION(n);
        const j2 = taoDuongDanTraNguonTheoViecTrongNgay(day, id);
        const j4 = taoDuongDanTraNguonTheoNgay(day, id);
        const j2Params = new URLSearchParams(j2.split('?')[1]);
        const j4Params = new URLSearchParams(j4.split('?')[1]);
        expect(j2Params.get('tuNgay')).toBe(day);
        expect(j2Params.get('denNgay')).toBe(day);
        expect(j2Params.get('maMucNguon')).toBe(id);
        expect(j4Params.get('ngayDanSu')).toBe(day);
        expect(j4Params.get('maMucNguon')).toBe(id);
        expect(j2).not.toContain('ngaySinh');
        expect(j4).not.toContain('ngaySinh');
      }
    }
  });

  it.todo(
    'D6 integrator defect: J1/J2/J4 links must preserve explicit IANA muiGio; source-deep-links helpers currently omit the timezone parameter entirely',
  );
  it.todo(
    'D5 source-pages client must reject any forged revision SHA or unsupported trangThaiChungMinh, not merely match 64 hex and reject DA_KHOA_TRONG_PHAM_VI',
  );
});

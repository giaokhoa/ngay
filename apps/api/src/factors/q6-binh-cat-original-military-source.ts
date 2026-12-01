import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Original Q6 兵吉 is FOUR branch days for each of the 12 Jie months.
 * NOT Q4 兵福 on 建 or 兵寶 on 除; NOT a military date verdict.
 * Vietnamese T1 pp504–505/PDF511–512, pinned Hán WYG_006-28b..29a.
 */
export const NGUON_BINH_CAT_Q6 = {
  tenHan: '兵吉',
  tenKhongPhaiAlias: ['兵福', '兵寶'],
  chuHanBang12Thang:
    '歴例曰兵吉者正月子丑寅卯二月亥子丑寅三月戌亥子丑四月酉戌亥子五月申酉戌亥六月未申酉戌七月午未申酉八月巳午未申九月辰巳午未十月夘辰巳午十一月寅夘辰巳十二月丑寅夘辰',
  chuHanBinh: '按兵吉者皆太陽後四辰也',
  trangViet: [504, 505],
  trangPdf: [511, 512],
  hanFile: 'KR3g0051_006.txt',
  hanSha256: 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a',
  revision: KANRIPO_KR3G0051_REVISION,
  folio: 'WYG_006-28b..29a',
  mucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
  duocKetLuanNgay: false,
} as const;

/** Source TABLE, not hardcoded civil dates. The exact four columns are
 * transcribed from the original Vietnamese illustration and Lịch lệ prose,
 * independently tested against the pinned Hán 12-segment text. */
const BINH_CAT_THANG: Readonly<Record<DiaChi, readonly [DiaChi, DiaChi, DiaChi, DiaChi]>> = {
  [DiaChi.DAN]: [DiaChi.TY, DiaChi.SUU, DiaChi.DAN, DiaChi.MAO],
  [DiaChi.MAO]: [DiaChi.HOI, DiaChi.TY, DiaChi.SUU, DiaChi.DAN],
  [DiaChi.THIN]: [DiaChi.TUAT, DiaChi.HOI, DiaChi.TY, DiaChi.SUU],
  [DiaChi.TI]: [DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI, DiaChi.TY],
  [DiaChi.NGO]: [DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT, DiaChi.HOI],
  [DiaChi.MUI]: [DiaChi.MUI, DiaChi.THAN, DiaChi.DAU, DiaChi.TUAT],
  [DiaChi.THAN]: [DiaChi.NGO, DiaChi.MUI, DiaChi.THAN, DiaChi.DAU],
  [DiaChi.DAU]: [DiaChi.TI, DiaChi.NGO, DiaChi.MUI, DiaChi.THAN],
  [DiaChi.TUAT]: [DiaChi.THIN, DiaChi.TI, DiaChi.NGO, DiaChi.MUI],
  [DiaChi.HOI]: [DiaChi.MAO, DiaChi.THIN, DiaChi.TI, DiaChi.NGO],
  [DiaChi.TY]: [DiaChi.DAN, DiaChi.MAO, DiaChi.THIN, DiaChi.TI],
  [DiaChi.SUU]: [DiaChi.SUU, DiaChi.DAN, DiaChi.MAO, DiaChi.THIN],
};

export interface ChungCuBinhCatQ6 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  cacChiBinhCat: readonly DiaChi[] | null;
  nguon: readonly ThamChieuNguon[];
  duocKetLuanNgay: false;
}

export function kiemTraNguonBinhCatKhongGopBinhPhucBaoQ6(
  src: typeof NGUON_BINH_CAT_Q6 = NGUON_BINH_CAT_Q6,
): void {
  const manifest = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 6);
  const months: readonly DiaChi[] = [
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
  if (
    !manifest ||
    manifest.sha256 !== src.hanSha256 ||
    manifest.tep !== src.hanFile ||
    manifest.revision !== src.revision ||
    src.tenHan !== '兵吉' ||
    src.tenKhongPhaiAlias.join(',') !== '兵福,兵寶' ||
    src.chuHanBang12Thang !==
      '歴例曰兵吉者正月子丑寅卯二月亥子丑寅三月戌亥子丑四月酉戌亥子五月申酉戌亥六月未申酉戌七月午未申酉八月巳午未申九月辰巳午未十月夘辰巳午十一月寅夘辰巳十二月丑寅夘辰' ||
    src.chuHanBinh !== '按兵吉者皆太陽後四辰也' ||
    src.trangViet.join(',') !== '504,505' ||
    src.trangPdf.join(',') !== '511,512' ||
    src.folio !== 'WYG_006-28b..29a' ||
    src.hanFile !== 'KR3g0051_006.txt' ||
    src.hanSha256 !== 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a' ||
    src.mucQ11.join(',') !== 'Q11:SECTION_20,Q11:SECTION_21,Q11:SECTION_22' ||
    src.duocKetLuanNgay !== false ||
    Object.keys(BINH_CAT_THANG).length !== 12
  )
    throw new Error('Q6 兵吉: bảng gốc/tên quân sự hoặc phạm vi nguồn bị giả');
  for (const [i, m] of months.entries()) {
    const row = BINH_CAT_THANG[m];
    // Independent invariant: four consecutive branches, first goes
    // backward by one for every successive solar month from 正月子.
    const first = (12 - i) % 12;
    if (
      !row ||
      row.length !== 4 ||
      row.some((branch, j) => branch !== DIA_CHI_THEO_THU_TU[(first + j) % 12])
    )
      throw new Error('Q6 兵吉: bảng tháng không còn theo 12 dòng nguyên thư');
  }
}

export function doiChieuBinhCatNguonQ6(
  chiThang: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  daKhoaKhongDoiChiThangTrongNgay: boolean | undefined,
): Readonly<ChungCuBinhCatQ6> {
  kiemTraNguonBinhCatKhongGopBinhPhucBaoQ6();
  const nguon: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 6,
      trang: 504,
      muc: 'Binh Cát',
      tenGoc: '兵吉',
      daXacMinh: true,
      ghiChu:
        'Tập I in504–505/PDF511–512: Lịch lệ 12 tháng × 4 Chi; Thích ý sau Thái dương 4 thời; không phải Binh Phúc/Binh Bảo.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 6,
      muc: '兵吉',
      tenGoc: '兵吉',
      daXacMinh: true,
      ghiChu:
        'Kanripo pinned WYG_006-28b..29a: 歴例正月子丑寅卯...十二月丑寅夘辰, 按太陽後四辰; không phán Q10.',
    },
  ];
  if (daKhoaKhongDoiChiThangTrongNgay !== true || chiThang === undefined || chiNgay === undefined)
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      cacChiBinhCat: null,
      nguon,
      duocKetLuanNgay: false,
    };
  if (!DIA_CHI_THEO_THU_TU.includes(chiThang) || !DIA_CHI_THEO_THU_TU.includes(chiNgay))
    throw new Error('Q6 兵吉: Chi ngày/tháng ngoài Địa Chi');
  const cacChiBinhCat = BINH_CAT_THANG[chiThang];
  return {
    ketQuaDieuKien: cacChiBinhCat.includes(chiNgay) ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    cacChiBinhCat,
    nguon,
    duocKetLuanNgay: false,
  };
}

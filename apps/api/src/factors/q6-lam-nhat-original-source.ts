import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Q6 臨日: the authors expressly REJECT 樞要歴's '忌臨民訴訟'.
 * Source: Hán WYG_006-6b..7a and Vietnamese Tập I p479–480/PDF486–487.
 * Month is the stable SOLAR Jie month, not modern lunar-month number.
 * Not a Q10 calendar-annotation authorization or a new factor identity.
 */
export const NGUON_LAM_NHAT_Q6 = {
  tenHan: '臨日',
  chuHanNguonThang:
    '歴例曰臨日者正月午二月亥三月申四月丑五月戌六月夘七月子八月巳九月寅十月未十一月辰十二月酉',
  chuHanYeuToAm: '樞要歴曰臨日者上臨下之義也其日忌臨民訴訟',
  chuHanBacCachKy: '是宜為臨民受訟之吉占乃樞要歴以為忌者蓋誤也',
  trangViet: [479, 480],
  trangPdf: [486, 487],
  hanFile: 'KR3g0051_006.txt',
  hanSha256: 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a',
  folio: 'WYG_006-6b..7a',
  revision: KANRIPO_KR3G0051_REVISION,
  sections: ['Q11:SECTION_04', 'Q11:SECTION_05', 'Q11:SECTION_23', 'Q11:SECTION_24'],
  duocKetLuanNgay: false,
} as const;

/** 十二個節月, beginning 寅 as the first solar month.
 * Every entry is copied independently from the original 12-month Q6 list.
 */
const CHI_LAM_NHAT_THEO_CHI_THANG: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.NGO,
  [DiaChi.MAO]: DiaChi.HOI,
  [DiaChi.THIN]: DiaChi.THAN,
  [DiaChi.TI]: DiaChi.SUU,
  [DiaChi.NGO]: DiaChi.TUAT,
  [DiaChi.MUI]: DiaChi.MAO,
  [DiaChi.THAN]: DiaChi.TY,
  [DiaChi.DAU]: DiaChi.TI,
  [DiaChi.TUAT]: DiaChi.DAN,
  [DiaChi.HOI]: DiaChi.MUI,
  [DiaChi.TY]: DiaChi.THIN,
  [DiaChi.SUU]: DiaChi.DAU,
};

export interface ChungCuLamNhatQ6 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiLamNhat: DiaChi | null;
  nguon: readonly ThamChieuNguon[];
  duocKetLuanNgay: false;
}

export function kiemTraNguonLamNhatKhongNhanKyQ6(
  src: typeof NGUON_LAM_NHAT_Q6 = NGUON_LAM_NHAT_Q6,
): void {
  const manifest = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 6);
  const expected: readonly DiaChi[] = [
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
    manifest.tep !== src.hanFile ||
    manifest.sha256 !== src.hanSha256 ||
    manifest.revision !== src.revision ||
    src.tenHan !== '臨日' ||
    src.chuHanNguonThang !==
      '歴例曰臨日者正月午二月亥三月申四月丑五月戌六月夘七月子八月巳九月寅十月未十一月辰十二月酉' ||
    src.chuHanYeuToAm !== '樞要歴曰臨日者上臨下之義也其日忌臨民訴訟' ||
    src.chuHanBacCachKy !== '是宜為臨民受訟之吉占乃樞要歴以為忌者蓋誤也' ||
    src.hanFile !== 'KR3g0051_006.txt' ||
    src.hanSha256 !== 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a' ||
    src.folio !== 'WYG_006-6b..7a' ||
    src.trangViet.join(',') !== '479,480' ||
    src.trangPdf.join(',') !== '486,487' ||
    src.sections.join(',') !== 'Q11:SECTION_04,Q11:SECTION_05,Q11:SECTION_23,Q11:SECTION_24' ||
    src.duocKetLuanNgay !== false ||
    Object.keys(CHI_LAM_NHAT_THEO_CHI_THANG).length !== 12 ||
    months.some((month, i) => CHI_LAM_NHAT_THEO_CHI_THANG[month] !== expected[i])
  )
    throw new Error('Q6 臨日: bảng 12 tháng hoặc bản đính chính cát/Kị bị sửa khác nguyên thư');
}

export function doiChieuLamNhatNguonQ6(
  chiThang: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  daKhoaCaNgayKhongGiaoTiet: boolean | undefined,
): Readonly<ChungCuLamNhatQ6> {
  kiemTraNguonLamNhatKhongNhanKyQ6();
  const nguon: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 6,
      trang: 479,
      muc: 'Ngày Lâm (Lâm nhật)',
      tenGoc: '臨日',
      daXacMinh: true,
      ghiChu:
        'Tập I p479–480/PDF486–487: 12 tháng từ Giêng Ngọ tới Chạp Dậu; Thích ý bác “Lâm nhật là Kị”.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 6,
      muc: '臨日',
      tenGoc: '臨日',
      daXacMinh: true,
      ghiChu:
        'Pinned Kanripo WYG_006-6b..7a, 歴例曰臨日者正月午...十二月酉; 是宜為臨民受訟之吉占, 舊說忌者蓋誤也.',
    },
  ];
  if (daKhoaCaNgayKhongGiaoTiet !== true || chiThang === undefined || chiNgay === undefined)
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      chiLamNhat: null,
      nguon,
      duocKetLuanNgay: false,
    };
  if (!DIA_CHI_THEO_THU_TU.includes(chiThang) || !DIA_CHI_THEO_THU_TU.includes(chiNgay))
    throw new Error('Q6 臨日: Chi ngày/tháng phải thuộc 12 Địa Chi');
  const chiLamNhat = CHI_LAM_NHAT_THEO_CHI_THANG[chiThang];
  return {
    ketQuaDieuKien: chiNgay === chiLamNhat ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiLamNhat,
    nguon,
    duocKetLuanNgay: false,
  };
}

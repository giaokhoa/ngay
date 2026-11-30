import { DiaChi } from '../calendar/domain/earthly-branch';
import { LoaiNguon } from '../sources/source-reference';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTheoChiThang } from './factor-definition';
import { DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4 } from './q4-shared-position-definitions';

/**
 * Q4 original 12-month vectors. These are transcribed independently
 * of the shared production source table so position swaps fail closed.
 * Month axis: 寅卯辰巳午未申酉戌亥子丑.
 */
const YEM: readonly DiaChi[] = [
  DiaChi.TUAT,
  DiaChi.DAU,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.NGO,
  DiaChi.TI,
  DiaChi.THIN,
  DiaChi.MAO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.TY,
  DiaChi.HOI,
];
const DOI: readonly DiaChi[] = [
  DiaChi.THIN,
  DiaChi.MAO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.TY,
  DiaChi.HOI,
  DiaChi.TUAT,
  DiaChi.DAU,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.NGO,
  DiaChi.TI,
];
const MONTHS = [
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
] as const;

export interface ChinhBienThangQ4 {
  ma: MaYeuTo;
  tenHan: string;
  trangViet: 347 | 353;
  /** Source leaf and exact original sentence; not from a current factor row. */
  folio: 'WYG_004-47a' | 'WYG_004-49a' | 'WYG_004-50b';
  trichHan: string;
  nhomViTri: 'NGUYET_YEM_DIA_HOA' | 'YEM_DOI_LUC_NGHI_CHIEU_DIEU';
  /** Factor sharing position does NOT share Yi/Ji semantics. */
  duocPhepKetLuanNgay: false;
}

export const CHUNG_BAN_5_THANG_Q4: readonly ChinhBienThangQ4[] = [
  {
    ma: MaYeuTo.NGUYET_YEM,
    tenHan: '月厭',
    trangViet: 347,
    folio: 'WYG_004-47a',
    trichHan: '正月在戌逆行十二辰',
    nhomViTri: 'NGUYET_YEM_DIA_HOA',
    duocPhepKetLuanNgay: false,
  },
  {
    ma: MaYeuTo.DIA_HOA,
    tenHan: '地火',
    trangViet: 347,
    folio: 'WYG_004-49a',
    trichHan: '地火者正月起戌逆行十二辰',
    nhomViTri: 'NGUYET_YEM_DIA_HOA',
    duocPhepKetLuanNgay: false,
  },
  {
    ma: MaYeuTo.YEM_DOI,
    tenHan: '厭對',
    trangViet: 353,
    folio: 'WYG_004-50b',
    trichHan: '厭對者正月起辰逆行十',
    nhomViTri: 'YEM_DOI_LUC_NGHI_CHIEU_DIEU',
    duocPhepKetLuanNgay: false,
  },
  {
    ma: MaYeuTo.LUC_NGHI,
    tenHan: '六儀',
    trangViet: 353,
    folio: 'WYG_004-50b',
    trichHan: '六儀者月中吉神也',
    nhomViTri: 'YEM_DOI_LUC_NGHI_CHIEU_DIEU',
    duocPhepKetLuanNgay: false,
  },
  {
    ma: MaYeuTo.CHIEU_DIEU,
    tenHan: '招搖',
    trangViet: 353,
    folio: 'WYG_004-50b',
    trichHan: '招搖忌乘船渡水',
    nhomViTri: 'YEM_DOI_LUC_NGHI_CHIEU_DIEU',
    duocPhepKetLuanNgay: false,
  },
] as const;

/** No executable date evaluator: only checks independent source vectors. */
export function kiemTraNamChungBanThangQ4(
  definitions: readonly DinhNghiaYeuToTheoChiThang[] = DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4,
): readonly string[] {
  const errors: string[] = [];
  const pin = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 4);
  if (
    pin?.tep !== 'KR3g0051_004.txt' ||
    pin?.sha256 !== 'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae'
  )
    errors.push('Sai source Hán Q4 cho bảng 月厭/厭對');
  if (
    CHUNG_BAN_5_THANG_Q4.length !== 5 ||
    new Set(CHUNG_BAN_5_THANG_Q4.map((x) => x.ma)).size !== 5 ||
    MONTHS.length !== 12 ||
    YEM.length !== 12 ||
    DOI.length !== 12
  )
    errors.push('Bảng 5 chứng bản tháng Q4 thiếu hoặc trùng nguồn');
  for (const clause of CHUNG_BAN_5_THANG_Q4) {
    const matches = definitions.filter((x) => x.ma === clause.ma);
    if (matches.length !== 1) {
      errors.push('Không duy nhất định nghĩa Q4: ' + clause.ma);
      continue;
    }
    const row = matches[0]!;
    const expected = clause.nhomViTri === 'NGUYET_YEM_DIA_HOA' ? YEM : DOI;
    if (
      Object.keys(row.chiNgayTheoChiThang).length !== 12 ||
      MONTHS.some((month, i) => {
        const values = row.chiNgayTheoChiThang[month];
        return !Array.isArray(values) || values.length !== 1 || values[0] !== expected[i];
      })
    )
      errors.push('Q4 sai vị trí Chi ngày/tháng âm lịch gốc: ' + clause.ma);
    if (
      row.nguon.length !== 2 ||
      row.nguon[0]?.loaiNguon !== LoaiNguon.BAN_VIET ||
      row.nguon[0]?.tap !== 1 ||
      row.nguon[0]?.quyen !== 4 ||
      row.nguon[0]?.trang !== clause.trangViet ||
      row.nguon[0]?.tenGoc !== clause.tenHan ||
      row.nguon[0]?.daXacMinh !== true ||
      row.nguon[1]?.loaiNguon !== LoaiNguon.HAN_BAN ||
      row.nguon[1]?.quyen !== 4 ||
      row.nguon[1]?.tenGoc !== clause.tenHan ||
      row.nguon[1]?.daXacMinh !== true
    )
      errors.push('Q4 sai source ref tháng song bản: ' + clause.ma);
    if (clause.duocPhepKetLuanNgay !== false) {
      errors.push('Nguồn vị trí Q4 không phải oracle ngày: ' + clause.ma);
    }
  }
  // Semantic counterexample is pinned in Hán WYG_004-51a/51b:
  // 厭對忌嫁娶 while 六儀宜視事臨官, despite exactly shared position.
  return errors;
}

import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import { LoaiNguon, type ThamChieuNguon } from './source-reference';

/**
 * Q33 論開山立向與修山修向不同.
 *
 * READ visually from user-provided Vietnamese Tập II, printed pp742–743,
 * PDF pp745–746. Independently compared exact WYG_032-39b..40b text
 * of pinned Kanripo KR3g0051_032.txt.
 *
 * This is a source-backed classification of circumstances, NOT a divination
 * rule or proof that a certain civil day is safe.
 */
export type TinhHuongTuTaoQ33 =
  | 'KHAI_SON_LAP_HUONG_MOI'
  | 'TU_SON_NHA_CU_PHIA_SAU'
  | 'TU_HUONG_NHA_CU_PHIA_TRUOC'
  | 'TU_PHUONG_CO_NHA_BAO_QUANH'
  | 'CHUA_KHOA_PHAM_VI_THUC_TE';

export type MaMenhDeTuTaoQ33 =
  | 'Q33:KHAI_SON_LAP_HUONG:MOI'
  | 'Q33:TU_SON:SAU_NHA_CU'
  | 'Q33:TU_HUONG:TRUOC_NHA_CU'
  | 'Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU'
  | 'Q33:TU_TAO:CHU_NHA_KHONG_LOI'
  | 'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG'
  | 'Q33:TU_SON:TAM_SAT_O_HUONG'
  | 'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON';

export interface MenhDeTuTaoNguonQ33 {
  id: MaMenhDeTuTaoQ33;
  ten: string;
  scope: 'MOI' | 'TU_SON' | 'TU_HUONG' | 'TU_PHUONG' | 'TRUNG_CUNG' | 'CHU_NHA';
  dieuKienNguon: string;
  trangViet: 742 | 743;
  trangPdfViet: 745 | 746;
  trangHan: 'WYG_032-39b' | 'WYG_032-40a' | 'WYG_032-40b';
  trichHan: string;
  thamChieu: readonly [ThamChieuNguon, ThamChieuNguon];
  trangThai: 'VIET_HAN_DA_DOI_CHIEU_CHUA_CO_ORACLE';
  duocPhepKetLuanNgay: false;
}

type MenhDeRaw = Omit<
  MenhDeTuTaoNguonQ33,
  'thamChieu' | 'trangPdfViet' | 'trangThai' | 'duocPhepKetLuanNgay'
>;

const MENH_DE_GOC: readonly MenhDeRaw[] = [
  {
    id: 'Q33:KHAI_SON_LAP_HUONG:MOI',
    ten: 'Làm mới, khai sơn lập hướng',
    scope: 'MOI',
    dieuKienNguon:
      'Xây mới hoặc dựng lại theo nghĩa khai sơn lập hướng; Hán nói không đồng thời luận hung thần tu phương năm/tháng.',
    trangViet: 742,
    trangHan: 'WYG_032-39b',
    trichHan: '凡鼎新開居倒堂豎造皆謂開山立向則單論開山立',
  },
  {
    id: 'Q33:TU_SON:SAU_NHA_CU',
    ten: 'Tu sơn, sửa sau nhà đang ở',
    scope: 'TU_SON',
    dieuKienNguon:
      'Nhà chủ đã có người ở, sửa phía sau: không phải khai sơn; xét thần khai sơn và tu phương, giữ ngoại lệ sơn/hướng riêng.',
    trangViet: 742,
    trangHan: 'WYG_032-39b',
    trichHan: '住屋欲扵屋後修造謂之修山不名開山則忌開山凶',
  },
  {
    id: 'Q33:TU_HUONG:TRUOC_NHA_CU',
    ten: 'Tu hướng, sửa phía trước nhà đang ở',
    scope: 'TU_HUONG',
    dieuKienNguon:
      'Tu tạo phía trước nhà cũ gọi tu hướng, không gọi lập hướng; phải kể thần lập hướng và tu phương.',
    trangViet: 742,
    trangHan: 'WYG_032-40a',
    trichHan: '住屋前修造謂之修向不名立向則忌立',
  },
  {
    id: 'Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU',
    ten: 'Cả trước và sau chỗ sửa đều còn nhà',
    scope: 'TRUNG_CUNG',
    dieuKienNguon:
      'Chỗ sửa có nhà cả phía trước lẫn phía sau, ngoài các phương phải kể hung thần Trung cung; không tự xét một hướng duy nhất.',
    trangViet: 742,
    trangHan: 'WYG_032-40a',
    trichHan: '外其餘不必忌矣若所修之處前後還有屋則又兼中',
  },
  {
    id: 'Q33:TU_TAO:CHU_NHA_KHONG_LOI',
    ten: 'Nhà hiện ở của chủ sửa không lợi, cần sửa gấp',
    scope: 'CHU_NHA',
    dieuKienNguon:
      'Sách nói có thể tránh sang chỗ ở khác cho tới khi sửa xong; không lấy đây làm phép bảo đảm cát/hung của ngày.',
    trangViet: 743,
    trangHan: 'WYG_032-40a',
    trichHan: '修山修向修方看與修主住房利否如與住房不利又',
  },
  {
    id: 'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
    ten: 'Tu sơn/tu hướng còn xét thần sát tu phương',
    scope: 'TU_PHUONG',
    dieuKienNguon:
      'Bản Hán phân biệt tu sơn/tu hướng cần kiêm tránh phương sát; khai sơn lập hướng mới không luận phương sát giống hệt.',
    trangViet: 743,
    trangHan: 'WYG_032-40b',
    trichHan: '凡修山修向者必要兼避方煞惟新開山立向者不論',
  },
  {
    id: 'Q33:TU_SON:TAM_SAT_O_HUONG',
    ten: 'Tu sơn khi Tam sát đến hướng',
    scope: 'TU_SON',
    dieuKienNguon:
      'Sách nêu tu sơn có Tam sát ở hướng cũng không được bỏ qua và có điều kiện tháng; không tự sinh cách tính Tam sát.',
    trangViet: 743,
    trangHan: 'WYG_032-40b',
    trichHan: '修山而忌三煞在向者蓋三煞在向亦凶必俟',
  },
  {
    id: 'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON',
    ten: 'Tu hướng khi Tam sát hoặc Tuế phá đến sơn',
    scope: 'TU_HUONG',
    dieuKienNguon:
      'Sách nêu tu hướng còn phải xét Tam sát/Tuế phá ở sơn; không chỉ nhìn mặt tiền hoặc bỏ điều kiện của sơn.',
    trangViet: 743,
    trangHan: 'WYG_032-40b',
    trichHan: '修向而忌三煞嵗破在山者蓋',
  },
];

function thamChieuViet(trangViet: 742 | 743): ThamChieuNguon {
  return {
    loaiNguon: LoaiNguon.BAN_VIET,
    tap: 2,
    quyen: 33,
    trang: trangViet,
    muc: 'Bàn về khai sơn lập hướng không giống với tu sơn, tu hướng',
    daXacMinh: true,
    ghiChu: 'Đọc trực tiếp Tập II PDF trang ' + (trangViet + 3) + ', in ' + trangViet,
  };
}

function thamChieuHan(row: MenhDeRaw): ThamChieuNguon {
  return {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 33,
    muc: '論開山立向與修山修向不同',
    tenGoc: '論開山立向與修山修向不同',
    daXacMinh: true,
    ghiChu: row.trangHan + ': ' + row.trichHan,
  };
}

export const MENH_DE_TU_TAO_Q33: readonly MenhDeTuTaoNguonQ33[] = MENH_DE_GOC.map((row) => ({
  ...row,
  trangPdfViet: (row.trangViet + 3) as 745 | 746,
  thamChieu: [thamChieuViet(row.trangViet), thamChieuHan(row)],
  trangThai: 'VIET_HAN_DA_DOI_CHIEU_CHUA_CO_ORACLE',
  duocPhepKetLuanNgay: false,
}));

export type YeuCauKhaoSatTuTaoQ33 =
  | { loai: 'LAM_MOI'; viTriTuSua?: never; nhaHaiPhia?: never }
  | {
      loai: 'SUA_NHA_DANG_O';
      viTriTuSua?: 'PHIA_SAU' | 'PHIA_TRUOC' | 'KHAC';
      nhaHaiPhia?: boolean;
    };

export interface KetQuaPhanLoaiTuTaoNguonQ33 {
  loai: TinhHuongTuTaoQ33;
  maMenhDePhaiDoc: readonly MaMenhDeTuTaoQ33[];
  /** Source evidence only, not a Q2/Q3/Q8/Q10 spatial decision. */
  duocPhepKetLuanNgay: false;
}

/**
 * D1.5 intake ONLY. An unknown position is not silently treated as
 * either back or front; even a complete scope NEVER chooses a date.
 */
export function phanLoaiNguonTuTaoQ33(
  raw: unknown,
): KetQuaPhanLoaiTuTaoNguonQ33 | { loai: 'LOI_CAU_TRUC'; duocPhepKetLuanNgay: false } {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return { loai: 'LOI_CAU_TRUC', duocPhepKetLuanNgay: false };
  }
  const input = raw as Record<string, unknown>;
  if (
    !['LAM_MOI', 'SUA_NHA_DANG_O'].includes(input.loai as string) ||
    Object.keys(input).some((x) => !['loai', 'viTriTuSua', 'nhaHaiPhia'].includes(x))
  ) {
    return { loai: 'LOI_CAU_TRUC', duocPhepKetLuanNgay: false };
  }
  if (input.loai === 'LAM_MOI') {
    return Object.keys(input).length === 1
      ? {
          loai: 'KHAI_SON_LAP_HUONG_MOI',
          maMenhDePhaiDoc: ['Q33:KHAI_SON_LAP_HUONG:MOI'],
          duocPhepKetLuanNgay: false,
        }
      : { loai: 'LOI_CAU_TRUC', duocPhepKetLuanNgay: false };
  }
  const viTri = input.viTriTuSua;
  if (input.nhaHaiPhia !== undefined && typeof input.nhaHaiPhia !== 'boolean') {
    return { loai: 'LOI_CAU_TRUC', duocPhepKetLuanNgay: false };
  }
  if (viTri !== undefined && !['PHIA_SAU', 'PHIA_TRUOC', 'KHAC'].includes(viTri as string)) {
    return { loai: 'LOI_CAU_TRUC', duocPhepKetLuanNgay: false };
  }
  if (!viTri || viTri === 'KHAC') {
    return {
      loai: 'CHUA_KHOA_PHAM_VI_THUC_TE',
      maMenhDePhaiDoc: [],
      duocPhepKetLuanNgay: false,
    };
  }
  const common: MaMenhDeTuTaoQ33[] = ['Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG'];
  if (input.nhaHaiPhia === true) {
    common.push('Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU');
  }
  const rear = viTri === 'PHIA_SAU';
  return {
    loai: rear ? 'TU_SON_NHA_CU_PHIA_SAU' : 'TU_HUONG_NHA_CU_PHIA_TRUOC',
    maMenhDePhaiDoc: rear
      ? ['Q33:TU_SON:SAU_NHA_CU', ...common, 'Q33:TU_SON:TAM_SAT_O_HUONG']
      : ['Q33:TU_HUONG:TRUOC_NHA_CU', ...common, 'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON'],
    duocPhepKetLuanNgay: false,
  };
}

const EXPECTED_IDS: readonly MaMenhDeTuTaoQ33[] = [
  'Q33:KHAI_SON_LAP_HUONG:MOI',
  'Q33:TU_SON:SAU_NHA_CU',
  'Q33:TU_HUONG:TRUOC_NHA_CU',
  'Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU',
  'Q33:TU_TAO:CHU_NHA_KHONG_LOI',
  'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
  'Q33:TU_SON:TAM_SAT_O_HUONG',
  'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON',
];

export function kiemTraMenhDeTuTaoQ33(
  rows: readonly MenhDeTuTaoNguonQ33[] = MENH_DE_TU_TAO_Q33,
): readonly string[] {
  const errors: string[] = [];
  const corpus = HAN_CORPUS_MANIFEST.find((row) => row.quyen === 33);
  if (
    !corpus ||
    corpus.sha256 !== 'adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87'
  ) {
    errors.push('Thiếu chứng bản Hán Q33 đã ghim');
  }
  if (
    rows.length !== EXPECTED_IDS.length ||
    new Set(rows.map((row) => row.id)).size !== EXPECTED_IDS.length ||
    EXPECTED_IDS.some((id) => !rows.some((r) => r.id === id))
  ) {
    errors.push('Thiếu, giả hoặc lặp mệnh đề khai sơn/tu sơn/tu hướng Q33');
  }
  for (const row of rows) {
    const original = MENH_DE_GOC.find((r) => r.id === row.id);
    if (
      !original ||
      row.trichHan !== original.trichHan ||
      row.trangHan !== original.trangHan ||
      row.scope !== original.scope ||
      row.dieuKienNguon !== original.dieuKienNguon ||
      row.trangViet !== original.trangViet ||
      row.trangPdfViet !== row.trangViet + 3 ||
      row.duocPhepKetLuanNgay !== false ||
      row.trangThai !== 'VIET_HAN_DA_DOI_CHIEU_CHUA_CO_ORACLE'
    ) {
      errors.push('Mệnh đề Q33 tu tạo bị sửa sai ngữ cảnh hoặc cấp phép chọn ngày: ' + row.id);
    }
    if (
      row.thamChieu.length !== 2 ||
      row.thamChieu[0].loaiNguon !== LoaiNguon.BAN_VIET ||
      row.thamChieu[0].tap !== 2 ||
      row.thamChieu[0].quyen !== 33 ||
      row.thamChieu[0].trang !== row.trangViet ||
      row.thamChieu[0].daXacMinh !== true ||
      row.thamChieu[1].loaiNguon !== LoaiNguon.HAN_BAN ||
      row.thamChieu[1].quyen !== 33 ||
      row.thamChieu[1].daXacMinh !== true ||
      row.thamChieu[1].ghiChu !== row.trangHan + ': ' + row.trichHan
    ) {
      errors.push('Mệnh đề Q33 tu tạo sai đối chiếu trang Việt/Hán: ' + row.id);
    }
  }
  return errors;
}

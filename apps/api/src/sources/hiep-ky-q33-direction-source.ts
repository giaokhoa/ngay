import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import { LoaiNguon, type ThamChieuNguon } from './source-reference';

/**
 * D1.3/Q33 source-only "修方" classification, visually read from Vietnamese
 * Tập II printed pp744–746 (PDF pp747–749), original Hán
 * 論修山, Kanripo WYG_032-40b..42a.
 *
 * The Vietnamese heading calls this BÀN VỀ TU SƠN PHƯƠNG, whereas the
 * Hán heading is 論修山. Keep both, never silently rename.
 */
export type MaMenhDeTuPhuongQ33 =
  | 'Q33:TU_PHUONG:DINH_TRUNG_CUNG_DUNG_LA_KINH'
  | 'Q33:TU_PHUONG:TRA_NAM_THANG_ROI_CHON_NGAY'
  | 'Q33:TU_PHUONG:PHUONG_KHONG_THE_TU_NGUON'
  | 'Q33:TU_PHUONG:LOAI_MOT_KHONG_LOI'
  | 'Q33:TU_PHUONG:LOAI_HAI_CAT_THAN'
  | 'Q33:TU_PHUONG:PHU_CAT_KHONG_NEN_KHAC'
  | 'Q33:TU_PHUONG:LOAI_BA_HUNG_SAT'
  | 'Q33:TU_PHUONG:KHONG_TRON_CAT_VOI_SAT_CAN_CHE';

export type NhomNguonTuPhuongQ33 =
  'KHONG_LOI_KHONG_HUNG' | 'CAT_THAN' | 'HUNG_SAT' | 'CHUA_KHAO_SAT';

export interface MenhDeNguonTuPhuongQ33 {
  id: MaMenhDeTuPhuongQ33;
  nhom: NhomNguonTuPhuongQ33 | 'NGUYEN_TAC_CHUNG';
  ten: string;
  tomTatPhanBiet: string;
  trangInViet: 744 | 745 | 746;
  trangPdfViet: 747 | 748 | 749;
  tieuDeViet: 'Bàn về tu sơn phương';
  tenHan: '論修山';
  folio: 'WYG_032-40b' | 'WYG_032-41a' | 'WYG_032-41b' | 'WYG_032-42a';
  trichHan: string;
  nguon: readonly [ThamChieuNguon, ThamChieuNguon];
  trangThai: 'CHU_NGUON_VIET_HAN_DA_DOI_CHIEU_CHUA_CO_PHEP_CHON_NGAY';
  duocPhepKetLuanNgay: false;
}

/** Independent original Han witnesses, not computed by a day-evaluation kernel. */
type Raw = Pick<
  MenhDeNguonTuPhuongQ33,
  'id' | 'nhom' | 'ten' | 'tomTatPhanBiet' | 'trangInViet' | 'folio' | 'trichHan'
>;
const RAW: readonly Raw[] = [
  {
    id: 'Q33:TU_PHUONG:DINH_TRUNG_CUNG_DUNG_LA_KINH',
    nhom: 'NGUYEN_TAC_CHUNG',
    ten: 'Định Trung cung và phương bằng la kinh trước khi luận',
    tomTatPhanBiet:
      'Định Trung cung tại chỗ và phân phương bằng la kinh, không nhận một góc la bàn tự suy là Long/Sơn/Hướng đã chứng minh.',
    trangInViet: 744,
    folio: 'WYG_032-40b',
    trichHan: '凡修方先定中宫扵中宫下羅經格定所修之方屬何',
  },
  {
    id: 'Q33:TU_PHUONG:TRA_NAM_THANG_ROI_CHON_NGAY',
    nhom: 'NGUYEN_TAC_CHUNG',
    ten: 'Thứ tự kiểm năm, tháng, rồi mới ngày',
    tomTatPhanBiet:
      'Xét phương này năm nào tu được, rồi tháng nào, sau mới xét ngày sinh hợp; thứ tự là quan hệ phụ thuộc, không phải một ngày đã được chọn.',
    trangInViet: 744,
    folio: 'WYG_032-41a',
    trichHan: '字先查此字何年可修次查何月可修然後擇吉日與',
  },
  {
    id: 'Q33:TU_PHUONG:PHUONG_KHONG_THE_TU_NGUON',
    nhom: 'NGUYEN_TAC_CHUNG',
    ten: 'Nguồn nêu nhóm phương không thể tu trong ngữ cảnh nhất định',
    tomTatPhanBiet:
      'Hán nêu phương Mậu Kỷ của năm, Tuế phá, hoặc Thái tuế kèm sát cụ thể; nguyệt gia có Đại nguyệt kiến, Tiểu nhi sát. Không tự coi mọi phương Thái tuế đều thuộc cùng trường hợp.',
    trangInViet: 744,
    folio: 'WYG_032-41a',
    trichHan: '方之必不可修者曰本年戊巳方也嵗破方也太歳到',
  },
  {
    id: 'Q33:TU_PHUONG:LOAI_MOT_KHONG_LOI',
    nhom: 'KHONG_LOI_KHONG_HUNG',
    ten: 'Loại một: không lợi phương (không đại hung, không đại cát)',
    tomTatPhanBiet:
      'Nguồn mô tả phương chưa có đại hung sát cũng không có đại cát thần; cần chọn tháng/ngày theo riêng phép nguồn, không được tự coi là ngày tốt.',
    trangInViet: 744,
    folio: 'WYG_032-41a',
    trichHan: '方之可修者有三種一曰空利方本年無甚大凶煞占',
  },
  {
    id: 'Q33:TU_PHUONG:LOAI_HAI_CAT_THAN',
    nhom: 'CAT_THAN',
    ten: 'Loại hai: phương có cát thần',
    tomTatPhanBiet:
      'Cát thần đến phương hoặc Thái tuế mang cát không mang hung là nguồn có điều kiện; còn phải xét hợp năm/tháng và mệnh.',
    trangInViet: 744,
    folio: 'WYG_032-41b',
    trichHan: '二曰修吉神方或太歳方而帶吉不帶凶也',
  },
  {
    id: 'Q33:TU_PHUONG:PHU_CAT_KHONG_NEN_KHAC',
    nhom: 'CAT_THAN',
    ten: 'Phương cát: phù thì có ích, khắc thì không',
    tomTatPhanBiet:
      'Bản nguồn nêu trợ phù cho phương cát thay vì khắc và cần tháng vượng tướng; chưa có oracle độc lập để chọn ngày sinh hợp.',
    trangInViet: 745,
    folio: 'WYG_032-42a',
    trichHan: '擇吉日之法如何曰吉方宜扶不宜尅扶則福大尅則',
  },
  {
    id: 'Q33:TU_PHUONG:LOAI_BA_HUNG_SAT',
    nhom: 'HUNG_SAT',
    ten: 'Loại ba: hung sát có thể chế trong trường hợp có giới hạn',
    tomTatPhanBiet:
      'Nguồn loại trừ Mậu Kỷ, Tuế phá và Thái tuế kèm hung sát khỏi phép chế; các trường hợp khác mới nói có thể chế, không có sẵn phép tính.',
    trangInViet: 745,
    folio: 'WYG_032-42a',
    trichHan: '曰修凶煞方除戊巳嵗破及太嵗之帶凶者不修外',
  },
  {
    id: 'Q33:TU_PHUONG:KHONG_TRON_CAT_VOI_SAT_CAN_CHE',
    nhom: 'NGUYEN_TAC_CHUNG',
    ten: 'Không trộn phép phù cát với phép khắc sát mà bỏ qua xung đột',
    tomTatPhanBiet:
      'Hán nói cát không nên khắc, sát lại cần khắc, hai phép không thể đồng hành đơn giản; chưa có luật giải xung đột nguồn đủ điều kiện.',
    trangInViet: 745,
    folio: 'WYG_032-42a',
    trichHan: '要煞乃可蓋吉不宜尅而煞又要尅二者不可並行也',
  },
] as const;

function makeSource(raw: Raw): MenhDeNguonTuPhuongQ33 {
  const viet: ThamChieuNguon = {
    loaiNguon: LoaiNguon.BAN_VIET,
    tap: 2,
    quyen: 33,
    trang: raw.trangInViet,
    muc: 'Bàn về tu sơn phương',
    daXacMinh: true,
    ghiChu: 'Trực tiếp đọc Tập II PDF trang ' + (raw.trangInViet + 3),
  };
  const han: ThamChieuNguon = {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 33,
    muc: '論修山',
    tenGoc: '論修山',
    daXacMinh: true,
    ghiChu: raw.folio + ': ' + raw.trichHan,
  };
  return {
    ...raw,
    trangPdfViet: (raw.trangInViet + 3) as 747 | 748 | 749,
    tieuDeViet: 'Bàn về tu sơn phương',
    tenHan: '論修山',
    nguon: [viet, han],
    trangThai: 'CHU_NGUON_VIET_HAN_DA_DOI_CHIEU_CHUA_CO_PHEP_CHON_NGAY',
    duocPhepKetLuanNgay: false,
  };
}

export const MENH_DE_TU_PHUONG_Q33: readonly MenhDeNguonTuPhuongQ33[] = RAW.map(makeSource);

export interface TraNhomTuPhuongQ33 {
  nhom: NhomNguonTuPhuongQ33;
  maMenhDeLienQuan: readonly MaMenhDeTuPhuongQ33[];
  ketQua: 'CHUA_DU_NGU_CANH_VA_ORACLE_TU_PHUONG';
  duocPhepKetLuanNgay: false;
}

/** Read/source query by a documented category, not by age, direction or date. */
export function traNhomNguonTuPhuongQ33(
  nhom: unknown,
): TraNhomTuPhuongQ33 | { loai: 'LOI_CAU_TRUC'; duocPhepKetLuanNgay: false } {
  if (!['KHONG_LOI_KHONG_HUNG', 'CAT_THAN', 'HUNG_SAT', 'CHUA_KHAO_SAT'].includes(nhom as string)) {
    return { loai: 'LOI_CAU_TRUC', duocPhepKetLuanNgay: false };
  }
  const normal = nhom as NhomNguonTuPhuongQ33;
  const selected =
    normal === 'CHUA_KHAO_SAT'
      ? []
      : MENH_DE_TU_PHUONG_Q33.filter((row) => row.nhom === normal).map((row) => row.id);
  return {
    nhom: normal,
    maMenhDeLienQuan: selected,
    ketQua: 'CHUA_DU_NGU_CANH_VA_ORACLE_TU_PHUONG',
    duocPhepKetLuanNgay: false,
  };
}

const EXPECTED_IDS = RAW.map((row) => row.id);
/** Audit original bilingual text identities; no fake source or day-guard promotion. */
export function kiemTraMenhDeTuPhuongQ33(
  rows: readonly MenhDeNguonTuPhuongQ33[] = MENH_DE_TU_PHUONG_Q33,
): readonly string[] {
  const errors: string[] = [];
  const source = HAN_CORPUS_MANIFEST.find((item) => item.quyen === 33);
  if (
    !source ||
    source.sha256 !== 'adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87'
  ) {
    errors.push('Không có bản Hán pin Q33 đúng revision');
  }
  if (
    rows.length !== EXPECTED_IDS.length ||
    new Set(rows.map((row) => row.id)).size !== EXPECTED_IDS.length ||
    EXPECTED_IDS.some((id) => !rows.some((row) => row.id === id))
  ) {
    errors.push('Sai số, thiếu hoặc trùng 8 mệnh đề tu phương');
  }
  const allowedKeys = [
    'id',
    'nhom',
    'ten',
    'tomTatPhanBiet',
    'trangInViet',
    'folio',
    'trichHan',
    'trangPdfViet',
    'tieuDeViet',
    'tenHan',
    'nguon',
    'trangThai',
    'duocPhepKetLuanNgay',
  ];
  for (const row of rows) {
    if (Object.keys(row).some((key) => !allowedKeys.includes(key))) {
      errors.push('Nguồn Q33 tu phương có trường bịa ngoài văn bản: ' + row.id);
    }
    const expected = RAW.find((item) => item.id === row.id);
    if (
      !expected ||
      row.nhom !== expected.nhom ||
      row.trichHan !== expected.trichHan ||
      row.folio !== expected.folio ||
      row.trangInViet !== expected.trangInViet ||
      row.tomTatPhanBiet !== expected.tomTatPhanBiet ||
      row.trangPdfViet !== row.trangInViet + 3 ||
      row.tieuDeViet !== 'Bàn về tu sơn phương' ||
      row.tenHan !== '論修山' ||
      row.trangThai !== 'CHU_NGUON_VIET_HAN_DA_DOI_CHIEU_CHUA_CO_PHEP_CHON_NGAY' ||
      row.duocPhepKetLuanNgay !== false
    ) {
      errors.push('Mệnh đề nguồn tu phương bị sửa/trộn scope: ' + row.id);
    }
    if (
      row.nguon.length !== 2 ||
      row.nguon[0].loaiNguon !== LoaiNguon.BAN_VIET ||
      row.nguon[0].tap !== 2 ||
      row.nguon[0].quyen !== 33 ||
      row.nguon[0].trang !== row.trangInViet ||
      row.nguon[0].daXacMinh !== true ||
      row.nguon[1].loaiNguon !== LoaiNguon.HAN_BAN ||
      row.nguon[1].quyen !== 33 ||
      row.nguon[1].muc !== '論修山' ||
      row.nguon[1].daXacMinh !== true ||
      row.nguon[1].ghiChu !== row.folio + ': ' + row.trichHan
    ) {
      errors.push('Mệnh đề Q33 tu phương bị giả source hoặc sai folio: ' + row.id);
    }
  }
  return errors;
}

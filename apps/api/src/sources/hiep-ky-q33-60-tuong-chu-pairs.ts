import { createHash } from 'node:crypto';
import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import {
  BANG_60_TUONG_CHU_HAN_Q33,
  timDungDongHanTheoCapQ33,
  type DongBangHanTuongChuQ33,
} from './hiep-ky-q33-60-han-witness';
import { LoaiNguon, type ThamChieuNguon } from './source-reference';

/**
 * Q33 論相主: exact sixty "kị" pairs in the Vietnamese printed Tập II
 * pp.739–740 (PDF pp.742–743), preceding the "THÍCH Ý" explanation.
 *
 * DIRECT visual transcription (two columns per printed page), NOT OCR,
 * NOT an astrology algorithm: a row says only what the book's table says.
 *
 * A "kị" phrase in this source table is not sufficient to certify an
 * auspicious/inauspicious CIVIL DAY: application and exceptions need
 * full Q33/Q34 context, Q10 precedence, and independent day oracle.
 */
export type LoaiBangQ33 = 'CAC_CAP_MENH_CAN_CHI_KI_GHI_TRONG_SACH';

export interface CapBangXungTuongChuQ33 {
  namSinhCanChi: string;
  canChiDuocNeuLaKi: string;
  trangInViet: 739 | 740;
  trangPdfViet: 742 | 743;
  thamChieu: ThamChieuNguon;
  /** Precise Han source row. null means the bilingual source admission fails. */
  doiChieuHan: DongBangHanTuongChuQ33 | null;
  thamChieuHan: ThamChieuNguon | null;
  /** Literal source-table membership, not a conclusive calendar judgment. */
  phamVi: LoaiBangQ33;
  duocPhepKetLuanNgay: false;
}

export type TrangThaiTraBangQ33 =
  | {
      loai: 'CO_CAP_TRONG_VAN_BAN_Q33';
      dong: CapBangXungTuongChuQ33;
      duocPhepKetLuanNgay: false;
    }
  | {
      loai: 'KHONG_TIM_THAY_CAP_TRONG_BANG_Q33';
      /** Absence from a source row is NOT a positive auspicious oracle. */
      duocPhepKetLuanNgay: false;
    }
  | {
      loai: 'CAN_CHI_KHONG_HOP_LE';
      duocPhepKetLuanNgay: false;
    };

const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] as const;
const CHI = [
  'Tý',
  'Sửu',
  'Dần',
  'Mão',
  'Thìn',
  'Tị',
  'Ngọ',
  'Mùi',
  'Thân',
  'Dậu',
  'Tuất',
  'Hợi',
] as const;

/**
 * Each table value was individually read from the user-provided scan.
 * Preserves the printed two-column grouping (left column first).
 * DO NOT replace this transcription by generated stem/branch formulas.
 */
const TRANG_739: readonly (readonly [string, string])[] = [
  ['Giáp Tý', 'Mậu Ngọ'],
  ['Ất Sửu', 'Kỷ Mùi'],
  ['Bính Dần', 'Giáp Thân'],
  ['Đinh Mão', 'Ất Dậu'],
  ['Mậu Thìn', 'Canh Tuất'],
  ['Kỷ Tị', 'Tân Hợi'],
  ['Canh Ngọ', 'Nhâm Tý'],
  ['Tân Mùi', 'Quý Sửu'],
  ['Nhâm Thân', 'Bính Dần'],
  ['Quý Dậu', 'Đinh Mão'],
  ['Giáp Thân', 'Mậu Dần'],
  ['Ất Dậu', 'Kỷ Mão'],
  ['Bính Tuất', 'Mậu Thìn'],
  ['Đinh Hợi', 'Kỷ Tị'],

  ['Giáp Tuất', 'Nhâm Thìn'],
  ['Ất Hợi', 'Quý Tị'],
  ['Bính Tý', 'Canh Ngọ'],
  ['Đinh Sửu', 'Tân Mùi'],
  ['Mậu Dần', 'Canh Thân'],
  ['Kỷ Mão', 'Tân Dậu'],
  ['Canh Thìn', 'Giáp Tuất'],
  ['Tân Tị', 'Ất Hợi'],
  ['Nhâm Ngọ', 'Giáp Tý'],
  ['Quý Mùi', 'Ất Sửu'],
  ['Giáp Ngọ', 'Mậu Tý'],
  ['Ất Mùi', 'Kỷ Sửu'],
  ['Bính Thân', 'Giáp Dần'],
  ['Đinh Dậu', 'Ất Mão'],
];

const TRANG_740: readonly (readonly [string, string])[] = [
  ['Mậu Tý', 'Bính Ngọ'],
  ['Kỷ Sửu', 'Đinh Mùi'],
  ['Canh Dần', 'Nhâm Thân'],
  ['Tân Mão', 'Quý Dậu'],
  ['Nhâm Thìn', 'Bính Tuất'],
  ['Quý Tị', 'Đinh Hợi'],

  ['Giáp Thìn', 'Nhâm Tuất'],
  ['Ất Tị', 'Quý Hợi'],
  ['Bính Ngọ', 'Canh Tý'],
  ['Đinh Mùi', 'Tân Sửu'],
  ['Mậu Thân', 'Canh Dần'],
  ['Kỷ Dậu', 'Tân Mão'],
  ['Canh Tuất', 'Giáp Thìn'],
  ['Tân Hợi', 'Ất Tị'],
  ['Nhâm Tý', 'Giáp Ngọ'],
  ['Quý Sửu', 'Ất Mùi'],

  ['Mậu Tuất', 'Canh Thìn'],
  ['Kỷ Hợi', 'Tân Tị'],
  ['Canh Tý', 'Nhâm Ngọ'],
  ['Tân Sửu', 'Quý Mùi'],
  ['Nhâm Dần', 'Bính Thân'],
  ['Quý Mão', 'Đinh Dậu'],

  ['Giáp Dần', 'Mậu Thân'],
  ['Ất Mão', 'Kỷ Dậu'],
  ['Bính Thìn', 'Mậu Tuất'],
  ['Đinh Tị', 'Kỷ Hợi'],
  ['Mậu Ngọ', 'Bính Tý'],
  ['Kỷ Mùi', 'Đinh Sửu'],
  ['Canh Thân', 'Nhâm Dần'],
  ['Tân Dậu', 'Quý Mão'],
  ['Nhâm Tuất', 'Bính Thìn'],
  ['Quý Hợi', 'Đinh Tị'],
];

function nguonTrang(trangInViet: 739 | 740): ThamChieuNguon {
  return {
    loaiNguon: LoaiNguon.BAN_VIET,
    tap: 2,
    quyen: 33,
    trang: trangInViet,
    muc: 'Bàn về tương chủ — bảng các cặp can chi kị',
    daXacMinh: true,
    ghiChu:
      'Đọc trực tiếp bảng ảnh PDF Tập II tr. ' +
      (trangInViet + 3) +
      ', in tr. ' +
      trangInViet +
      '; đã đối chiếu từng cặp với văn bản Hán WYG_032-38b..39b',
  };
}

function dongBang(pair: readonly [string, string], trangInViet: 739 | 740): CapBangXungTuongChuQ33 {
  const han = timDungDongHanTheoCapQ33(pair[0], pair[1]);
  return {
    namSinhCanChi: pair[0],
    canChiDuocNeuLaKi: pair[1],
    trangInViet,
    trangPdfViet: (trangInViet + 3) as 742 | 743,
    thamChieu: nguonTrang(trangInViet),
    doiChieuHan: han,
    thamChieuHan: han
      ? {
          loaiNguon: LoaiNguon.HAN_BAN,
          quyen: 33,
          muc: '論相主',
          tenGoc: '論相主',
          daXacMinh: true,
          ghiChu: han.folio + ': ' + han.trichHan,
        }
      : null,
    phamVi: 'CAC_CAP_MENH_CAN_CHI_KI_GHI_TRONG_SACH',
    duocPhepKetLuanNgay: false,
  };
}

/** Exactly 28 rows on printed 739 and 32 rows on printed 740. */
export const BANG_60_CAP_TUONG_CHU_Q33: readonly CapBangXungTuongChuQ33[] = [
  ...TRANG_739.map((pair) => dongBang(pair, 739)),
  ...TRANG_740.map((pair) => dongBang(pair, 740)),
];

export function danhSach60CanChi(): readonly string[] {
  return Array.from({ length: 60 }, (_, index) => CAN[index % 10] + ' ' + CHI[index % 12]);
}

const CAN_CHI_HOP_LE = new Set(danhSach60CanChi());

/**
 * Query an EXACT SOURCE ROW. Positive membership means "printed in book",
 * NOT that a Gregorian day is good/bad; absence is likewise not a proof.
 */
export function traCapTuongChuTrongBangQ33(
  namSinhCanChi: string,
  canChiDangXet: string,
): TrangThaiTraBangQ33 {
  if (!CAN_CHI_HOP_LE.has(namSinhCanChi) || !CAN_CHI_HOP_LE.has(canChiDangXet)) {
    return { loai: 'CAN_CHI_KHONG_HOP_LE', duocPhepKetLuanNgay: false };
  }
  const dong = BANG_60_CAP_TUONG_CHU_Q33.find(
    (row) => row.namSinhCanChi === namSinhCanChi && row.canChiDuocNeuLaKi === canChiDangXet,
  );
  return dong
    ? { loai: 'CO_CAP_TRONG_VAN_BAN_Q33', dong, duocPhepKetLuanNgay: false }
    : { loai: 'KHONG_TIM_THAY_CAP_TRONG_BANG_Q33', duocPhepKetLuanNgay: false };
}

/**
 * Independent pinned transcript checksum. Unlike branch opposition this also
 * catches a different but structurally valid tuple or silent order edits.
 * Constant was fixed from direct visual transcription, not recomputed here.
 * This does NOT certify independent Han source.
 */
export const BANG_60_TUONG_CHU_VIET_SHA256 =
  'cfc18c7c443e89ebee892ca4751bbfe3a44e0115b30deaffef50cce5fd9ca221';

export function fingerprintBangTuongChuQ33(rows: readonly CapBangXungTuongChuQ33[]): string {
  return createHash('sha256')
    .update(rows.map((row) => row.namSinhCanChi + '>' + row.canChiDuocNeuLaKi).join('\n'), 'utf8')
    .digest('hex');
}

/** D1 source-audit: no fabricated readings or claim of oracle admission. */
export function kiemTraBang60CapQ33(
  rows: readonly CapBangXungTuongChuQ33[] = BANG_60_CAP_TUONG_CHU_Q33,
): readonly string[] {
  const loi: string[] = [];
  const han = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 33);
  if (
    !han ||
    han.tep !== 'KR3g0051_032.txt' ||
    han.sha256 !== 'adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87'
  ) {
    loi.push('Thiếu manifest Hán Q33 có SHA256 đã ghim');
  }
  if (
    BANG_60_TUONG_CHU_HAN_Q33.length !== 60 ||
    new Set(BANG_60_TUONG_CHU_HAN_Q33.map((row) => row.canChiMenhHan)).size !== 60
  ) {
    loi.push('Bảng chữ Hán Q33 không đủ 60 cặp độc lập');
  }
  if (fingerprintBangTuongChuQ33(rows) !== BANG_60_TUONG_CHU_VIET_SHA256) {
    loi.push('Fingerprint 60 cặp tương chủ Q33 đã thay đổi so với bản Việt đã chép');
  }
  const valid = danhSach60CanChi();
  if (rows.length !== 60) loi.push('Bảng Q33 phải có đúng 60 bản mệnh');
  const seen = new Set<string>();
  for (const row of rows) {
    if (seen.has(row.namSinhCanChi)) loi.push('Trùng bản mệnh Q33: ' + row.namSinhCanChi);
    seen.add(row.namSinhCanChi);
    if (!valid.includes(row.namSinhCanChi) || !valid.includes(row.canChiDuocNeuLaKi)) {
      loi.push('Can Chi không thuộc lục thập hoa giáp');
      continue;
    }
    const o = CHI.indexOf(row.namSinhCanChi.split(' ')[1] as (typeof CHI)[number]);
    const k = CHI.indexOf(row.canChiDuocNeuLaKi.split(' ')[1] as (typeof CHI)[number]);
    if ((k - o + 12) % 12 !== 6) loi.push('Bảng Q33 có cặp không xung chi ' + row.namSinhCanChi);
    const expectedPage = BANG_60_CAP_TUONG_CHU_Q33.find(
      (x) => x.namSinhCanChi === row.namSinhCanChi,
    )?.trangInViet;
    if (
      row.trangInViet !== expectedPage ||
      row.trangPdfViet !== row.trangInViet + 3 ||
      row.thamChieu.loaiNguon !== LoaiNguon.BAN_VIET ||
      row.thamChieu.tap !== 2 ||
      row.thamChieu.quyen !== 33 ||
      row.thamChieu.trang !== row.trangInViet ||
      row.thamChieu.daXacMinh !== true
    ) {
      loi.push('Dòng Q33 sai nguồn hoặc trang ' + row.namSinhCanChi);
    }
    const expectedHan = timDungDongHanTheoCapQ33(row.namSinhCanChi, row.canChiDuocNeuLaKi);
    if (
      !expectedHan ||
      !row.doiChieuHan ||
      row.doiChieuHan.canChiMenhHan !== expectedHan.canChiMenhHan ||
      row.doiChieuHan.canChiKiHan !== expectedHan.canChiKiHan ||
      row.doiChieuHan.trichHan !== expectedHan.trichHan ||
      row.doiChieuHan.folio !== expectedHan.folio ||
      row.doiChieuHan.trichHan !==
        row.doiChieuHan.canChiMenhHan + '忌' + row.doiChieuHan.canChiKiHan ||
      !row.thamChieuHan ||
      row.thamChieuHan.loaiNguon !== LoaiNguon.HAN_BAN ||
      row.thamChieuHan.quyen !== 33 ||
      row.thamChieuHan.muc !== '論相主' ||
      row.thamChieuHan.daXacMinh !== true ||
      row.thamChieuHan.ghiChu !== expectedHan.folio + ': ' + expectedHan.trichHan
    ) {
      loi.push('Cặp tương chủ Q33 không khớp nguyên chữ Hán đã ghim: ' + row.namSinhCanChi);
    }
    if (
      row.duocPhepKetLuanNgay !== false ||
      row.phamVi !== 'CAC_CAP_MENH_CAN_CHI_KI_GHI_TRONG_SACH'
    ) {
      loi.push('Bảng chữ Q33 không được nâng thành oracle tuyển ngày');
    }
  }
  for (const name of valid) {
    if (!seen.has(name)) loi.push('Thiếu bản mệnh Q33 ' + name);
  }
  return loi;
}

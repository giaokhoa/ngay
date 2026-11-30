import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import {
  BANG_60_CAP_TUONG_CHU_Q33,
  traCapTuongChuTrongBangQ33,
} from './hiep-ky-q33-60-tuong-chu-pairs';
import { LoaiNguon, type ThamChieuNguon } from './source-reference';

/**
 * ORIGINAL Q33 premise BEFORE the 60-row table:
 * Vietnamese Tập II, printed p739 / PDF p742 (read visually);
 * Hán Kanripo KR3g0051_032.txt, WYG_032-38a, SHA256 pinned.
 *
 * The original discusses TWO classes it does not enumerate in the
 * following table, plus a burial-specific Nạp âm example which is in
 * the table. Never treat "not found in the 60-row table" as a conclusion
 * that a relationship is acceptable.
 */
export type MaMenhDeMoBangQ33 =
  | 'Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG'
  | 'Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG'
  | 'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH'
  | 'Q33:TRUOC_BANG:HAN_KHONG_LIET_HAI_LOAI';

export interface MenhDeMoBangQ33 {
  id: MaMenhDeMoBangQ33;
  tenViet: string;
  banChat: 'LOAI_QUAN_HE_DINH_TINH' | 'VI_DU_CO_NGU_CANH' | 'GHI_CHU_PHAM_VI_BANG';
  phamVi: 'NAM_THANG_NGAY_GIO' | 'RIENG_AN_TANG' | 'GIOI_HAN_CUA_BANG_60';
  tomTat: string;
  /** Two source refs; do not pretend the Vietnamese explicitly writes 故不列表. */
  nguon: readonly [ThamChieuNguon, ThamChieuNguon];
  trangThaiDoiChieu: 'DA_CO_HAI_BAN' | 'HAN_NOI_RO_HON_BAN_VIET';
  /** Short exact pieces as they occur on the ORIGINAL Han folio, line breaks intact. */
  trichHan: readonly string[];
  viDu?: {
    canChiMenh: string;
    canChiDangXet: string;
    /** Source evidence membership is NOT the full set of affected dates. */
    coTrongBang60: boolean;
  };
  duocPhepKetLuanNgay: false;
}

const VIET: ThamChieuNguon = {
  loaiNguon: LoaiNguon.BAN_VIET,
  tap: 2,
  quyen: 33,
  trang: 739,
  muc: 'Bàn về tương chủ — đoạn dẫn trước bảng 60 cặp',
  daXacMinh: true,
  ghiChu: 'Đọc trực tiếp ảnh Tập II PDF tr.742, trang in 739 (không OCR)',
};
const HAN: ThamChieuNguon = {
  loaiNguon: LoaiNguon.HAN_BAN,
  quyen: 33,
  muc: '論相主',
  tenGoc: '論相主',
  daXacMinh: true,
  ghiChu:
    'KR3g0051_032.txt, WYG_032-38a, SHA256 adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87',
};

export const MENH_DE_MO_BANG_TUONG_CHU_Q33: readonly MenhDeMoBangQ33[] = [
  {
    id: 'Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG',
    tenViet: 'Thiên khắc địa xung',
    banChat: 'LOAI_QUAN_HE_DINH_TINH',
    phamVi: 'NAM_THANG_NGAY_GIO',
    tomTat:
      'Bản Việt nói Giáp Tý kị loại Canh Ngọ thuộc thiên khắc địa xung; không có trong bảng 60 dòng liệt kê sau. Cần kiểm toàn bộ quy tắc và ngoại lệ.',
    nguon: [VIET, HAN],
    trangThaiDoiChieu: 'DA_CO_HAI_BAN',
    trichHan: ['天尅地衝年月日時如甲子忌', '庚午之類'],
    viDu: { canChiMenh: 'Giáp Tý', canChiDangXet: 'Canh Ngọ', coTrongBang60: false },
    duocPhepKetLuanNgay: false,
  },
  {
    id: 'Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG',
    tenViet: 'Thiên tựa địa xung (bản Việt) / 天比地衝 (Hán)',
    banChat: 'LOAI_QUAN_HE_DINH_TINH',
    phamVi: 'NAM_THANG_NGAY_GIO',
    tomTat:
      'Bản Việt gọi thiên tựa địa xung, ví dụ Giáp Tý kị Giáp Ngọ; nguyên chữ Hán là 天比地衝. Giữ hai tên nguồn, không tự sửa thành tên thuật ngữ mới.',
    nguon: [VIET, HAN],
    trangThaiDoiChieu: 'DA_CO_HAI_BAN',
    trichHan: ['天比地衝年月日時如甲子忌甲午'],
    viDu: { canChiMenh: 'Giáp Tý', canChiDangXet: 'Giáp Ngọ', coTrongBang60: false },
    duocPhepKetLuanNgay: false,
  },
  {
    id: 'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH',
    tenViet: 'Ngày táng Nạp âm khắc Hóa mệnh và địa chi tương xung',
    banChat: 'VI_DU_CO_NGU_CANH',
    phamVi: 'RIENG_AN_TANG',
    tomTat:
      'Chỉ nguồn hóa điều kiện ngày táng và ví dụ Mậu Ngọ kị Bính Tý, đồng thời có trong bảng 60; không mở thành phán mọi ngày hoặc mọi dụng sự.',
    nguon: [VIET, HAN],
    trangThaiDoiChieu: 'DA_CO_HAI_BAN',
    trichHan: ['又忌𦵏日納音尅化命納音而地支相衝', '戊午忌丙子日'],
    viDu: { canChiMenh: 'Mậu Ngọ', canChiDangXet: 'Bính Tý', coTrongBang60: true },
    duocPhepKetLuanNgay: false,
  },
  {
    id: 'Q33:TRUOC_BANG:HAN_KHONG_LIET_HAI_LOAI',
    tenViet: 'Hán ghi không liệt kê hai dạng xung rõ ràng vào bảng',
    banChat: 'GHI_CHU_PHAM_VI_BANG',
    phamVi: 'GIOI_HAN_CUA_BANG_60',
    tomTat:
      'Nguyên chữ Hán viết 故不列表. Bản Việt p739 tóm câu “rõ ràng mà dễ hiểu” nhưng không nói thẳng không liệt bảng; phải lưu sai biệt diễn đạt.',
    nguon: [VIET, HAN],
    trangThaiDoiChieu: 'HAN_NOI_RO_HON_BAN_VIET',
    trichHan: ['衝天比地衝顯而易明故不列表'],
    duocPhepKetLuanNgay: false,
  },
] as const;

const IDS = [
  'Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG',
  'Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG',
  'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH',
  'Q33:TRUOC_BANG:HAN_KHONG_LIET_HAI_LOAI',
] as const;

/**
 * No inference: absence from 60 handwritten rows does not disprove another
 * prohibition described on the same original page. The example-only
 * comparison is precise, with no date-selection outcome.
 */
export function traViDuMoBangQ33(ma: string): {
  menhDe: MenhDeMoBangQ33 | null;
  duocPhepKetLuanNgay: false;
} {
  const m = MENH_DE_MO_BANG_TUONG_CHU_Q33.find((x) => x.id === ma) ?? null;
  return { menhDe: m, duocPhepKetLuanNgay: false };
}

export function kiemTraMenhDeMoBangQ33(
  rows: readonly MenhDeMoBangQ33[] = MENH_DE_MO_BANG_TUONG_CHU_Q33,
): readonly string[] {
  const loi: string[] = [];
  const q33 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 33);
  if (
    !q33 ||
    q33.sha256 !== 'adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87' ||
    q33.tep !== 'KR3g0051_032.txt'
  ) {
    loi.push('Không khóa được Hán Q33 tờ WYG_032-38a');
  }
  const ids = rows.map((r) => r.id);
  if (
    ids.length !== IDS.length ||
    new Set(ids).size !== IDS.length ||
    IDS.some((id) => !ids.includes(id))
  ) {
    loi.push('Thiếu, trùng hoặc giả ID Q33 đoạn trước bảng');
  }
  for (const row of rows) {
    const exact = MENH_DE_MO_BANG_TUONG_CHU_Q33.find((x) => x.id === row.id);
    if (
      !exact ||
      JSON.stringify(row.trichHan) !== JSON.stringify(exact.trichHan) ||
      JSON.stringify(row.viDu ?? null) !== JSON.stringify(exact.viDu ?? null) ||
      row.banChat !== exact.banChat ||
      row.phamVi !== exact.phamVi ||
      row.trangThaiDoiChieu !== exact.trangThaiDoiChieu
    ) {
      loi.push('Q33 đoạn tiền bảng không khớp chứng bản gốc đã đọc: ' + row.id);
    }
    if (
      row.duocPhepKetLuanNgay !== false ||
      row.nguon.length !== 2 ||
      row.nguon[0].loaiNguon !== LoaiNguon.BAN_VIET ||
      row.nguon[0].tap !== 2 ||
      row.nguon[0].quyen !== 33 ||
      row.nguon[0].trang !== 739 ||
      row.nguon[0].daXacMinh !== true ||
      row.nguon[1].loaiNguon !== LoaiNguon.HAN_BAN ||
      row.nguon[1].quyen !== 33 ||
      row.nguon[1].muc !== '論相主' ||
      row.nguon[1].daXacMinh !== true ||
      !row.nguon[1].ghiChu?.includes('WYG_032-38a') ||
      row.trichHan.length === 0 ||
      row.trichHan.some((part) => !part.trim()) ||
      !row.tomTat.trim()
    )
      loi.push('Q33 tiền bảng sai nguồn hoặc nâng sai oracle: ' + row.id);
    if (row.viDu) {
      const existed = BANG_60_CAP_TUONG_CHU_Q33.some(
        (x) =>
          x.namSinhCanChi === row.viDu!.canChiMenh &&
          x.canChiDuocNeuLaKi === row.viDu!.canChiDangXet,
      );
      if (
        existed !== row.viDu.coTrongBang60 ||
        traCapTuongChuTrongBangQ33(row.viDu.canChiMenh, row.viDu.canChiDangXet).loai ===
          'CAN_CHI_KHONG_HOP_LE'
      ) {
        loi.push('Q33 ví dụ nguồn trước bảng bị nhầm với bảng 60: ' + row.id);
      }
    }
    if (row.id === 'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH' && row.phamVi !== 'RIENG_AN_TANG') {
      loi.push('Q33 phạm vi ngày táng bị mở rộng trái nguồn');
    }
    if (
      row.id === 'Q33:TRUOC_BANG:HAN_KHONG_LIET_HAI_LOAI' &&
      row.trangThaiDoiChieu !== 'HAN_NOI_RO_HON_BAN_VIET'
    ) {
      loi.push('Q33 nuốt mất sai khác hai bản về 故不列表');
    }
  }
  return loi;
}

import {
  HAN_CORPUS_MANIFEST,
  KANRIPO_KR3G0051_REVISION,
  MucCorpusHan,
} from './han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from './source-reference';

/**
 * Một tác phẩm Hiệp Kỷ, hai bản dịch/chép để đối chiếu.
 * Fingerprints lấy từ exact user uploads; scan KHÔNG được đưa vào Git.
 * Manifest Hán có một khoảng thiếu Q14 và dùng Wikisource revision pin thay thế.
 */
export interface TapVietHiepKy {
  ma: 'VIET_TAP_1' | 'VIET_TAP_2';
  tap: 1 | 2;
  soTrangPdf: number;
  sha256: string;
}

export const TAP_VIET_HIEP_KY: readonly TapVietHiepKy[] = [
  {
    ma: 'VIET_TAP_1',
    tap: 1,
    soTrangPdf: 979,
    sha256: '60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d',
  },
  {
    ma: 'VIET_TAP_2',
    tap: 2,
    soTrangPdf: 1001,
    sha256: '2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c',
  },
];

export type MaNhomQuyen =
  | 'BAN_NGUYEN'
  | 'NGHIA_LE'
  | 'LAP_THANH'
  | 'NGHI_KI'
  | 'DUNG_SU'
  | 'CONG_QUY'
  | 'NIEN_BIEU'
  | 'NGUYET_BIEU'
  | 'NHAT_BIEU'
  | 'LOI_DUNG'
  | 'PHU_LUC'
  | 'BIEN_NGUY';

/** Các nhóm trong nguyên thư, KHÔNG phải 12 engine hay 12 luồng UI. */
export interface NhomQuyenHiepKy {
  ma: MaNhomQuyen;
  tenViet: string;
  tenHan: string;
  tuQuyen: number;
  denQuyen: number;
}

export const NHOM_QUYEN_HIEP_KY: readonly NhomQuyenHiepKy[] = [
  { ma: 'BAN_NGUYEN', tenViet: 'Bản nguyên', tenHan: '本原', tuQuyen: 1, denQuyen: 2 },
  { ma: 'NGHIA_LE', tenViet: 'Nghĩa lệ', tenHan: '義例', tuQuyen: 3, denQuyen: 8 },
  { ma: 'LAP_THANH', tenViet: 'Lập thành', tenHan: '立成', tuQuyen: 9, denQuyen: 9 },
  { ma: 'NGHI_KI', tenViet: 'Nghi kị', tenHan: '宜忌', tuQuyen: 10, denQuyen: 10 },
  { ma: 'DUNG_SU', tenViet: 'Dụng sự', tenHan: '用事', tuQuyen: 11, denQuyen: 11 },
  { ma: 'CONG_QUY', tenViet: 'Công quy', tenHan: '公規', tuQuyen: 12, denQuyen: 13 },
  { ma: 'NIEN_BIEU', tenViet: 'Niên biểu', tenHan: '年表', tuQuyen: 14, denQuyen: 19 },
  { ma: 'NGUYET_BIEU', tenViet: 'Nguyệt biểu', tenHan: '月表', tuQuyen: 20, denQuyen: 31 },
  { ma: 'NHAT_BIEU', tenViet: 'Nhật biểu', tenHan: '日表', tuQuyen: 32, denQuyen: 32 },
  { ma: 'LOI_DUNG', tenViet: 'Lợi dụng', tenHan: '利用', tuQuyen: 33, denQuyen: 34 },
  { ma: 'PHU_LUC', tenViet: 'Phụ lục', tenHan: '附錄', tuQuyen: 35, denQuyen: 35 },
  { ma: 'BIEN_NGUY', tenViet: 'Biện ngụy', tenHan: '辨訛', tuQuyen: 36, denQuyen: 36 },
];

export interface HoSoQuyenHiepKy {
  quyen: number;
  nhom: NhomQuyenHiepKy;
  banViet: TapVietHiepKy;
  /**
   * Giữ nguyên status, filename và SHA của manifest Hán.
   * Không tự đổi ORACLE_MOT_PHAN thành VERIFIED khi hợp nhất hai bảng.
   */
  banHan: MucCorpusHan;
}

/** Không lặp lại danh sách quyển ở một manifest thứ hai. */
export const HO_SO_36_QUYEN_HIEP_KY: readonly HoSoQuyenHiepKy[] = HAN_CORPUS_MANIFEST.map(
  (banHan): HoSoQuyenHiepKy => {
    const nhom = NHOM_QUYEN_HIEP_KY.find(
      (item) => item.tuQuyen <= banHan.quyen && banHan.quyen <= item.denQuyen,
    );
    const banViet = TAP_VIET_HIEP_KY[banHan.quyen <= 13 ? 0 : 1];

    if (!nhom || !banViet) {
      throw new Error(`Không có nhóm hoặc bản Việt cho Q${banHan.quyen}`);
    }

    return { quyen: banHan.quyen, nhom, banViet, banHan };
  },
);

export const PHIEN_BAN_NGUON_HIEP_KY = {
  vietTap1Sha256: TAP_VIET_HIEP_KY[0]?.sha256,
  vietTap2Sha256: TAP_VIET_HIEP_KY[1]?.sha256,
  hanKanripoRevision: KANRIPO_KR3G0051_REVISION,
  // Không suy Q14 từ suffix Kanripo: file _014.txt trong repo là quyển 15.
  hanQ14FallbackRevision: HAN_CORPUS_MANIFEST.find((item) => item.quyen === 14)?.revision,
} as const;

export function layHoSoQuyenHiepKy(quyen: number): HoSoQuyenHiepKy | undefined {
  if (!Number.isInteger(quyen) || quyen < 1 || quyen > 36) return undefined;
  return HO_SO_36_QUYEN_HIEP_KY.find((item) => item.quyen === quyen);
}

export function kiemTraCauTrucHiepKy(
  hoSo: readonly HoSoQuyenHiepKy[] = HO_SO_36_QUYEN_HIEP_KY,
): readonly string[] {
  const loi: string[] = [];
  const quyenDaCo = new Set<number>();

  if (hoSo.length !== 36) loi.push(`Phải có đúng 36 quyển, hiện có ${hoSo.length}`);

  for (const item of hoSo) {
    if (quyenDaCo.has(item.quyen)) loi.push(`Q${item.quyen} bị trùng`);
    quyenDaCo.add(item.quyen);

    if (!Number.isInteger(item.quyen) || item.quyen < 1 || item.quyen > 36) {
      loi.push(`Số quyển không hợp lệ: ${item.quyen}`);
    }
    if (item.quyen !== item.banHan.quyen) loi.push(`Q${item.quyen}: mapping Hán sai`);
    const banHanGoc = HAN_CORPUS_MANIFEST.find((banHan) => banHan.quyen === item.quyen);
    if (
      !banHanGoc ||
      item.banHan.tep !== banHanGoc.tep ||
      item.banHan.revision !== banHanGoc.revision ||
      item.banHan.sha256 !== banHanGoc.sha256 ||
      item.banHan.nguon !== banHanGoc.nguon ||
      item.banHan.trangThai !== banHanGoc.trangThai
    ) {
      loi.push(`Q${item.quyen}: bản Hán không khớp manifest pinned`);
    }
    if (item.banViet.tap !== (item.quyen <= 13 ? 1 : 2)) {
      loi.push(`Q${item.quyen}: mapping tập Việt sai`);
    }
    if (item.quyen < item.nhom.tuQuyen || item.quyen > item.nhom.denQuyen) {
      loi.push(`Q${item.quyen}: nhóm sách không khớp`);
    }
    if (!/^[0-9a-f]{64}$/.test(item.banHan.sha256)) {
      loi.push(`Q${item.quyen}: fingerprint Hán không hợp lệ`);
    }
    if (item.quyen === 14 && item.banHan.nguon !== 'WIKISOURCE_WYG_FALLBACK') {
      loi.push('Q14: mất dấu nguồn Hán fallback');
    }
    if (item.quyen !== 14 && item.banHan.nguon !== 'KANRIPO_WYG') {
      loi.push(`Q${item.quyen}: nguồn Hán ngoài manifest pinned`);
    }
  }

  for (let quyen = 1; quyen <= 36; quyen++) {
    if (!quyenDaCo.has(quyen)) loi.push(`Thiếu Q${quyen}`);
  }

  return loi;
}

export type KetQuaTraNguonHiepKy =
  | {
      hopLe: true;
      quyen: number;
      maNguon: 'VIET_TAP_1' | 'VIET_TAP_2' | 'HAN_KANRIPO_WYG' | 'HAN_Q14_FALLBACK';
      revision: string;
      sha256: string;
      /** Trạng thái di sản từ rule, không phải chứng minh đã chạy oracle. */
      daXacMinhTrongRuleCu: boolean;
    }
  | { hopLe: false; loi: readonly string[] };

/**
 * Nối ThamChieuNguon hiện tại vào nguồn canonical mà KHÔNG sửa rule cũ.
 * Không tự sửa tap sai, đoán trang in hoặc đánh đồng mã file Hán với số quyển.
 */
export function traNguonHiepKy(thamChieu: ThamChieuNguon): KetQuaTraNguonHiepKy {
  const loi: string[] = [];
  const hoSo = layHoSoQuyenHiepKy(thamChieu.quyen);

  if (!hoSo) loi.push('Quyển phải là số nguyên từ 1 đến 36');
  if (
    thamChieu.trang !== undefined &&
    (!Number.isInteger(thamChieu.trang) || thamChieu.trang < 1)
  ) {
    loi.push('Trang in phải là số nguyên dương');
  }
  if (thamChieu.muc !== undefined && !thamChieu.muc.trim()) {
    loi.push('Mục nguồn không được rỗng');
  }
  if (thamChieu.loaiNguon === LoaiNguon.BAN_VIET) {
    if (hoSo && thamChieu.tap !== hoSo.banViet.tap) {
      loi.push(`Q${thamChieu.quyen}: bản Việt phải ghi Tập ${hoSo.banViet.tap}`);
    }
  } else if (thamChieu.loaiNguon === LoaiNguon.HAN_BAN) {
    if (thamChieu.tap !== undefined) loi.push('Hán bản không sử dụng số tập của bản Việt');
  } else {
    loi.push('Loại nguồn không thuộc hai bản chứng Hiệp Kỷ');
  }

  if (loi.length > 0 || !hoSo) return { hopLe: false, loi };

  if (thamChieu.loaiNguon === LoaiNguon.BAN_VIET) {
    return {
      hopLe: true,
      quyen: hoSo.quyen,
      maNguon: hoSo.banViet.ma,
      revision: hoSo.banViet.sha256,
      sha256: hoSo.banViet.sha256,
      daXacMinhTrongRuleCu: thamChieu.daXacMinh,
    };
  }

  return {
    hopLe: true,
    quyen: hoSo.quyen,
    maNguon: hoSo.banHan.nguon === 'KANRIPO_WYG' ? 'HAN_KANRIPO_WYG' : 'HAN_Q14_FALLBACK',
    revision: hoSo.banHan.revision,
    sha256: hoSo.banHan.sha256,
    daXacMinhTrongRuleCu: thamChieu.daXacMinh,
  };
}

/**
 * Định danh mục độc lập với thứ tự file Hán và không biến mục thành route.
 * Section canonical sẽ được thêm theo source research (D1.3+), không bịa đủ 73 mục.
 */
export function taoMaMucHiepKy(quyen: number, maMuc: string): string {
  if (!layHoSoQuyenHiepKy(quyen)) throw new Error('Quyển ngoài phạm vi Hiệp Kỷ');
  if (!/^[A-Z][A-Z0-9_]*$/.test(maMuc)) {
    throw new Error('Mã mục cần là key ổn định A-Z/0-9/_; chữ Hán nằm trong dữ liệu nguồn');
  }
  return `Q${String(quyen).padStart(2, '0')}:${maMuc}`;
}

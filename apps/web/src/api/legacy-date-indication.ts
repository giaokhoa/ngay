import type { XepLoaiNgayApi } from './date-selection';

/** Legacy result codes remain API-compatible. The public labels below are
 * provisional factor indications, never book-certified Yi/Ji or selected days.
 * No inferred good date is made from a missing unfavorable factor.
 */
const NHAN_DAU_HIEU_CHUA_KET_LUAN = {
  TOT: 'Có dấu hiệu thuận',
  TRUNG_BINH: 'Chưa rõ',
  NEN_TRANH: 'Có dấu hiệu cần tránh',
  DAI_KY: 'Có dấu hiệu cản trở',
  XUNG_TUOI: 'Có dấu hiệu xung tuổi',
} as const satisfies Readonly<Record<XepLoaiNgayApi, string>>;

export function nhanDauHieuNgayLegacy(value: XepLoaiNgayApi): string {
  return NHAN_DAU_HIEU_CHUA_KET_LUAN[value];
}

/** Every legacy date is undecided from the canonical-book point of view. */
export const GIOI_HAN_NHAN_NGAY_LEGACY =
  'Dấu hiệu tham khảo từ quy tắc cũ; chưa thể kết luận ngày tốt/xấu theo toàn bộ Hiệp Kỷ.';

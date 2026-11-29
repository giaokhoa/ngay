/**
 * Legacy activity/date classification is retained solely for backwards
 * compatibility. It is NOT the book-verified Q10/Q11 annotation/selection
 * kernel described by ADR 0013–0014. Every legacy response must carry
 * this exact scope so TOT/TRUNG_BINH cannot masquerade as book verdicts.
 */
export const GIOI_HAN_DANH_GIA_LEGACY = Object.freeze({
  phamVi: 'LEGACY_RULES_NOT_FULL_HIEP_KY_PHO_CHU' as const,
  trangThaiKetLuanSach: 'CHUA_DU_CHUNG_CU_Q10_Q11' as const,
  hoanTatPhoChuQ10: false as const,
  hoanTatDungSuQ11: false as const,
  coDuCoSoDeChonNgay: false as const,
  moTa:
    'Các nhãn Tốt/Trung bình/Nên tránh/Đại kỵ chỉ là đánh giá theo bộ quy tắc cũ ' +
    'đang được đối chiếu, chưa phải kết luận ngày tốt/xấu sau phép phô chú Nghi kị và Dụng sự ' +
    'của toàn bộ Hiệp Kỷ Biện Phương Thư. Thiếu căn cứ không có nghĩa ngày xấu.',
});

export type GioiHanDanhGiaLegacy = Readonly<typeof GIOI_HAN_DANH_GIA_LEGACY>;

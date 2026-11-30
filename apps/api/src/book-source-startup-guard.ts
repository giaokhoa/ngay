import { lapBaoCaoCauTrucHiepKy, type BaoCaoCauTrucHiepKy } from './sources/hiep-ky-rule-admission';

/**
 * D1.7 real runtime entry gate. A local unit test of the registry is
 * insufficient if the deployed server never checks its source structure.
 *
 * This does NOT permit any Xi/Ji/date rule: it only rejects an inconsistent
 * revision of the ONE Hiệp Kỷ registry before Nest HTTP routes are mounted.
 */
export function xacNhanRegistryHiepKyTruocKhoiDong(
  baoCao: BaoCaoCauTrucHiepKy = lapBaoCaoCauTrucHiepKy(),
): void {
  const errors: string[] = [...baoCao.loi];
  if (baoCao.soQuyen !== 36) errors.push('Sai số quyển tác phẩm Hiệp Kỷ (phải là 36)');
  if (baoCao.soKhoanPhoChuDaDinhVi !== 31) {
    errors.push('Sai kiểm kê 31 khoản Phô chú Q10');
  }
  if (baoCao.soMucDungSuNguonQ11 !== 73) {
    errors.push('Sai danh mục 73 mục dụng sự Q11');
  }
  if (
    baoCao.soCapTuongChuQ33DaDoiChieuHan + baoCao.soCapTuongChuQ33ChuaDoiChieuHan !==
    baoCao.soCapTuongChuQ33DaDocViet
  ) {
    errors.push('Sai phép phân hoạch cặp nguồn Hán–Việt Q33');
  }
  if (baoCao.soCapTuongChuQ33DuocPhepKetLuanNgay > baoCao.soCapTuongChuQ33DaDoiChieuHan) {
    errors.push('Không thể cấp phép oracle ngày nhiều hơn các cặp nguồn Q33 được xác minh');
  }
  if (baoCao.soMenhDeMoBangQ33DuocPhepKetLuanNgay > baoCao.soMenhDeMoBangQ33DaDoiChieu) {
    errors.push('Không thể cấp phép oracle ngày từ mệnh đề nguồn Q33 chưa đối chiếu');
  }
  if (errors.length) {
    // Only static schema/source errors: never attach user-supplied birth years.
    throw new Error('BOOK_SOURCE_REGISTRY_STARTUP_BLOCKED: ' + errors.join('; '));
  }
}

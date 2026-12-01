import { kiemTraBang12ThangBatTuongHanQ4 } from './factors/q4-bat-tuong-12-original-han-months';
import { kiemTraHaiDongGioNguonQ32 } from './date-selection/q32-two-hour-rows-original-proof';
import { kiemTraNamDongDauQ32 } from './date-selection/q32-first-five-hour-rows-source';
import { kiemTraNamDongTiepQ32 } from './date-selection/q32-next-five-hour-rows-source';
import { kiemTraNamDong11_15Q32 } from './date-selection/q32-hours-11-15-source';
import { kiemTraNamDong16_20Q32 } from './date-selection/q32-hours-16-20-source';
import { kiemTraNamDong21_25Q32 } from './date-selection/q32-hours-21-25-source';
import { kiemTraNamDong26_30Q32 } from './date-selection/q32-hours-26-30-source';
import { kiemTraNamDong31_35Q32 } from './date-selection/q32-hours-31-35-source';
import { kiemTraNamDong37_40Q32 } from './date-selection/q32-hours-37-40-source';
import { kiemTraNamDong41_45Q32 } from './date-selection/q32-hours-41-45-source';
import { kiemTraNamDong46_50Q32 } from './date-selection/q32-hours-46-50-source';
import { kiemTraNamDong51_55Q32 } from './date-selection/q32-hours-51-55-source';
import { kiemTraNamDong56_60Q32 } from './date-selection/q32-hours-56-60-source';
import { kiemTraPhu60DongQ32 } from './date-selection/q32-all-narrow-hour-coverage';
import { kiemTraNguonMauThuongQ5 } from './factors/q5-mau-thuong-after-earth-source';
import { kiemTraBonNguyetBieuHauThoVuong } from './sources/hiep-ky-q20-q31-after-earth-month-headings';
import { lapBaoCaoCauTrucHiepKy, type BaoCaoCauTrucHiepKy } from './sources/hiep-ky-rule-admission';
import { kiemTraNguonSinhKhiQ4 } from './factors/q4-sinh-khi-original-proof';
import { kiemTra22DinhNghiaNguonQ4 } from './factors/q4-22-original-han-position-ledger';
import { kiemTraNgoaiLeThienCauTheoQ4 } from './factors/q4-thien-cau-not-all-man-source-proof';
import { kiemTraNamChungBanThangQ4 } from './factors/q4-five-original-month-positions';
import { kiemTraMenhDeTuTaoQ33 } from './sources/hiep-ky-q33-construction-scope';
import { kiemTraMenhDeTuPhuongQ33 } from './sources/hiep-ky-q33-direction-source';
import {
  kiemTraQuyTacDiSanTruocKhoiDong,
  type BaoCaoQuyTacLegacyTruocKhoiDong,
} from './activities/legacy-source-structure-audit';

/**
 * D1.7 real runtime entry gate. A local unit test of the registry is
 * insufficient if the deployed server never checks its source structure.
 *
 * This does NOT permit any Xi/Ji/date rule: it only rejects an inconsistent
 * revision of the ONE Hiệp Kỷ registry before Nest HTTP routes are mounted.
 */
export function xacNhanRegistryHiepKyTruocKhoiDong(
  baoCao: BaoCaoCauTrucHiepKy = lapBaoCaoCauTrucHiepKy(),
  legacy: BaoCaoQuyTacLegacyTruocKhoiDong = kiemTraQuyTacDiSanTruocKhoiDong(),
): void {
  const errors: string[] = [
    ...baoCao.loi,
    ...legacy.loi,
    ...kiemTraMenhDeTuTaoQ33(),
    ...kiemTraMenhDeTuPhuongQ33(),
    ...kiemTraNguonSinhKhiQ4(),
    ...kiemTra22DinhNghiaNguonQ4(),
    ...kiemTraNgoaiLeThienCauTheoQ4(),
    ...kiemTraNamChungBanThangQ4(),
    ...kiemTraBang12ThangBatTuongHanQ4(),
    ...kiemTraHaiDongGioNguonQ32(),
    ...kiemTraNamDongDauQ32(),
    ...kiemTraNamDongTiepQ32(),
    ...kiemTraNamDong11_15Q32(),
    ...kiemTraNamDong16_20Q32(),
    ...kiemTraNamDong21_25Q32(),
    ...kiemTraNamDong26_30Q32(),
    ...kiemTraNamDong31_35Q32(),
    ...kiemTraNamDong37_40Q32(),
    ...kiemTraNamDong41_45Q32(),
    ...kiemTraNamDong46_50Q32(),
    ...kiemTraNamDong51_55Q32(),
    ...kiemTraNamDong56_60Q32(),
    ...kiemTraPhu60DongQ32(),
    ...kiemTraNguonMauThuongQ5(),
    ...kiemTraBonNguyetBieuHauThoVuong(),
  ];
  if (
    legacy.soVerticalHienTai !== 38 ||
    legacy.soVerticalDaKiemCauTruc !== 38 ||
    legacy.phamVi !== 'DI_SAN_CHI_KIEM_CAU_TRUC_KHONG_PHAI_ORACLE_Q10_Q11' ||
    legacy.soQuyTacDuocCapOracleQ10 !== 0 ||
    legacy.soQuyTacDaKiemCauTruc <= 0
  ) {
    errors.push('Sai phạm vi hoặc số nghiệp vụ kiểm toán quy tắc di sản');
  }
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

import {
  ketQuaChuaDuCanCu,
  kiemTraKetQuaLuanHiepKyTruocCongBo,
  type KetQuaLuanHiepKy,
} from '../date-selection/selection-outcome';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { MA_TRAN_Q10_A4 } from './q10-a4-31-clause-operation-matrix';
import {
  docChuoiChungCuA4PC01CauY,
  type ChungCuChuoiA4CauY,
} from './q10-pc01-a4-medical-source-proof';

/**
 * A4 M3/M4: a typed SHADOW ADAPTER into the canonical 3-axis outcome.
 * Uses the SAME already-created one-day Q10/Q11 source snapshot.
 *
 * This contract can be called by the book-day / selection orchestrator
 * after integrator review; it does NOT change their behavior today.
 * It NEVER invokes the legacy resolver, runs another calendar/factor
 * service or publishes Yi/Ji. No full-day Q10 oracle is available.
 */
export interface KetQuaAdapterQ10A4 {
  cheDo: 'SHADOW_ONLY_KHONG_NOI_PRODUCTION';
  nguonTichHop: 'Q10_Q11_SAME_DAY_SOURCE_BUNDLE';
  ngayDanSu: string;
  /** Preserve caller's IANA zone; never silently default on migration. */
  muiGio: string;
  maMucNguon: 'Q11:SECTION_36';
  soKhoanQ10: 31;
  nhomNguonQ11: ChungCuChuoiA4CauY['nhomNghiKyGoc'];
  dangNguonQ10: ChungCuChuoiA4CauY['dangNhanhTheoBangNguon'];
  giuKyRieng: ChungCuChuoiA4CauY['phamViKyRieng'];
  chanDoChuaOracle: readonly string[];
  chungTuNguon: Readonly<ChungCuChuoiA4CauY>;
  /** Existing canonical response shape, deliberately undecided. */
  ketQuaCanonical: Readonly<KetQuaLuanHiepKy>;
  /** Scope admission is not publication authorization. */
  choPhepPhoChu: false;
  choPhepChonNgay: false;
}

/** Explicit mapping of M1 source-witness state to the existing M4 outcome.
 * Do not map a SOURCE_ONLY grade into DA_KHOA_TRONG_PHAM_VI.
 */
export function lapAdapterQ10A4KhongCongBo(
  bo: Readonly<BoChungCuQ10Q11TheoNgay>,
): Readonly<KetQuaAdapterQ10A4> {
  if (
    MA_TRAN_Q10_A4.length !== 31 ||
    MA_TRAN_Q10_A4.some((x) => x.oracleNgay || x.productionEnabled)
  ) {
    throw new Error('A4 M4: Q10 không đủ bằng chứng để bật publication');
  }
  const source = docChuoiChungCuA4PC01CauY(bo);
  const giaoTiet = bo.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  const blockers = [
    ...(source.soMenhDeQ11ChuaKhoa > 0 ? ['Q11_SECTION_36_CON_MENH_DE_CHUA_KHOA'] : []),
    'Q10_PC01_CHUA_CO_BA_NGAY_ORACLE_NGUON_DOC_LAP',
    'Q10_CHUA_KHOA_DANG_CAT_HUNG_VA_DUC_VAN_KY_CHO_NGAY',
    'Q10_PC02_PC31_NGOAI_LE_CHUYEN_KY_CHUA_KHOA',
    ...(giaoTiet ? ['GIAO_TIET_CHUA_CHUNG_THUC_CA_NGAY'] : []),
  ];
  const result = ketQuaChuaDuCanCu(
    source.maMucNguon,
    source.ngayDanSu,
    'Q10_A4_M4_SHADOW_31_SOURCE_ONLY',
    giaoTiet ? 'THIEU_NGU_CANH' : 'CHUA_KHOA_NGUON',
    blockers,
    'Ngày dân sự theo múi giờ ' +
      bo.q10.ngay.muiGio +
      ': chỉ đối chiếu PC01/Q11 §36 và ma trận 31 khoản nguồn; chưa được phô chú, chấm điểm hoặc chọn ngày.',
  );
  const gateErrors = kiemTraKetQuaLuanHiepKyTruocCongBo(result);
  if (
    gateErrors.length !== 0 ||
    result.trangThaiChungMinh === 'DA_KHOA_TRONG_PHAM_VI' ||
    result.phoChu.loai !== 'CHUA_KET_LUAN' ||
    result.khaNangTuyenChon !== 'CHUA_THE_KET_LUAN'
  ) {
    throw new Error('A4 M4: outcome canonical chưa đóng cổng phô chú');
  }
  return {
    cheDo: 'SHADOW_ONLY_KHONG_NOI_PRODUCTION',
    nguonTichHop: 'Q10_Q11_SAME_DAY_SOURCE_BUNDLE',
    ngayDanSu: source.ngayDanSu,
    muiGio: bo.q10.ngay.muiGio,
    maMucNguon: source.maMucNguon,
    soKhoanQ10: MA_TRAN_Q10_A4.length,
    nhomNguonQ11: source.nhomNghiKyGoc,
    dangNguonQ10: source.dangNhanhTheoBangNguon,
    giuKyRieng: source.phamViKyRieng,
    chanDoChuaOracle: blockers,
    chungTuNguon: source,
    ketQuaCanonical: result,
    choPhepPhoChu: false,
    choPhepChonNgay: false,
  };
}

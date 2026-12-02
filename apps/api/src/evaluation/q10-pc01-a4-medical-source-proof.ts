import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraMucDaChonTheoPC01 } from './q10-pc01-day-source-readiness';

/**
 * A4 / #443: read-only research certificate for ONE original Q11 activity.
 * It consumes the SAME already-calculated Q10/Q11 source-day bundle.
 *
 * This is NOT a second Q10 evaluator, a new factor pass, a six-grade
 * assignment, or an authorization to publish a Yi/Ji/date-selection result.
 *
 * Source (Hán, byte-checked in the accompanying spec):
 * Q10 WYG_010-31a..33b (亥月 平日/死神), 33b..34a (six grades),
 * 73b..74a (PC01, PC04/05); Q11 WYG_011-16a..16b (§36).
 * Vietnamese T1 printed 790–793/PDF797–800, 835/PDF842,
 * 853/PDF860 reopened from the user's original scan in this A4 pass;
 * see docs/research/d4-q10-pc01-a4-medical-chain.md.
 */
const MA_CAU_Y = 'Q11:SECTION_36' as const;
const CHU_CAU_Y = '求醫療病' as const;

export type NhomNghiKyGocA4 =
  | 'CHUA_DU_CHUNG_CU_Q11'
  | 'CHI_NGHI_Q11'
  | 'DONG_THOI_NGHI_KY_Q11'
  | 'CHI_KY_Q11'
  | 'KHONG_KHOP_NGHI_KY_Q11';

export type KiemChungKyRiengA4 =
  | 'BINH_HOI_GIU_KY_CAU_Y_DO_BINH_TU_THAN'
  | 'KHONG_CO_NHANH_BINH_HOI_DUOC_CHUNG'
  | 'CHUA_DU_NGU_CANH_GIAO_TIET_HOAC_NHANH_KHAC';

/** Source table T1 in p831/PDF838, row Ngày Bình, column Thượng.
 * Hán Q10 WYG_010-32b..34a confirms the SAME conditional strength in prose;
 * WYG_010-73a table cells are absent from the pinned Hán transcription.
 * This is a rank of the ORIGINAL SOURCE BRANCH, not a scored real date.
 */
export type DangNhanhNguonA4 =
  | 'THUONG_THEO_BANG_NGUON_BINH_THANG_HOI'
  | 'CHUA_CHUNG_DUOC_DANG_BANG_NGUON_CHO_NHANH_KHAC';

export interface ChungCuChuoiA4CauY {
  ngayDanSu: string;
  maMucNguon: typeof MA_CAU_Y;
  tenHan: typeof CHU_CAU_Y;
  /** Original per-activity Q11 evidence, BEFORE any Q10 balancing. */
  nghiQ11DaKhop: readonly string[];
  kyQ11DaKhop: readonly string[];
  soMenhDeQ11ChuaKhoa: number;
  nhomNghiKyGoc: NhomNghiKyGocA4;
  /** Source-only Q10 table branch, NOT an independently certified date grade. */
  dangNhanhTheoBangNguon: DangNhanhNguonA4;
  nguonBangDangNhanh: 'T1:831/PDF838; HAN:WYG_010-32b..34a';
  /** The Hợi/Ping clause preserves only its OWN medical Ji contribution. */
  phamViKyRieng: KiemChungKyRiengA4;
  kyBinhTuThanDuocGiaiRieng: false;
  /** Six-grade table class is evidenced; full Q10 day/exception closure is NOT. */
  sauDangCanCatHung: 'CHUA_CO_ORACLE_GAN_DANG_CHO_NGAY_VA_VIEC';
  ngoaiLeGapDucVanKy: 'CHUA_CO_ORACLE_TOAN_BO_NGOAI_LE';
  chuyenKyKhac: 'CHUA_KHOA_CHUYEN_KY_THEO_DUNG_VIEC';
  phoChu: 'CHUA_DU_CHUNG_CU';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
  nguonHan: readonly [
    'WYG_011-16a..16b',
    'WYG_010-31a..33b',
    'WYG_010-33b..34a',
    'WYG_010-73b..74a',
  ];
}

/** Identifies source-only states; never chooses a date or suppresses raw Ji. */
export function docChuoiChungCuA4PC01CauY(
  bo: Readonly<BoChungCuQ10Q11TheoNgay>,
): Readonly<ChungCuChuoiA4CauY> {
  const ngay = bo.q10.ngay.ngayDanSu;
  const section = bo.q11.theoMuc[35];
  const cert = section?.chungNhanTronMenhDeNguon;
  const nguyenVanQ11 = layNguyenVanHanMucQ11(MA_CAU_Y);
  const binh = bo.binhThangHoiCanKyQ10;

  if (
    bo.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    bo.soLanTinhYeuToNgay !== 1 ||
    bo.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bo.q11.theoMuc.length !== 73 ||
    !section ||
    section.maMucNguon !== MA_CAU_Y ||
    section.tenHan !== CHU_CAU_Y ||
    !cert ||
    !nguyenVanQ11 ||
    nguyenVanQ11.so !== 36 ||
    nguyenVanQ11.maMucNguon !== MA_CAU_Y ||
    nguyenVanQ11.tieuDeHan !== CHU_CAU_Y ||
    nguyenVanQ11.trangHanMoDau !== '16a' ||
    cert.maMucNguon !== MA_CAU_Y ||
    cert.tenHan !== CHU_CAU_Y ||
    cert.trangHanMoDau !== nguyenVanQ11.trangHanMoDau ||
    cert.trangViet !== 853 ||
    cert.chuHanNen !== nguyenVanQ11.nenHan ||
    cert.chuHanKy !== nguyenVanQ11.kyHan ||
    !cert.chuHanNen?.includes('時徳') ||
    !cert.chuHanKy.includes('平日死神') ||
    binh.ngayDanSu !== ngay ||
    binh.duocPhepKetLuanCaNgay !== false ||
    binh.duocPhepGhiNenKy !== false ||
    bo.nguonSauKhoanConLaiQ10.duocKetLuanNgay !== false
  ) {
    throw new Error('A4 PC01: chứng thư Q10/Q11 ngày/cầu y không nhất quán');
  }

  // Fail closed on mismatched branch/context, without recalculating calendar or factors.
  const nguCanhNgay = bo.q10.ngay;
  const coGiaoTiet = nguCanhNgay.tietKhiDoiChiThangTrongNgay.length > 0;
  const laBinh = nguCanhNgay.trucTaiGiuaNgay === ThapNhiTruc.BINH;
  const laThangHoi = nguCanhNgay.chiThangTaiGiuaNgay === DiaChi.HOI;
  const nhanDangNhanhHopLe =
    binh.phepCan === 'CHUA_DU_CHUNG_CU_GIAO_TIET'
      ? coGiaoTiet
      : binh.phepCan === 'KHONG_PHAI_BINH_NHAT'
        ? !coGiaoTiet && !laBinh
        : binh.phepCan === 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC'
          ? !coGiaoTiet && laBinh && !laThangHoi
          : binh.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG'
            ? !coGiaoTiet && laBinh && laThangHoi
            : false;
  if (
    !nhanDangNhanhHopLe ||
    binh.chiThangTheoTiet !== nguCanhNgay.chiThangTaiGiuaNgay ||
    binh.trucTheoNgay !== nguCanhNgay.trucTaiGiuaNgay
  ) {
    throw new Error('A4 PC01: nhánh Bình/Hợi không khớp ngữ cảnh ngày');
  }

  const ready = kiemTraMucDaChonTheoPC01(cert, MA_CAU_Y);
  const nghiQ11DaKhop = cert.cacMenhDeNen
    .filter((c) => c.ketQuaDieuKien === 'KHOP_DIEU_KIEN')
    .map((c) => c.chuHan);
  const kyQ11DaKhop = cert.cacMenhDeKy
    .filter((c) => c.ketQuaDieuKien === 'KHOP_DIEU_KIEN')
    .map((c) => c.chuHan);

  const nhomNghiKyGoc: NhomNghiKyGocA4 = !ready.duDieuKienNguonQ11TheoNgay
    ? 'CHUA_DU_CHUNG_CU_Q11'
    : nghiQ11DaKhop.length > 0 && kyQ11DaKhop.length > 0
      ? 'DONG_THOI_NGHI_KY_Q11'
      : nghiQ11DaKhop.length > 0
        ? 'CHI_NGHI_Q11'
        : kyQ11DaKhop.length > 0
          ? 'CHI_KY_Q11'
          : 'KHONG_KHOP_NGHI_KY_Q11';

  const haiKyRieng = binh.cacMenhDeKy.filter((x) => x.maMucNguon === MA_CAU_Y);
  if (
    haiKyRieng.length !== 2 ||
    haiKyRieng[0]?.maNhanToKy !== '平日' ||
    haiKyRieng[1]?.maNhanToKy !== '死神' ||
    haiKyRieng.some(
      (x) =>
        x.tenHan !== CHU_CAU_Y ||
        x.laViecKyConLai !== true ||
        x.daGiaiRiengKyCuaNhanTo !== false ||
        x.duocPhepKetLuanCaNgay !== false ||
        x.duocPhepGhiNenKy !== false,
    )
  ) {
    throw new Error('A4 PC01: hai Kị nguyên bản 平日/死神 của cầu y bị tráo');
  }
  let phamViKyRieng: KiemChungKyRiengA4 =
    'KHONG_CO_NHANH_BINH_HOI_DUOC_CHUNG';
  if (binh.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG') {
    // The Bình/Hợi bridge and the original Q11 section must agree about the
    // *same* matched Yi/Ji atoms. Do not silently trust a tampered bundle.
    const kyBinhQ11 = cert.cacMenhDeKy.filter((x) => x.chuHan === '平日');
    const kyTuThanQ11 = cert.cacMenhDeKy.filter((x) => x.chuHan === '死神');
    if (
      kyBinhQ11.length !== 1 ||
      kyTuThanQ11.length !== 1 ||
      kyBinhQ11[0]?.ketQuaDieuKien !== 'KHOP_DIEU_KIEN' ||
      kyTuThanQ11[0]?.ketQuaDieuKien !== 'KHOP_DIEU_KIEN'
    ) {
      throw new Error('A4 PC01: Q11 chưa chứng Kị Bình/Tử Thần cho cùng ngày');
    }
    if (
      haiKyRieng.some(
        (x) =>
          x.ketQuaNguonQ11 !== 'KHOP_DIEU_KIEN' ||
          x.ketQuaTheoNguonQ10 !== 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG',
      )
    ) {
      throw new Error('A4 PC01: ngoại lệ Bình/Hợi không được xóa Kị chữa bệnh');
    }
    phamViKyRieng = 'BINH_HOI_GIU_KY_CAU_Y_DO_BINH_TU_THAN';
  } else if (
    binh.phepCan === 'CHUA_DU_CHUNG_CU_GIAO_TIET' ||
    binh.phepCan === 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC'
  ) {
    phamViKyRieng = 'CHUA_DU_NGU_CANH_GIAO_TIET_HOAC_NHANH_KHAC';
  }

  return {
    ngayDanSu: ngay,
    maMucNguon: MA_CAU_Y,
    tenHan: CHU_CAU_Y,
    nghiQ11DaKhop,
    kyQ11DaKhop,
    soMenhDeQ11ChuaKhoa: ready.soMenhDeGocChuaDinhNguonTrongNgay,
    nhomNghiKyGoc,
    dangNhanhTheoBangNguon:
      binh.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG'
        ? 'THUONG_THEO_BANG_NGUON_BINH_THANG_HOI'
        : 'CHUA_CHUNG_DUOC_DANG_BANG_NGUON_CHO_NHANH_KHAC',
    nguonBangDangNhanh: 'T1:831/PDF838; HAN:WYG_010-32b..34a',
    phamViKyRieng,
    kyBinhTuThanDuocGiaiRieng: false,
    sauDangCanCatHung: 'CHUA_CO_ORACLE_GAN_DANG_CHO_NGAY_VA_VIEC',
    ngoaiLeGapDucVanKy: 'CHUA_CO_ORACLE_TOAN_BO_NGOAI_LE',
    chuyenKyKhac: 'CHUA_KHOA_CHUYEN_KY_THEO_DUNG_VIEC',
    phoChu: 'CHUA_DU_CHUNG_CU',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
    nguonHan: [
      'WYG_011-16a..16b',
      'WYG_010-31a..33b',
      'WYG_010-33b..34a',
      'WYG_010-73b..74a',
    ],
  };
}

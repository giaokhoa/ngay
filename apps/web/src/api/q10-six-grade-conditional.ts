import {
  kiemTraTuKhiBonDucNguyetYemNguonQ10,
  type NgoaiLeTuKhiBonDucNguyetYemQ10Api,
} from './q10-tu-khi-virtue-yem-source-waiver';
import {
  kiemTraDaiThoiHamTriNguonQ10,
  type NgoaiLeDaiThoiHamTriQ10Api,
} from './q10-dai-thoi-ham-tri-original-ji-waiver';
import {
  kiemTraYemDoiChieuDieuNguonQ10,
  type NgoaiLeYemDoiChieuDieuQ10Api,
} from './q10-yem-doi-chieu-dieu-five-virtues-waiver';
import {
  kiemTraNguyetHaiHaiDucNguonQ10,
  type NgoaiLeNguyetHaiHaiDucQ10Api,
} from './q10-nguyet-hai-hai-duc-source-waiver';
import {
  kiemTraNguyetHinhTiBinhNguonQ10,
  type NgoaiLeNguyetHinhTiBinhQ10Api,
} from './q10-nguyet-hinh-ti-binh-virtue-waiver';
import {
  kiemTraNguyetSatDucNguyenNguonQ10,
  type NgoaiLeNguyetSatDucNguyenQ10Api,
} from './q10-nguyet-sat-nguyet-duc-thien-nguyen-waiver';
import {
  kiemTraTaiSatDucQ10TheoViec,
  type NgoaiLeTaiSatDucQ10Api,
} from './q10-tai-sat-virtue-source-waiver';
import {
  kiemTraBangKyQ11SauNgoaiLeKiepSatQ10,
  type BangKyQ11SauNgoaiLeKiepSatQ10Api,
} from './q10-effective-ji-after-kiep-sat';
import {
  kiemTraKiepSatThuNgoaiLeQ10,
  type NgoaiLeKiepSatThuQ10Api,
} from './q10-kiep-sat-thu-source-exception';
import { kiemTraBeNhatNguonQ10TheoViec, type BeNhatNguonQ10Api } from './q10-be-day-priority';
import { kiemTraManNhatNguonQ10TheoViec, type ManNhatQ10Api } from './q10-man-day-priority';
import { kiemTraNguonThuNhatChuDaoQ10, type ThuNhatChuDaoQ10Api } from './q10-thu-day-priority';
import {
  kiemTraLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangTheoViecQ10Api,
} from './q10-six-grade-exclusion';

type Nghia =
  | 'TU_NEN_KHONG_TU_KY'
  | 'TU_NEN_LAN_TU_KY'
  | 'TU_KY_KHONG_TU_NEN'
  | 'MOI_VIEC_DEU_KY'
  | 'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC';
type ThaoTac =
  | 'THEO_NEN_BO_KY'
  | 'THEO_CA_NEN_VA_KY'
  | 'THEO_KY_BO_NEN'
  | 'MOI_VIEC_DEU_KY'
  | 'KHONG_CO_MENH_DE_KHONG_DUC';
interface NhanhQ10 {
  bac: string;
  giaDinhGapDuc: boolean;
  hanNguon: string;
  nghiaQ10: Nghia;
  thaoTacNeuDuDuKien: ThaoTac;
  soMenhDeNenGocKhop: number;
  soMenhDeKyGocKhop: number;
  duocChonNhanhChoNgay: false;
  duocPhepPhoChu: false;
}

export interface PhepCanSauDangGiaDinhQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a';
  trangViet: readonly [793, 794];
  trangHan: readonly ['33b', '34a'];
  soMenhDeNenNguonKhop: number;
  soMenhDeKyNguonKhop: number;
  soMenhDeChuaDinhNguon: number;
  trangThaiNguonQ11:
    'DA_CHUNG_MINH_TOAN_BO_MENH_DE_NGUON_THEO_NGAY' | 'CHUA_DU_CHUNG_CU_TOAN_BO_MENH_DE_Q11';
  loaiTru: LoaiTruSauDangTheoViecQ10Api;
  thuNhatChuDaoTheoViec: ThuNhatChuDaoQ10Api;
  manNhatChuDaoTheoViec: ManNhatQ10Api;
  beNhatChuDaoTheoViec: BeNhatNguonQ10Api;
  ngoaiLeKyKiepSatThuQ10TheoViec: NgoaiLeKiepSatThuQ10Api;
  ngoaiLeTaiSatDucQ10TheoViec: NgoaiLeTaiSatDucQ10Api;
  ngoaiLeNguyetSatDucNguyenQ10TheoViec: NgoaiLeNguyetSatDucNguyenQ10Api;
  ngoaiLeNguyetHinhTiBinhQ10TheoViec: NgoaiLeNguyetHinhTiBinhQ10Api;
  ngoaiLeNguyetHaiHaiDucQ10TheoViec: NgoaiLeNguyetHaiHaiDucQ10Api;
  ngoaiLeYemDoiChieuDieuQ10TheoViec: NgoaiLeYemDoiChieuDieuQ10Api;
  ngoaiLeDaiThoiHamTriQ10TheoViec: NgoaiLeDaiThoiHamTriQ10Api;
  ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: NgoaiLeTuKhiBonDucNguyetYemQ10Api;
  bangKyQ11SauNgoaiLeKiepSatQ10: BangKyQ11SauNgoaiLeKiepSatQ10Api;
  trangThaiPhepCan:
    | 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON'
    | 'CHI_MO_PHONG_DIEU_KIEN_DO_CHUA_XAC_DINH_DANG_VA_DUC';
  cacNhanhGiaDinh: readonly NhanhQ10[];
  daXacDinhDangThucTe: false;
  daXacDinhDucApDung: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const SOURCE_ROWS = [
  ['THUONG_GI_THANG_HUNG', '其上吉足勝凶從宜不從忌', 'TU_NEN_KHONG_TU_KY', 'TU_NEN_KHONG_TU_KY'],
  [
    'THUONG_THU_GI_DU_SUC_CHONG_HUNG',
    '上次吉足抵凶遇德從宜不從忌不遇從宜亦從忌',
    'TU_NEN_KHONG_TU_KY',
    'TU_NEN_LAN_TU_KY',
  ],
  [
    'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG',
    '中等吉不抵凶遇德則吉勝從宜不從忌不遇從忌不從宜',
    'TU_NEN_KHONG_TU_KY',
    'TU_KY_KHONG_TU_NEN',
  ],
  [
    'TRUNG_THU_HUNG_THANG_GI',
    '中次凶勝於吉遇德始相抵從宜亦從忌不遇從忌不從宜',
    'TU_NEN_LAN_TU_KY',
    'TU_KY_KHONG_TU_NEN',
  ],
  [
    'HA_HUNG_LAI_GAP_HUNG',
    '其下凶又逢凶遇德從忌不從宜不遇諸事皆忌',
    'TU_KY_KHONG_TU_NEN',
    'MOI_VIEC_DEU_KY',
  ],
  [
    'HA_NHAT_HUNG_CHONG_DAI_HUNG',
    '最下凶叠大凶遇德仍諸事皆忌',
    'MOI_VIEC_DEU_KY',
    'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC',
  ],
] as const;
const MEANING: Record<Nghia, ThaoTac> = {
  TU_NEN_KHONG_TU_KY: 'THEO_NEN_BO_KY',
  TU_NEN_LAN_TU_KY: 'THEO_CA_NEN_VA_KY',
  TU_KY_KHONG_TU_NEN: 'THEO_KY_BO_NEN',
  MOI_VIEC_DEU_KY: 'MOI_VIEC_DEU_KY',
  CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC: 'KHONG_CO_MENH_DE_KHONG_DUC',
};

export function kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
  row: PhepCanSauDangGiaDinhQ10Api,
  ngayDanSu: string,
  muiGio: string,
  maMucNguonQ11: string,
): boolean {
  if (
    !row ||
    row.ngayDanSu !== ngayDanSu ||
    row.muiGio !== muiGio ||
    row.maMucNguonQ11 !== maMucNguonQ11 ||
    row.maNguon !== 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a' ||
    !Array.isArray(row.trangViet) ||
    row.trangViet.join(',') !== '793,794' ||
    !Array.isArray(row.trangHan) ||
    row.trangHan.join(',') !== '33b,34a' ||
    [row.soMenhDeNenNguonKhop, row.soMenhDeKyNguonKhop, row.soMenhDeChuaDinhNguon].some(
      (x) => !Number.isInteger(x) || x < 0,
    ) ||
    row.trangThaiNguonQ11 !==
      (row.soMenhDeChuaDinhNguon === 0
        ? 'DA_CHUNG_MINH_TOAN_BO_MENH_DE_NGUON_THEO_NGAY'
        : 'CHUA_DU_CHUNG_CU_TOAN_BO_MENH_DE_Q11') ||
    !kiemTraLoaiTruSauDangQ10TheoViec(row.loaiTru, ngayDanSu, muiGio, maMucNguonQ11) ||
    !kiemTraBangKyQ11SauNgoaiLeKiepSatQ10(
      row.bangKyQ11SauNgoaiLeKiepSatQ10,
      row.ngoaiLeKyKiepSatThuQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
      row.soMenhDeKyNguonKhop,
      row.ngoaiLeTaiSatDucQ10TheoViec,
      row.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      row.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      row.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      row.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      row.ngoaiLeDaiThoiHamTriQ10TheoViec,
      row.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
    ) ||
    !kiemTraTuKhiBonDucNguyetYemNguonQ10(
      row.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    !kiemTraDaiThoiHamTriNguonQ10(
      row.ngoaiLeDaiThoiHamTriQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    !kiemTraYemDoiChieuDieuNguonQ10(
      row.ngoaiLeYemDoiChieuDieuQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    !kiemTraNguyetHaiHaiDucNguonQ10(
      row.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    !kiemTraNguyetHinhTiBinhNguonQ10(
      row.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    !kiemTraNguyetSatDucNguyenNguonQ10(
      row.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    !kiemTraTaiSatDucQ10TheoViec(
      row.ngoaiLeTaiSatDucQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    !kiemTraKiepSatThuNgoaiLeQ10(
      row.ngoaiLeKyKiepSatThuQ10TheoViec,
      ngayDanSu,
      muiGio,
      maMucNguonQ11,
    ) ||
    (row.ngoaiLeKyKiepSatThuQ10TheoViec.duocBoRiengKyKiepSatQ11 &&
      (row.thuNhatChuDaoTheoViec.nhanToChuDao !== '劫煞' ||
        row.thuNhatChuDaoTheoViec.ketQuaNhanToTheoViec !== 'NHAN_TO_Q11_KHOP_KY_GOC')) ||
    !kiemTraBeNhatNguonQ10TheoViec(row.beNhatChuDaoTheoViec, ngayDanSu, muiGio, maMucNguonQ11) ||
    row.beNhatChuDaoTheoViec.kyHuyetChiChuyenKham !==
      row.loaiTru.nhanToKyChuyenBietTrungNgay.includes('血支') ||
    !kiemTraManNhatNguonQ10TheoViec(row.manNhatChuDaoTheoViec, ngayDanSu, muiGio, maMucNguonQ11) ||
    row.manNhatChuDaoTheoViec.kyTeTuThienCauGapDucVanKy !==
      row.loaiTru.nhanToKyChuyenBietTrungNgay.includes('天狗') ||
    !kiemTraNguonThuNhatChuDaoQ10(row.thuNhatChuDaoTheoViec, ngayDanSu, muiGio, maMucNguonQ11) ||
    row.daXacDinhDangThucTe !== false ||
    row.daXacDinhDucApDung !== false ||
    row.duocPhepPhoChu !== false ||
    row.duocKetLuanNgay !== false ||
    !Array.isArray(row.cacNhanhGiaDinh)
  )
    return false;
  const blocked = row.loaiTru.trangThai === 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG';
  if (
    row.trangThaiPhepCan !==
      (blocked
        ? 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON'
        : 'CHI_MO_PHONG_DIEU_KIEN_DO_CHUA_XAC_DINH_DANG_VA_DUC') ||
    row.cacNhanhGiaDinh.length !== (blocked ? 0 : 12)
  )
    return false;
  return row.cacNhanhGiaDinh.every((x, i) => {
    const s = SOURCE_ROWS[Math.floor(i / 2)]!;
    const meaning = s[i % 2 === 0 ? 2 : 3];
    return (
      x.bac === s[0] &&
      x.hanNguon === s[1] &&
      x.giaDinhGapDuc === (i % 2 === 0) &&
      x.nghiaQ10 === meaning &&
      x.thaoTacNeuDuDuKien === MEANING[meaning] &&
      x.soMenhDeNenGocKhop === row.soMenhDeNenNguonKhop &&
      x.soMenhDeKyGocKhop === row.soMenhDeKyNguonKhop &&
      x.duocChonNhanhChoNgay === false &&
      x.duocPhepPhoChu === false
    );
  });
}

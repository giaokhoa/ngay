import {
  dieuChinhTaiSatGapDucQ10TheoViec,
  type NgoaiLeTaiSatDucQ10,
} from './q10-tai-sat-virtue-source-waiver';
import {
  apDungNgoaiLeNguyetSatDucNguyenQ10,
  type NgoaiLeNguyetSatDucNguyenQ10,
} from './q10-nguyet-sat-nguyet-duc-thien-nguyen-waiver';
import {
  apDungNguyetHinhTiBinhDucNguyenQ10,
  type NgoaiLeNguyetHinhTiBinhQ10,
} from './q10-nguyet-hinh-ti-binh-virtue-waiver';
import {
  apDungNgoaiLeNguyetHaiHaiDucQ10,
  type NgoaiLeNguyetHaiHaiDucQ10,
} from './q10-nguyet-hai-hai-duc-source-waiver';
import {
  apDungYemDoiChieuDieuGapDucXaQ10,
  type NgoaiLeYemDoiChieuDieuQ10,
} from './q10-yem-doi-chieu-dieu-five-virtues-waiver';
import {
  apDungDaiThoiHamTriNguonQ10,
  type NgoaiLeDaiThoiHamTriQ10,
} from './q10-dai-thoi-ham-tri-original-ji-waiver';
import {
  apDungTuKhiBonDucNguyetYemQ10,
  type NgoaiLeTuKhiBonDucNguyetYemQ10,
} from './q10-tu-khi-virtue-yem-source-waiver';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  lapBangKyQ11SauNgoaiLeKiepSatQ10,
  type BangKyQ11SauMotNgoaiLeKiepSatQ10,
} from './q10-effective-ji-after-kiep-sat';
import {
  dieuChinhKyKiepSatNgayThuNguonQ10,
  type NgoaiLeKiepSatThuTheoViecQ10,
} from './q10-kiep-sat-thu-source-exception';
import {
  doiChieuBeNhatNguonQ10TheoViec,
  type ChungCuBeNhatNguonQ10,
} from './q10-be-day-original-priority';
import {
  doiChieuManNhatQ10TheoViec,
  type ChungCuManNhatQ10TheoViec,
} from './q10-man-day-original-priority';
import {
  doiChieuNgayThuChuDaoQ10TheoViec,
  type ChungCuNgayThuChuDaoQ10,
} from './q10-thu-day-original-priority';
import {
  lapChungCuSauDangNguonQ10,
  type BacCanCatHungNguonQ10,
  type NghiaChuNguonQ10,
} from './q10-six-grade-original-balance-source';
import {
  xetLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangNguonQ10TheoViec,
} from './q10-six-grade-source-admission-day';

/**
 * Q10 Hán WYG_010-33b..34a / Việt T1 p793–794.
 * Execute the ORIGINAL 6 × 遇德/不遇 branches against a real civil day's
 * ORIGINAL Q11 source certificate, but NEVER claim an actual grade,
 * day-specific virtue, final annotation, or recommended date.
 */
export interface NhanhCanSauDangGiaDinhQ10 {
  bac: BacCanCatHungNguonQ10;
  giaDinhGapDuc: boolean;
  hanNguon: string;
  nghiaQ10: NghiaChuNguonQ10;
  thaoTacNeuDuDuKien:
    | 'THEO_NEN_BO_KY'
    | 'THEO_CA_NEN_VA_KY'
    | 'THEO_KY_BO_NEN'
    | 'MOI_VIEC_DEU_KY'
    | 'KHONG_CO_MENH_DE_KHONG_DUC';
  soMenhDeNenGocKhop: number;
  soMenhDeKyGocKhop: number;
  duocChonNhanhChoNgay: false;
  duocPhepPhoChu: false;
}

export interface PhepCanSauDangGiaDinhQ10TheoNgay {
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
  loaiTru: Readonly<LoaiTruSauDangNguonQ10TheoViec>;
  /** Real Q10 Thu-day monthly priority, original Q11 Ji only; no final annotation. */
  thuNhatChuDaoTheoViec: Readonly<ChungCuNgayThuChuDaoQ10>;
  /** Q10 original month-specific 滿日 priority and separate 申+滿祭祀天狗 Kị. */
  manNhatChuDaoTheoViec: Readonly<ChungCuManNhatQ10TheoViec>;
  beNhatChuDaoTheoViec: Readonly<ChungCuBeNhatNguonQ10>;
  /** Executed Q10 刼煞 exception on 2 申/寅 months 收: factor Ji may truly cease for this use. */
  ngoaiLeKyKiepSatThuQ10TheoViec: Readonly<NgoaiLeKiepSatThuTheoViecQ10>;
  ngoaiLeTaiSatDucQ10TheoViec: Readonly<NgoaiLeTaiSatDucQ10>;
  ngoaiLeNguyetSatDucNguyenQ10TheoViec: Readonly<NgoaiLeNguyetSatDucNguyenQ10>;
  ngoaiLeNguyetHinhTiBinhQ10TheoViec: Readonly<NgoaiLeNguyetHinhTiBinhQ10>;
  ngoaiLeNguyetHaiHaiDucQ10TheoViec: Readonly<NgoaiLeNguyetHaiHaiDucQ10>;
  ngoaiLeYemDoiChieuDieuQ10TheoViec: Readonly<NgoaiLeYemDoiChieuDieuQ10>;
  ngoaiLeDaiThoiHamTriQ10TheoViec: Readonly<NgoaiLeDaiThoiHamTriQ10>;
  ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec: Readonly<NgoaiLeTuKhiBonDucNguyetYemQ10>;
  /** Q11 matched Ji provenance after ONLY the certified Q10 KiepSat source exception. */
  bangKyQ11SauNgoaiLeKiepSatQ10: Readonly<BangKyQ11SauMotNgoaiLeKiepSatQ10>;
  trangThaiPhepCan:
    | 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON'
    | 'CHI_MO_PHONG_DIEU_KIEN_DO_CHUA_XAC_DINH_DANG_VA_DUC';
  cacNhanhGiaDinh: readonly NhanhCanSauDangGiaDinhQ10[];
  daXacDinhDangThucTe: false;
  daXacDinhDucApDung: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const DICH_PHEP_CAN: Readonly<
  Record<NghiaChuNguonQ10, NhanhCanSauDangGiaDinhQ10['thaoTacNeuDuDuKien']>
> = Object.freeze({
  TU_NEN_KHONG_TU_KY: 'THEO_NEN_BO_KY',
  TU_NEN_LAN_TU_KY: 'THEO_CA_NEN_VA_KY',
  TU_KY_KHONG_TU_NEN: 'THEO_KY_BO_NEN',
  MOI_VIEC_DEU_KY: 'MOI_VIEC_DEU_KY',
  CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC: 'KHONG_CO_MENH_DE_KHONG_DUC',
});

const THU_TU_SAU_DANG = [
  'THUONG_GI_THANG_HUNG',
  'THUONG_THU_GI_DU_SUC_CHONG_HUNG',
  'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG',
  'TRUNG_THU_HUNG_THANG_GI',
  'HA_HUNG_LAI_GAP_HUNG',
  'HA_NHAT_HUNG_CHONG_DAI_HUNG',
] as const;

/** No second calendar or factor pass; same day→use / use→day bundle. */
export function tinhNhanhSauDangGiaDinhQ10TheoNgay(
  b: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      | 'q10'
      | 'q11'
      | 'bonYeuToNguonQ5ChoPC31'
      | 'phamVi'
      | 'soLanTinhYeuToNgay'
      | 'nguonSauKhoanConLaiQ10'
      | 'kyChuyenBietKhongHoaGiaiQ10'
      | 'kyChuyenBietBoSungQ10'
    >
  >,
  maMucNguonQ11: string,
): Readonly<PhepCanSauDangGiaDinhQ10TheoNgay> {
  const loaiTru = xetLoaiTruSauDangQ10TheoViec(b, maMucNguonQ11);
  const thuNhatChuDaoTheoViec = doiChieuNgayThuChuDaoQ10TheoViec(b, maMucNguonQ11);
  const manNhatChuDaoTheoViec = doiChieuManNhatQ10TheoViec(b, maMucNguonQ11);
  const beNhatChuDaoTheoViec = doiChieuBeNhatNguonQ10TheoViec(b, maMucNguonQ11);
  const ngoaiLeKyKiepSatThuQ10TheoViec = dieuChinhKyKiepSatNgayThuNguonQ10(b, maMucNguonQ11);
  const ngoaiLeTaiSatDucQ10TheoViec = dieuChinhTaiSatGapDucQ10TheoViec(b, maMucNguonQ11);
  const ngoaiLeNguyetSatDucNguyenQ10TheoViec = apDungNgoaiLeNguyetSatDucNguyenQ10(b, maMucNguonQ11);
  const ngoaiLeNguyetHinhTiBinhQ10TheoViec = apDungNguyetHinhTiBinhDucNguyenQ10(b, maMucNguonQ11);
  const ngoaiLeNguyetHaiHaiDucQ10TheoViec = apDungNgoaiLeNguyetHaiHaiDucQ10(b, maMucNguonQ11);
  const ngoaiLeYemDoiChieuDieuQ10TheoViec = apDungYemDoiChieuDieuGapDucXaQ10(b, maMucNguonQ11);
  const ngoaiLeDaiThoiHamTriQ10TheoViec = apDungDaiThoiHamTriNguonQ10(b, maMucNguonQ11);
  const ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec = apDungTuKhiBonDucNguyetYemQ10(b, maMucNguonQ11);
  if (
    ngoaiLeKyKiepSatThuQ10TheoViec.duocBoRiengKyKiepSatQ11 &&
    (thuNhatChuDaoTheoViec.nhanToChuDao !== '劫煞' ||
      thuNhatChuDaoTheoViec.ketQuaNhanToTheoViec !== 'NHAN_TO_Q11_KHOP_KY_GOC')
  )
    throw new Error('Q10 Thu nhật: ngoại lệ Kiếp Sát không cùng Q11 ngày/việc');
  const source = b.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon;
  // Validate the ENTIRE original 6-grade source matrix even on a day
  // excluded by 建/破/專忌; the shortcut must not bypass source identity.
  if (JSON.stringify(source) !== JSON.stringify(lapChungCuSauDangNguonQ10())) {
    throw new Error('Q10 sáu đẳng: sai chữ nguồn hoặc thứ tự sáu cấp Q10 gốc');
  }
  const cert = b.q11.theoMuc.find((r) => r.maMucNguon === maMucNguonQ11)?.chungNhanTronMenhDeNguon;
  if (
    !cert ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    cert.maMucNguon !== maMucNguonQ11 ||
    source.cauNguonNghiepVu.length !== 6 ||
    source.maNguon !== 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a' ||
    source.ketQuaPhanDangTrongNgay !== 'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG' ||
    source.ketQuaDucNgayTheoNguon !== 'CHUA_CO_ORACLE_DUC_AP_DUNG_CHO_SAU_DANG' ||
    source.duocKetLuanNgay !== false ||
    [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].some(
      (r) =>
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(r.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 sáu đẳng: sai nguồn gốc Q11 hoặc giả phân đẳng, Đức');

  const unknown = [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].filter(
    (r) => r.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
  ).length;
  if (
    cert.daKhoaToanBoMucQ11TrongNgay !== (unknown === 0) ||
    (cert.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY') !== (unknown === 0)
  )
    throw new Error('Q10 sáu đẳng: giả trọn mệnh đề Q11');

  const bangKyQ11SauNgoaiLeKiepSatQ10 = lapBangKyQ11SauNgoaiLeKiepSatQ10(
    cert,
    ngoaiLeKyKiepSatThuQ10TheoViec,
    ngoaiLeTaiSatDucQ10TheoViec,
    ngoaiLeNguyetSatDucNguyenQ10TheoViec,
    ngoaiLeNguyetHinhTiBinhQ10TheoViec,
    ngoaiLeNguyetHaiHaiDucQ10TheoViec,
    ngoaiLeYemDoiChieuDieuQ10TheoViec,
    ngoaiLeDaiThoiHamTriQ10TheoViec,
    ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
  );
  const yi = cert.cacMenhDeNen.filter((r) => r.ketQuaDieuKien === 'KHOP_DIEU_KIEN').length;
  const ji = cert.cacMenhDeKy.filter((r) => r.ketQuaDieuKien === 'KHOP_DIEU_KIEN').length;
  const blocked = loaiTru.trangThai === 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG';
  const branches: NhanhCanSauDangGiaDinhQ10[] = [];
  if (!blocked)
    for (const [i, row] of source.cauNguonNghiepVu.entries()) {
      if (
        row.bac !== THU_TU_SAU_DANG[i] ||
        row.duocPhepGanDangChoNgay !== false ||
        row.duocPhepPhoChu !== false
      )
        throw new Error('Q10 sáu đẳng: sai thứ tự sáu cấp Hán gốc');
      for (const virtue of [true, false]) {
        const meaning = virtue ? row.khiGapDuc : row.khiKhongGapDuc;
        branches.push({
          bac: row.bac,
          giaDinhGapDuc: virtue,
          hanNguon: row.chuHanChinhXac,
          nghiaQ10: meaning,
          thaoTacNeuDuDuKien: DICH_PHEP_CAN[meaning],
          soMenhDeNenGocKhop: yi,
          soMenhDeKyGocKhop: ji,
          duocChonNhanhChoNgay: false,
          duocPhepPhoChu: false,
        });
      }
    }

  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    muiGio: b.q10.ngay.muiGio,
    maMucNguonQ11,
    maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a',
    trangViet: [793, 794],
    trangHan: ['33b', '34a'],
    soMenhDeNenNguonKhop: yi,
    soMenhDeKyNguonKhop: ji,
    soMenhDeChuaDinhNguon: unknown,
    trangThaiNguonQ11:
      unknown === 0
        ? 'DA_CHUNG_MINH_TOAN_BO_MENH_DE_NGUON_THEO_NGAY'
        : 'CHUA_DU_CHUNG_CU_TOAN_BO_MENH_DE_Q11',
    loaiTru,
    thuNhatChuDaoTheoViec,
    manNhatChuDaoTheoViec,
    beNhatChuDaoTheoViec,
    ngoaiLeKyKiepSatThuQ10TheoViec,
    ngoaiLeTaiSatDucQ10TheoViec,
    ngoaiLeNguyetSatDucNguyenQ10TheoViec,
    ngoaiLeNguyetHinhTiBinhQ10TheoViec,
    ngoaiLeNguyetHaiHaiDucQ10TheoViec,
    ngoaiLeYemDoiChieuDieuQ10TheoViec,
    ngoaiLeDaiThoiHamTriQ10TheoViec,
    ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
    bangKyQ11SauNgoaiLeKiepSatQ10,
    trangThaiPhepCan: blocked
      ? 'KHONG_THU_DUONG_SAU_DANG_DO_LOAI_TRU_NGUON'
      : 'CHI_MO_PHONG_DIEU_KIEN_DO_CHUA_XAC_DINH_DANG_VA_DUC',
    cacNhanhGiaDinh: branches,
    daXacDinhDangThucTe: false,
    daXacDinhDucApDung: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

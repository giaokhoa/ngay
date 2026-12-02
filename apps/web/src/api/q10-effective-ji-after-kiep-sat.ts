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
import type { NgoaiLeKiepSatThuQ10Api } from './q10-kiep-sat-thu-source-exception';

/** Original Q11 source leaf identified by exact position and glyph. */
export interface DongKyQ11SauMotNgoaiLeQ10Api {
  thuTuMenhDeKyQ11: number;
  chuHan: string;
  loaiNguonQ11: string;
  maYeuToQ11: string | null;
}

/** This is a DIFF after exactly ONE Q10 factor waiver, NOT all Q10 annotations. */
export interface BangKyQ11SauNgoaiLeKiepSatQ10Api {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-39a..56a+Q11:ORIGINAL_JI';
  soMenhDeKyGocQ11: number;
  cacKyNguonQ11DaKhop: readonly DongKyQ11SauMotNgoaiLeQ10Api[];
  cacKyBoRiengTheoQ10: readonly DongKyQ11SauMotNgoaiLeQ10Api[];
  cacKyConSauRiengNgoaiLeKiepSat: readonly DongKyQ11SauMotNgoaiLeQ10Api[];
  cacKyChuaKhoaNguonQ11: readonly DongKyQ11SauMotNgoaiLeQ10Api[];
  soKyKhopGocQ11: number;
  soKyDaBoRiengTheoQ10: number;
  soKyKhopConSauRiengNgoaiLeKiepSat: number;
  daCanHetNgoaiLeKyQ10: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

function legitRows(rows: readonly DongKyQ11SauMotNgoaiLeQ10Api[], max: number): boolean {
  return (
    Array.isArray(rows) &&
    rows.every(
      (r, i) =>
        r != null &&
        Number.isInteger(r.thuTuMenhDeKyQ11) &&
        r.thuTuMenhDeKyQ11 >= 0 &&
        r.thuTuMenhDeKyQ11 < max &&
        (i === 0 || r.thuTuMenhDeKyQ11 > rows[i - 1]!.thuTuMenhDeKyQ11) &&
        typeof r.chuHan === 'string' &&
        r.chuHan.length > 0 &&
        typeof r.loaiNguonQ11 === 'string' &&
        r.loaiNguonQ11.length > 0 &&
        (r.maYeuToQ11 === null || typeof r.maYeuToQ11 === 'string'),
    )
  );
}
const rowKey = (r: DongKyQ11SauMotNgoaiLeQ10Api) =>
  JSON.stringify([r.thuTuMenhDeKyQ11, r.chuHan, r.loaiNguonQ11, r.maYeuToQ11]);

export function kiemTraBangKyQ11SauNgoaiLeKiepSatQ10(
  p: BangKyQ11SauNgoaiLeKiepSatQ10Api,
  evidence: NgoaiLeKiepSatThuQ10Api,
  date: string,
  zone: string,
  use: string,
  soMenhDeKyGocKhop: number,
  taiSat?: NgoaiLeTaiSatDucQ10Api,
  nguyetSat?: NgoaiLeNguyetSatDucNguyenQ10Api,
  nguyetHinh?: NgoaiLeNguyetHinhTiBinhQ10Api,
  nguyetHai?: NgoaiLeNguyetHaiHaiDucQ10Api,
  yemDoi?: NgoaiLeYemDoiChieuDieuQ10Api,
  daiThoi?: NgoaiLeDaiThoiHamTriQ10Api,
  tuKhi?: NgoaiLeTuKhiBonDucNguyetYemQ10Api,
): boolean {
  if (
    !p ||
    p.maNguon !== 'Q10:WYG_010-39a..56a+Q11:ORIGINAL_JI' ||
    p.ngayDanSu !== date ||
    p.muiGio !== zone ||
    p.maMucNguonQ11 !== use ||
    evidence.ngayDanSu !== date ||
    evidence.muiGio !== zone ||
    evidence.maMucNguonQ11 !== use ||
    !Number.isInteger(p.soMenhDeKyGocQ11) ||
    p.soMenhDeKyGocQ11 < 0 ||
    p.soMenhDeKyGocQ11 > 128 ||
    !legitRows(p.cacKyNguonQ11DaKhop, p.soMenhDeKyGocQ11) ||
    !legitRows(p.cacKyBoRiengTheoQ10, p.soMenhDeKyGocQ11) ||
    !legitRows(p.cacKyConSauRiengNgoaiLeKiepSat, p.soMenhDeKyGocQ11) ||
    !legitRows(p.cacKyChuaKhoaNguonQ11, p.soMenhDeKyGocQ11) ||
    p.soKyKhopGocQ11 !== p.cacKyNguonQ11DaKhop.length ||
    p.soKyKhopGocQ11 !== soMenhDeKyGocKhop ||
    p.soKyDaBoRiengTheoQ10 !== p.cacKyBoRiengTheoQ10.length ||
    p.soKyKhopConSauRiengNgoaiLeKiepSat !== p.cacKyConSauRiengNgoaiLeKiepSat.length ||
    p.soKyDaBoRiengTheoQ10 !==
      (evidence.duocBoRiengKyKiepSatQ11 ? 1 : 0) +
        (evidence.duocBoRiengKyThuNhatQ11 ? 1 : 0) +
        (taiSat?.duocBoRiengKyTaiSatQ11 ? 1 : 0) +
        (nguyetSat?.duocBoRiengKyNguyetSatQ11 ? 1 : 0) +
        (nguyetHinh?.duocBoRiengKyNguyetHinhQ11 ? 1 : 0) +
        (nguyetHai?.duocBoRiengKyNguyetHaiQ11 ? 1 : 0) +
        (yemDoi?.duocBoRiengKyYemDoiChieuDieuQ11 ? 1 : 0) +
        (daiThoi?.duocBoRiengKyDaiThoiHamTriQ11 ? 1 : 0) +
        (tuKhi?.duocBoRiengKyTuKhiQ11 ? 1 : 0) ||
    (taiSat !== undefined && !kiemTraTaiSatDucQ10TheoViec(taiSat, date, zone, use)) ||
    (nguyetSat !== undefined && !kiemTraNguyetSatDucNguyenNguonQ10(nguyetSat, date, zone, use)) ||
    (nguyetHinh !== undefined && !kiemTraNguyetHinhTiBinhNguonQ10(nguyetHinh, date, zone, use)) ||
    (nguyetHai !== undefined && !kiemTraNguyetHaiHaiDucNguonQ10(nguyetHai, date, zone, use)) ||
    (yemDoi !== undefined && !kiemTraYemDoiChieuDieuNguonQ10(yemDoi, date, zone, use)) ||
    (daiThoi !== undefined && !kiemTraDaiThoiHamTriNguonQ10(daiThoi, date, zone, use)) ||
    (tuKhi !== undefined && !kiemTraTuKhiBonDucNguyetYemNguonQ10(tuKhi, date, zone, use)) ||
    p.soKyKhopConSauRiengNgoaiLeKiepSat !== p.soKyKhopGocQ11 - p.soKyDaBoRiengTheoQ10 ||
    p.cacKyNguonQ11DaKhop.length + p.cacKyChuaKhoaNguonQ11.length > p.soMenhDeKyGocQ11 ||
    p.daCanHetNgoaiLeKyQ10 !== false ||
    p.duocPhepPhoChu !== false ||
    p.duocKetLuanNgay !== false
  )
    return false;

  const positive = new Map(p.cacKyNguonQ11DaKhop.map((r) => [r.thuTuMenhDeKyQ11, rowKey(r)]));
  const removed = new Map(p.cacKyBoRiengTheoQ10.map((r) => [r.thuTuMenhDeKyQ11, rowKey(r)]));
  const remaining = new Map(
    p.cacKyConSauRiengNgoaiLeKiepSat.map((r) => [r.thuTuMenhDeKyQ11, rowKey(r)]),
  );
  // For this original Q11 factor, both its Hán glyph and its canonical
  // factor code must agree. A corrupted surviving row must NOT masquerade
  // as another source factor after the Q10 Kiếp Sát exception.
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '死氣') !== (r.maYeuToQ11 === 'TU_KHI')))
    return false;
  if (
    p.cacKyNguonQ11DaKhop.some(
      (r) => (r.chuHan === '大時' || r.chuHan === '咸池') !== (r.maYeuToQ11 === 'DAI_THOI'),
    )
  )
    return false;
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '厭對') !== (r.maYeuToQ11 === 'YEM_DOI')))
    return false;
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '招搖') !== (r.maYeuToQ11 === 'CHIEU_DIEU')))
    return false;
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '月害') !== (r.maYeuToQ11 === 'NGUYET_HAI')))
    return false;
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '月刑') !== (r.maYeuToQ11 === 'NGUYET_HINH')))
    return false;
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '月煞') !== (r.maYeuToQ11 === 'NGUYET_SAT')))
    return false;
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '災煞') !== (r.maYeuToQ11 === 'TAI_SAT')))
    return false;
  if (p.cacKyNguonQ11DaKhop.some((r) => (r.chuHan === '劫煞') !== (r.maYeuToQ11 === 'KIEP_SAT')))
    return false;
  if (
    p.cacKyBoRiengTheoQ10.some(
      (r) =>
        !(
          (r.chuHan === '劫煞' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'KIEP_SAT') ||
          (r.chuHan === '收日' && r.loaiNguonQ11 === 'TRUC' && r.maYeuToQ11 === null) ||
          (r.chuHan === '災煞' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'TAI_SAT') ||
          (r.chuHan === '月煞' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'NGUYET_SAT') ||
          (r.chuHan === '月刑' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'NGUYET_HINH') ||
          (r.chuHan === '月害' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'NGUYET_HAI') ||
          (r.chuHan === '厭對' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'YEM_DOI') ||
          (r.chuHan === '招搖' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'CHIEU_DIEU') ||
          (r.chuHan === '死氣' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === 'TU_KHI') ||
          ((r.chuHan === '大時' || r.chuHan === '咸池') &&
            r.loaiNguonQ11 === 'YEU_TO' &&
            r.maYeuToQ11 === 'DAI_THOI')
        ),
    )
  )
    return false;
  if (
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '劫煞') !== evidence.duocBoRiengKyKiepSatQ11 ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '收日') !== evidence.duocBoRiengKyThuNhatQ11 ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '災煞') !==
      (taiSat?.duocBoRiengKyTaiSatQ11 === true) ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '月煞') !==
      (nguyetSat?.duocBoRiengKyNguyetSatQ11 === true) ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '月刑') !==
      (nguyetHinh?.duocBoRiengKyNguyetHinhQ11 === true) ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '月害') !==
      (nguyetHai?.duocBoRiengKyNguyetHaiQ11 === true) ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '厭對' || r.chuHan === '招搖') !==
      (yemDoi?.duocBoRiengKyYemDoiChieuDieuQ11 === true) ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '大時' || r.chuHan === '咸池') !==
      (daiThoi?.duocBoRiengKyDaiThoiHamTriQ11 === true) ||
    p.cacKyBoRiengTheoQ10.some((r) => r.chuHan === '死氣') !==
      (tuKhi?.duocBoRiengKyTuKhiQ11 === true)
  )
    return false;
  for (const [idx, key] of removed) {
    if (positive.get(idx) !== key || remaining.has(idx)) return false;
  }
  for (const [idx, key] of positive) {
    if (removed.has(idx)) {
      if (remaining.has(idx)) return false;
    } else if (remaining.get(idx) !== key) return false;
  }
  if ([...remaining.keys()].some((idx) => !positive.has(idx) || removed.has(idx))) return false;
  const unknownIdx = p.cacKyChuaKhoaNguonQ11.map((r) => r.thuTuMenhDeKyQ11);
  if (unknownIdx.some((idx) => positive.has(idx))) return false;
  return true;
}

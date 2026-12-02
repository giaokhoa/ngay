import { soSanhNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { kiemTraNguonMauThuongQ5 } from '../factors/q5-mau-thuong-after-earth-source';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapChungCuPhuChuThoVuongQ20Q31 } from './q11-after-earth-four-month-month-table';
import {
  MUOI_LAM_KY_SAU_THO_VUONG_Q11,
  type BangChungCuSauThoVuongMucQ11,
} from './q11-after-earth-source-evidence';
import { doiChieuChiMuaMauThuongQ5 } from './q11-q5-mau-thuong-seasonal-position';
import type { KetQuaDieuKienNguon } from './source-condition';

/**
 * A1 / #440 M2–M4: a read-only typed **projection of the existing source
 * kernel**. Supply the bundle returned by lapBoChungCuNguonQ10Q11TheoNgay.
 * This adds ZERO factor passes, ZERO distinct calendar computations and
 * ZERO Q10/Q11 activity/day outcomes. No production shared files changed.
 *
 * Three independent proofs in ONE object:
 *  - Q1 civil-day DURING position (the project's documented convention);
 *  - four original Q5 母倉 seasonal/nonmatch operands;
 *  - fifteen original Q11 Ji with unresolved 後 + four month headings.
 * A Q5 definite FALSE is permitted ONLY if both book-branch sets exclude
 * the stable day's Chi. Seasonal KHOP does NOT imply book Yi TRUE.
 */

export type NguonKetQuaSauThoVuong = 'CHUA_DU_CHUNG_CU';

export interface ChungCuNghiMauThuongA1 {
  maMucNguon: 'Q11:SECTION_53' | 'Q11:SECTION_68' | 'Q11:SECTION_69' | 'Q11:SECTION_70';
  so: 53 | 68 | 69 | 70;
  tenHan: '納財' | '栽種' | '牧養' | '納畜';
  toHanQ11: '20b' | '24a' | '24b' | '25a';
  trangVietInQ11: readonly number[];
  trangVietPdfQ11: readonly number[];
  nguonQ5: 'Q5:MAU_THUONG';
  chuHanMenhDe: '母倉';
  tapVietQ5: 1;
  trangVietQ5: readonly [415, 416];
  toHanQ5: 'WYG_005-26b..27a';
  chiTheoMua: readonly DiaChi[];
  chiSauThoVuong: readonly [DiaChi.TI, DiaChi.NGO];
  /** Can be TRUE/FALSE for this seasonal BRANCH only, not for 母倉 Yi. */
  ketQuaChiTheoMua: KetQuaDieuKienNguon;
  ketQuaRanhSauThoVuong: NguonKetQuaSauThoVuong;
  /** FALSE if day Chi is outside both possible book sets; otherwise UNKNOWN. */
  ketQuaNghiNguonQ11: 'KHONG_KHOP_DIEU_KIEN' | NguonKetQuaSauThoVuong;
  duocPhatNghi: false;
  duocKetLuanNgay: false;
}

export interface ChungCuKySauThoVuongA1 {
  maMucNguon: string;
  so: number;
  tenHan: string;
  tenViet: string;
  toHanQ11: string;
  trangVietInQ11: readonly number[];
  trangVietPdfQ11: readonly number[];
  chuHanMenhDe: '土王用事後';
  /** THE ORIGINAL WHOLE Ji from the pinned Q11 source, not factor-based inference. */
  cauKyHanQ11: string;
  /** Preserve §56 canal/well and §58 wall/holes scopes, no blanket Ji. */
  hanCheViecHan: string | null;
  ketQuaKyNguonQ11: NguonKetQuaSauThoVuong;
  duocPhatKy: false;
  duocKetLuanNgay: false;
}

const BON_NGHI_MAU_THUONG_Q11 = [
  {
    so: 53,
    tenHan: '納財',
    toHanQ11: '20b',
    trangVietInQ11: [857, 858],
    trangVietPdfQ11: [864, 865],
  },
  { so: 68, tenHan: '栽種', toHanQ11: '24a', trangVietInQ11: [861], trangVietPdfQ11: [868] },
  { so: 69, tenHan: '牧養', toHanQ11: '24b', trangVietInQ11: [861], trangVietPdfQ11: [868] },
  {
    so: 70,
    tenHan: '納畜',
    toHanQ11: '25a',
    trangVietInQ11: [861, 862],
    trangVietPdfQ11: [868, 869],
  },
] as const;

export interface ChungCuCumThoVuongMauThuongA1 {
  ngayDanSu: string;
  muiGio: string;
  q1DangThoVuong: boolean;
  q1Ranh: BoChungCuQ10Q11TheoNgay['ranhMauThuongQ5']['vungRanh'];
  q5MocSauThoVuong: NguonKetQuaSauThoVuong;
  q11MocSauThoVuong: NguonKetQuaSauThoVuong;
  coJieDoiChiThangTrongNgay: boolean;
  chiThangTheoTietTaiGiuaNgay: DiaChi;
  chiNgay: DiaChi;
  ghiChuThang: BoChungCuQ10Q11TheoNgay['phuChuThoVuongNguyetBieu'];
  /** Exact original 15 + 4 entries in fixed Q11 section order. */
  cacKy: readonly ChungCuKySauThoVuongA1[];
  cacNghiMauThuong: readonly ChungCuNghiMauThuongA1[];
  /** Existing §56 Q10–Q11 scoped-day source clauses, reused by reference. */
  viecCon56: BoChungCuQ10Q11TheoNgay['lienHePhamViQ10Q11'];
  /** Existing Q11 §58 stop-Ji original clauses, reused by reference. */
  viecCon58: BoChungCuQ10Q11TheoNgay['q11']['theoMuc'][number]['menhDeCoPhamVi'];
  soLanTinhYeuToNgay: 1;
  phamVi: 'A1_SOURCE_CLUSTER_PROOF_ONLY_NOT_Q10_BALANCE';
  duocKetLuanNgay: false;
}

function khoaNguonKyA1(
  entry: Readonly<BangChungCuSauThoVuongMucQ11>,
  source: NonNullable<
    BoChungCuQ10Q11TheoNgay['q11']['theoMuc'][number]['chungNhanTronMenhDeNguon']
  >,
) {
  const original = layNguyenVanHanMucQ11(entry.maMucNguon);
  const leaf = source.cacMenhDeKy.filter((row) => row.chuHan === '土王用事後');
  if (
    !original ||
    original.so !== entry.so ||
    original.tieuDeHan !== entry.tenHan ||
    original.trangHanMoDau !== entry.toHanMoDau ||
    original.kyHan.indexOf('土王用事後') < 0 ||
    original.kyHan.slice(original.kyHan.indexOf('土王用事後') + '土王用事後'.length) !==
      (entry.hanCheViecHan ?? '') ||
    source.daKhoaToanBoMucQ11TrongNgay !== false ||
    source.duocKetLuanNgay !== false ||
    leaf.length !== 1 ||
    leaf[0]!.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' ||
    entry.duocPhepPhatKyQ11 !== false ||
    entry.duocKetLuanNgay !== false
  ) {
    throw new Error('A1: giả nguồn hoặc cấp Kị ngày trái chữ 後 Quyển 11');
  }
  return original.kyHan;
}

/** Integrator-ready source projection: accepts ONLY the shared one-pass bundle. */
export function lapChungCuCumThoVuongMauThuongA1(
  bundle: Readonly<BoChungCuQ10Q11TheoNgay>,
): Readonly<ChungCuCumThoVuongMauThuongA1> {
  if (kiemTraNguonMauThuongQ5().length) {
    throw new Error('A1: nguồn Mẫu Thương Q5 đã bị sửa');
  }
  const day = bundle.thoVuong.ngayDanSu;
  const zone = bundle.thoVuong.muiGio;
  const dateFact = bundle.q10.ngay;
  const jieChanged = dateFact.tietKhiDoiChiThangTrongNgay.length !== 0;
  const month = dateFact.chiThangTaiGiuaNgay;
  const branch = dateFact.chiNgay;
  // Recheck temporal integrity from the SAME four Q1 windows, WITHOUT
  // invoking a second date calculator. A forged DURING flag is not evidence
  // of Q11 AFTER and must not pass this source projection.
  const inside = bundle.thoVuong.khoangThoVuong.find(
    (w) => soSanhNgayDanSu(day, w.tuNgay) >= 0 && soSanhNgayDanSu(day, w.denTruocNgay) < 0,
  );
  const lap = bundle.thoVuong.khoangThoVuong.find((w) => w.denTruocNgay === day);
  const expectedRegion = inside
    ? inside.tuNgay === day
      ? 'NGAY_DAU_18_NGAY'
      : 'SAU_NGAY_DAU_TRUOC_LAP'
    : lap
      ? 'NGAY_LAP'
      : 'NGOAI_18_NGAY_THO_VUONG';
  if (
    !day ||
    !zone ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.ngayAm.ngayDanSu !== day ||
    bundle.ngayAm.muiGio !== zone ||
    bundle.ranhMauThuongQ5.ngay !== day ||
    bundle.ranhMauThuongQ5.dangThoVuongQ1 !== bundle.thoVuong.dangThoVuong ||
    bundle.thoVuong.dangThoVuong !== Boolean(inside) ||
    bundle.ranhMauThuongQ5.vungRanh !== expectedRegion ||
    bundle.ranhMauThuongQ5.ngayBatDau !== ((inside ?? lap)?.tuNgay ?? null) ||
    bundle.ranhMauThuongQ5.ngayLap !== ((inside ?? lap)?.denTruocNgay ?? null) ||
    bundle.ranhMauThuongQ5.ketQuaMenhDeMauThuong !== 'CHUA_DU_CHUNG_CU' ||
    bundle.ranhMauThuongQ5.duocPhepGhiNhanNhanToQ11 !== false ||
    bundle.ranhMauThuongQ5.duocPhepKetLuanNgay !== false ||
    bundle.q11.theoMuc.length !== 73 ||
    bundle.nguonSauKhoanConLaiQ10.duocKetLuanNgay !== false
  ) {
    throw new Error('A1: nguồn ngày của bundle Q10/Q11 bị giả hoặc không cùng mốc');
  }
  const expectedHeader = lapChungCuPhuChuThoVuongQ20Q31(month, jieChanged);
  if (
    JSON.stringify(bundle.phuChuThoVuongNguyetBieu) !== JSON.stringify(expectedHeader) ||
    bundle.phuChuThoVuongNguyetBieu.duocPhepGanKyTuTaoDongTho !== false ||
    bundle.phuChuThoVuongNguyetBieu.duocPhepGanMauThuongQ5 !== false
  ) {
    throw new Error('A1: điều kiện tháng/hậu Thổ Vượng Q20–31 bị giả');
  }

  const q5 = doiChieuChiMuaMauThuongQ5({
    chiThangTheoTiet: month,
    canChiNgay: { chi: branch },
    tietKhiDoiChiThangTrongNgay: dateFact.tietKhiDoiChiThangTrongNgay,
  });
  const cacNghiMauThuong: ChungCuNghiMauThuongA1[] = BON_NGHI_MAU_THUONG_Q11.map((entry) => {
    const source = bundle.q11.theoMuc[entry.so - 1];
    const text = layNguyenVanHanMucQ11('Q11:SECTION_' + entry.so);
    const cert = source?.chungNhanTronMenhDeNguon;
    const clauses = cert?.cacMenhDeNen.filter((row) => row.chuHan === '母倉') ?? [];
    if (
      !source ||
      source.maMucNguon !== 'Q11:SECTION_' + entry.so ||
      !text ||
      text.tieuDeHan !== entry.tenHan ||
      text.trangHanMoDau !== entry.toHanQ11 ||
      !text.nenHan?.includes('母倉') ||
      !cert ||
      clauses.length !== 1 ||
      clauses[0]!.ketQuaDieuKien !== q5.ketQuaMenhDeNenQ11 ||
      !clauses[0]!.chiMuaNguonMauThuongQ5 ||
      JSON.stringify(clauses[0]!.chiMuaNguonMauThuongQ5) !== JSON.stringify(q5) ||
      cert.duocKetLuanNgay !== false
    ) {
      throw new Error('A1: phép Nghi Mẫu Thương Q5/Q11 giả hoặc không cùng source kernel');
    }
    return {
      maMucNguon: source.maMucNguon as ChungCuNghiMauThuongA1['maMucNguon'],
      so: entry.so,
      tenHan: entry.tenHan,
      toHanQ11: entry.toHanQ11,
      trangVietInQ11: entry.trangVietInQ11,
      trangVietPdfQ11: entry.trangVietPdfQ11,
      nguonQ5: 'Q5:MAU_THUONG',
      chuHanMenhDe: '母倉',
      tapVietQ5: 1,
      trangVietQ5: [415, 416],
      toHanQ5: 'WYG_005-26b..27a',
      chiTheoMua: q5.chiTheoMuaNguonQ5,
      chiSauThoVuong: q5.chiRiengSauThoVuongNguonQ5,
      ketQuaChiTheoMua: q5.ketQuaViTriChiTheoMua,
      ketQuaRanhSauThoVuong: 'CHUA_DU_CHUNG_CU',
      ketQuaNghiNguonQ11: q5.ketQuaMenhDeNenQ11,
      duocPhatNghi: false,
      duocKetLuanNgay: false,
    };
  });

  const cacKy: ChungCuKySauThoVuongA1[] = MUOI_LAM_KY_SAU_THO_VUONG_Q11.map((entry) => {
    const source = bundle.q11.theoMuc[entry.so - 1];
    if (source?.maMucNguon !== entry.maMucNguon || !source.chungNhanTronMenhDeNguon) {
      throw new Error('A1: sai thứ tự hoặc thiếu mục nguyên thư Q11');
    }
    const cauKyHanQ11 = khoaNguonKyA1(entry, source.chungNhanTronMenhDeNguon);
    return {
      maMucNguon: entry.maMucNguon,
      so: entry.so,
      tenHan: entry.tenHan,
      tenViet: entry.tenViet,
      toHanQ11: entry.toHanMoDau,
      trangVietInQ11: entry.trangVietIn,
      trangVietPdfQ11: entry.trangVietPdf,
      chuHanMenhDe: '土王用事後',
      cauKyHanQ11,
      hanCheViecHan: entry.hanCheViecHan,
      ketQuaKyNguonQ11: 'CHUA_DU_CHUNG_CU',
      duocPhatKy: false,
      duocKetLuanNgay: false,
    };
  });

  const viecCon56 = bundle.lienHePhamViQ10Q11;
  const viecCon58 = bundle.q11.theoMuc[57]?.menhDeCoPhamVi;
  if (
    viecCon56.length !== 2 ||
    !viecCon56.some((x) => x.chuHanMucQ11 === '壬日止忌開渠' && x.viecConNguonKyHan === '開渠') ||
    !viecCon56.some((x) => x.chuHanMucQ11 === '卯日止忌穿井' && x.viecConNguonKyHan === '穿井') ||
    viecCon56.some((x) => x.duocKetLuanNgay !== false || x.duocPhepBoChuNen !== false) ||
    !viecCon58 ||
    viecCon58.length !== 1 ||
    viecCon58[0]!.chuHanNguon !== '止忌補垣' ||
    viecCon58[0]!.tenViecConHan !== '補垣' ||
    viecCon58[0]!.duocKetLuanNgay !== false
  ) {
    throw new Error('A1: giả phạm vi công việc §56/§58');
  }

  return {
    ngayDanSu: day,
    muiGio: zone,
    q1DangThoVuong: bundle.thoVuong.dangThoVuong,
    q1Ranh: bundle.ranhMauThuongQ5.vungRanh,
    q5MocSauThoVuong: 'CHUA_DU_CHUNG_CU',
    q11MocSauThoVuong: 'CHUA_DU_CHUNG_CU',
    coJieDoiChiThangTrongNgay: jieChanged,
    chiThangTheoTietTaiGiuaNgay: month,
    chiNgay: branch,
    ghiChuThang: bundle.phuChuThoVuongNguyetBieu,
    cacKy,
    cacNghiMauThuong,
    viecCon56,
    viecCon58,
    soLanTinhYeuToNgay: 1,
    phamVi: 'A1_SOURCE_CLUSTER_PROOF_ONLY_NOT_Q10_BALANCE',
    duocKetLuanNgay: false,
  };
}

/** Reuse ONE proof object for date→section; never recompute calendar/factors. */
export function traChungCuMucTheoNgayA1(
  proof: Readonly<ChungCuCumThoVuongMauThuongA1>,
  so: number,
) {
  return {
    ky: proof.cacKy.find((row) => row.so === so) ?? null,
    nghi: proof.cacNghiMauThuong.find((row) => row.so === so) ?? null,
  } as const;
}

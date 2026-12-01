import type { ChiMucChungCuNguonQ11 } from './q11-native-fact-witness';
import type { TrangThaiMenhDeNguonQ11 } from './q11-original-section-closure';

/**
 * Q10 PC01 — original Hán WYG_010-73b and Vietnamese T1 printed p835/PDF842:
 * first consult per-activity ORIGINAL Q11 Yi/Ji, THEN weigh light/heavy
 * good/bad, ONLY THEN write annotations. A bilingual Q11 TEXT certificate
 * is not proof of that section's predicates on the specific civil day.
 *
 * This reads the already-computed 73-section Q11 source index. No extra
 * factor pass, no second calendar calculator, no ranking or verdict.
 */
export interface MucQ11ChuaKhoaNgayPC01 {
  maMucNguon: string;
  trangThai: Exclude<TrangThaiMenhDeNguonQ11, 'DA_KHOA_MENH_DE_TRONG_NGAY'>;
  soMenhDeChuaKhoa: number;
}
export interface TrangThaiNguonNgayPC01 {
  soMucQ11DaKhoaVanBan: 73;
  soMucQ11DaKhoaDieuKienTrongNgay: number;
  soMucQ11ChuaKhoaDieuKienTrongNgay: number;
  soMenhDeGocChuaKhoaDieuKienTrongNgay: number;
  mucQ11ChuaKhoaDieuKienTrongNgay: readonly MucQ11ChuaKhoaNgayPC01[];
  /** Even a day with all 73 source predicates resolved needs Q10 balance. */
  duDieuKienQ11DeBatDauCanQ10: boolean;
  daKhoaCanCatHungVaNgoaiLeQ10: false;
  duocQuyetDinhChuNenKy: false;
}

/** Compact public progress report. Do not expose unverified clauses as Yi/Ji.
 * This is a 73-section TEXT-vs-DAY coverage report, never a Q10 verdict. */
export type TomTatNguonNgayPC01 = Pick<
  TrangThaiNguonNgayPC01,
  | 'soMucQ11DaKhoaVanBan'
  | 'soMucQ11DaKhoaDieuKienTrongNgay'
  | 'soMucQ11ChuaKhoaDieuKienTrongNgay'
  | 'soMenhDeGocChuaKhoaDieuKienTrongNgay'
  | 'daKhoaCanCatHungVaNgoaiLeQ10'
  | 'duocQuyetDinhChuNenKy'
>;

export function tomTatNguonNgayPC01(
  source: Readonly<TrangThaiNguonNgayPC01>,
): Readonly<TomTatNguonNgayPC01> {
  return {
    soMucQ11DaKhoaVanBan: source.soMucQ11DaKhoaVanBan,
    soMucQ11DaKhoaDieuKienTrongNgay: source.soMucQ11DaKhoaDieuKienTrongNgay,
    soMucQ11ChuaKhoaDieuKienTrongNgay: source.soMucQ11ChuaKhoaDieuKienTrongNgay,
    soMenhDeGocChuaKhoaDieuKienTrongNgay: source.soMenhDeGocChuaKhoaDieuKienTrongNgay,
    daKhoaCanCatHungVaNgoaiLeQ10: false,
    duocQuyetDinhChuNenKy: false,
  };
}

export function kiemTraNguonQ11TheoNgayTruocPC01(
  q11: Readonly<Pick<ChiMucChungCuNguonQ11, 'phamVi' | 'theoMuc'>>,
): Readonly<TrangThaiNguonNgayPC01> {
  if (
    q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    q11.theoMuc.length !== 73
  )
    throw new Error('Q10 PC01: cần đúng 73 mục chứng cứ Q11 gốc, không phải kết luận Q10');

  let soMucQ11DaKhoaDieuKienTrongNgay = 0;
  let soMenhDeGocChuaKhoaDieuKienTrongNgay = 0;
  const mucQ11ChuaKhoaDieuKienTrongNgay: MucQ11ChuaKhoaNgayPC01[] = [];

  for (let i = 0; i < 73; i++) {
    const muc = q11.theoMuc[i];
    const cert = muc?.chungNhanTronMenhDeNguon;
    const id = 'Q11:SECTION_' + String(i + 1).padStart(2, '0');
    if (
      !muc ||
      muc.maMucNguon !== id ||
      muc.daKhoaToanBoMucQ11 !== false ||
      !cert ||
      cert.maMucNguon !== id ||
      cert.tenHan !== muc.tenHan ||
      cert.daKhoaVanBanHaiChungBan !== true ||
      cert.duocKetLuanNgay !== false ||
      cert.soMenhDeKyGoc > cert.cacMenhDeKy.length
    )
      throw new Error('Q10 PC01: mục Q11 thiếu chứng thư văn bản đúng danh tính/nguồn: ' + id);

    const clauses = [...cert.cacMenhDeNen, ...cert.cacMenhDeKy];
    const unknown = clauses.filter((clause) => clause.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU').length;
    const complete = unknown === 0;
    if (
      cert.daKhoaToanBoMucQ11TrongNgay !== complete ||
      (cert.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY') !== complete ||
      ![
        'DA_KHOA_MENH_DE_TRONG_NGAY',
        'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
        'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
      ].includes(cert.trangThai) ||
      clauses.some(
        (clause) =>
          !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
            clause.ketQuaDieuKien,
          ),
      )
    )
      throw new Error('Q10 PC01: trạng thái toàn ngày Q11 mâu thuẫn với mệnh đề nguồn: ' + id);

    if (complete) {
      soMucQ11DaKhoaDieuKienTrongNgay++;
    } else {
      soMenhDeGocChuaKhoaDieuKienTrongNgay += unknown;
      mucQ11ChuaKhoaDieuKienTrongNgay.push({
        maMucNguon: id,
        trangThai: cert.trangThai as MucQ11ChuaKhoaNgayPC01['trangThai'],
        soMenhDeChuaKhoa: unknown,
      });
    }
  }

  const soMucQ11ChuaKhoaDieuKienTrongNgay = mucQ11ChuaKhoaDieuKienTrongNgay.length;
  if (soMucQ11DaKhoaDieuKienTrongNgay + soMucQ11ChuaKhoaDieuKienTrongNgay !== 73) {
    throw new Error('Q10 PC01: mất mục nguồn Q11 trong lượt kiểm đủ ngày');
  }
  return {
    soMucQ11DaKhoaVanBan: 73,
    soMucQ11DaKhoaDieuKienTrongNgay,
    soMucQ11ChuaKhoaDieuKienTrongNgay,
    soMenhDeGocChuaKhoaDieuKienTrongNgay,
    mucQ11ChuaKhoaDieuKienTrongNgay,
    duDieuKienQ11DeBatDauCanQ10: soMucQ11ChuaKhoaDieuKienTrongNgay === 0,
    daKhoaCanCatHungVaNgoaiLeQ10: false,
    duocQuyetDinhChuNenKy: false,
  };
}

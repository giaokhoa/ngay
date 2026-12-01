import type { ChiMucChungCuNguonQ11 } from './q11-native-fact-witness';
import type { ChungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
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
/** Group by EXACT Hán glyphs and original Q11 predicate kind, not by
 * translated names or UI IDs; these are missing source predicates, NOT Ji.
 * The groups are ordered by frequency only for RESEARCH PRIORITIZATION;
 * NEVER sort or recommend dates by this ordering. */
export interface NhomMenhDeQ11ChuaKhoa {
  chuHan: string;
  loai:
    | 'YEU_TO'
    | 'TRUC'
    | 'CAN_NGAY'
    | 'CHI_NGAY'
    | 'NGAY_AM'
    | 'THO_VUONG'
    | 'CHUA_KHOA'
    | 'VA'
    | 'HOAC';
  soLanChuaKhoa: number;
  soMucLienQuan: number;
  mucLienQuan: readonly {
    maMucNguon: string;
    trangHanMoDau: string;
    trangViet: number;
  }[];
}

export interface TrangThaiNguonNgayPC01 {
  soMucQ11DaKhoaVanBan: 73;
  soMucQ11DaKhoaDieuKienTrongNgay: number;
  soMucQ11ChuaKhoaDieuKienTrongNgay: number;
  soMenhDeGocChuaKhoaDieuKienTrongNgay: number;
  /** Exact Hán source blockers, not a score/decision of any day. */
  soNhomMenhDeGocChuaKhoa: number;
  namNhomMenhDeGocChuaKhoaXuatHienNhieu: readonly NhomMenhDeQ11ChuaKhoa[];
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
  | 'soNhomMenhDeGocChuaKhoa'
  | 'namNhomMenhDeGocChuaKhoaXuatHienNhieu'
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
    soNhomMenhDeGocChuaKhoa: source.soNhomMenhDeGocChuaKhoa,
    namNhomMenhDeGocChuaKhoaXuatHienNhieu: source.namNhomMenhDeGocChuaKhoaXuatHienNhieu,
    daKhoaCanCatHungVaNgoaiLeQ10: false,
    duocQuyetDinhChuNenKy: false,
  };
}

/** Q10 PC01 first reads the original Yi/Ji of the SELECTED ACTIVITY,
 * not the 73-section-wide completeness count. Even if source predicates
 * for this activity resolve, Q10 weight/exception balancing is unproved.
 * This function reads one existing Q11 source certificate, no new factor pass.
 */
export interface TrangThaiMucDaChonPC01 {
  maMucNguon: string;
  daKhoaVanBanNguonQ11: true;
  soMenhDeGocChuaDinhNguonTrongNgay: number;
  duDieuKienNguonQ11TheoNgay: boolean;
  daKhoaCanCatHungQ10: false;
  duocKetLuanNgay: false;
}

export function kiemTraMucDaChonTheoPC01(
  cert: Readonly<ChungNhanTronMenhDeNguonQ11> | null | undefined,
  expectedId: string,
): Readonly<TrangThaiMucDaChonPC01> {
  if (
    !/^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/.test(expectedId) ||
    !cert ||
    cert.maMucNguon !== expectedId ||
    cert.daKhoaVanBanHaiChungBan !== true ||
    cert.duocKetLuanNgay !== false ||
    !Number.isInteger(cert.soMenhDeKyGoc) ||
    cert.soMenhDeKyGoc < 0 ||
    cert.soMenhDeKyGoc > cert.cacMenhDeKy.length
  ) {
    throw new Error('Q10 PC01: danh tính/mệnh đề nguồn của việc đang tra chưa đủ chứng cứ');
  }
  const all = [...cert.cacMenhDeNen, ...cert.cacMenhDeKy];
  const unknown = all.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU').length;
  if (
    all.some(
      (x) =>
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaDieuKien),
    ) ||
    cert.daKhoaToanBoMucQ11TrongNgay !== (unknown === 0) ||
    (cert.trangThai === 'DA_KHOA_MENH_DE_TRONG_NGAY') !== (unknown === 0) ||
    ![
      'DA_KHOA_MENH_DE_TRONG_NGAY',
      'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO',
    ].includes(cert.trangThai)
  )
    throw new Error('Q10 PC01: toàn ngày/mệnh đề việc đang tra mâu thuẫn nguồn Q11');
  return {
    maMucNguon: expectedId,
    daKhoaVanBanNguonQ11: true,
    soMenhDeGocChuaDinhNguonTrongNgay: unknown,
    duDieuKienNguonQ11TheoNgay: unknown === 0,
    daKhoaCanCatHungQ10: false,
    duocKetLuanNgay: false,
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
  const nhomChuaKhoa = new Map<
    string,
    {
      chuHan: string;
      loai: NhomMenhDeQ11ChuaKhoa['loai'];
      soLanChuaKhoa: number;
      mucLienQuan: Map<string, NhomMenhDeQ11ChuaKhoa['mucLienQuan'][number]>;
    }
  >();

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
      // No new calendar/factor pass: use the SAME unknown original clauses
      // already attached to this Q11 section by the one-day source kernel.
      for (const clause of clauses) {
        if (clause.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU') continue;
        const key = clause.loai + ':' + clause.chuHan;
        let group = nhomChuaKhoa.get(key);
        if (!group) {
          group = {
            chuHan: clause.chuHan,
            loai: clause.loai,
            soLanChuaKhoa: 0,
            mucLienQuan: new Map(),
          };
          nhomChuaKhoa.set(key, group);
        }
        group.soLanChuaKhoa++;
        group.mucLienQuan.set(id, {
          maMucNguon: id,
          trangHanMoDau: cert.trangHanMoDau,
          trangViet: cert.trangViet,
        });
      }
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
  const ordered = [...nhomChuaKhoa.values()]
    .map((group): NhomMenhDeQ11ChuaKhoa => ({
      chuHan: group.chuHan,
      loai: group.loai,
      soLanChuaKhoa: group.soLanChuaKhoa,
      soMucLienQuan: group.mucLienQuan.size,
      mucLienQuan: [...group.mucLienQuan.values()],
    }))
    .sort(
      (a, b) =>
        b.soMucLienQuan - a.soMucLienQuan ||
        b.soLanChuaKhoa - a.soLanChuaKhoa ||
        (a.chuHan < b.chuHan
          ? -1
          : a.chuHan > b.chuHan
            ? 1
            : a.loai < b.loai
              ? -1
              : a.loai > b.loai
                ? 1
                : 0),
    );
  if (
    ordered.reduce((n, group) => n + group.soLanChuaKhoa, 0) !==
    soMenhDeGocChuaKhoaDieuKienTrongNgay
  ) {
    throw new Error('Q10 PC01: nhóm mệnh đề chưa khóa không khớp tổng nguồn Q11');
  }

  return {
    soMucQ11DaKhoaVanBan: 73,
    soMucQ11DaKhoaDieuKienTrongNgay,
    soMucQ11ChuaKhoaDieuKienTrongNgay,
    soMenhDeGocChuaKhoaDieuKienTrongNgay,
    soNhomMenhDeGocChuaKhoa: ordered.length,
    namNhomMenhDeGocChuaKhoaXuatHienNhieu: ordered.slice(0, 5),
    mucQ11ChuaKhoaDieuKienTrongNgay,
    duDieuKienQ11DeBatDauCanQ10: soMucQ11ChuaKhoaDieuKienTrongNgay === 0,
    daKhoaCanCatHungVaNgoaiLeQ10: false,
    duocQuyetDinhChuNenKy: false,
  };
}

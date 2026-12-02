import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { NGUYEN_VAN_HAN_73_MUC_Q11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11 } from './q10-q11-source-link-graph';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { NgayDanSu } from '../calendar/civil-date';

/**
 * One book-order, per-original-proposition audit, reusing the SAME Q10/Q11
 * source-day bundle and the existing 73-section compiler. No second factor
 * pass and no new evaluator. The entire Yi/Ji line is NEVER an annotation.
 */
export interface MenhDeHienTrangA2 {
  maMenhDe: string;
  phia: 'YI' | 'JI';
  chuHan: string;
  loai: MenhDeDaDoiChieuGocQ11['loai'] | 'CHUA_CO_BIEN_DICH';
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** Offset in original verbatim Yi/Ji line, null if source-only fallback. */
  viTriTrongDoan: number | null;
  phamVi: 'MOT_MENH_DE_NGUON_KHONG_PHAI_PHO_CHU_Q10';
  duocKetLuanNgay: false;
}
export interface MucManifestQ11A2 {
  so: number;
  maMucNguon: string;
  tieuDeHan: string;
  trangHanMoDau: string;
  trangViet: number | null;
  maVerticalHienTai: string | null;
  coCrosswalkLegacy: boolean;
  nenHan: string | null;
  kyHan: string;
  khongCoDongNenRieng: boolean;
  khongCoDongKyRieng: boolean;
  cacMenhDe: readonly MenhDeHienTrangA2[];
  soMenhDeCoOracleNgay: number;
  soMenhDeChuaOracleNgay: number;
  cacDauHieuNguPhap: readonly string[];
  maKhoanQ10LienHe: readonly string[];
  daKhoaDichVanBanHaiNguon: boolean;
  ketQuaPhoChuQ10: 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
}
export interface ManifestQ11A2 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  nguonHanQ11: Readonly<{
    revision: '8b5522eb0299afbd575f1cb556e972c71c40c42a';
    sha256: 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';
  }>;
  soLanTinhYeuToNgay: 1;
  theoMuc: readonly MucManifestQ11A2[];
  soMuc: 73;
  soMucCoCrosswalk: 38;
  soMucChuaCrosswalk: 35;
  soMenhDeCoOracleNgay: number;
  soMenhDeChuaOracleNgay: number;
  loai: 'M3_M4_73_MUC_TUNG_MENH_DE_NGUON_KHONG_QUYET_DINH_NGAY';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

/** Exact lexical offsets are unique only after walking original source
 * positions IN ORDER; a stand-alone 月徳 cannot be mined from 月徳合.
 */
function danhSoMenhDe(
  id: string,
  phia: 'YI' | 'JI',
  raw: string,
  clauses: readonly MenhDeDaDoiChieuGocQ11[],
): readonly MenhDeHienTrangA2[] {
  let offset = 1; // 宜 or 忌 prefix is 1 Han character.
  return clauses.map((clause, i) => {
    let position = raw.indexOf(clause.chuHan, offset);
    // Q11 §33 source explicitly says 亥子日 (two branches sharing 日).
    // Compiler exposes 亥子日 and its 子日 sub-span: this is an OR of
    // branch operands, NOT two disjoint sequential lexical tokens.
    if (
      position < 0 &&
      id === 'Q11:SECTION_33' &&
      phia === 'YI' &&
      clause.chuHan === '子日' &&
      raw.includes('亥子日')
    ) {
      position = raw.indexOf('亥子日') + 1;
    }
    if (position < 0) {
      throw new Error('A2 73 mệnh đề: sai thứ tự/lexeme Hán gốc ' + id + '/' + phia);
    }
    offset = Math.max(offset, position + clause.chuHan.length);
    return Object.freeze({
      maMenhDe: id + ':' + phia + ':' + String(i + 1).padStart(2, '0'),
      phia,
      chuHan: clause.chuHan,
      loai: clause.loai,
      ketQuaDieuKien: clause.ketQuaDieuKien,
      viTriTrongDoan: position,
      phamVi: 'MOT_MENH_DE_NGUON_KHONG_PHAI_PHO_CHU_Q10' as const,
      duocKetLuanNgay: false as const,
    });
  });
}

/** A sealed day bundle is the sole runtime input; no internal calendar call.
 * Non-certified sections remain one opaque raw Yi/Ji span UNKNOWN, never
 * silently counted as "no rule". For 73 certified contracts each original
 * lexeme is tracked separately with day-specific TRUE/FALSE/UNKNOWN.
 */
export function lapManifest73MenhDeNguonA2(
  bundle: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay'>>,
): Readonly<ManifestQ11A2> {
  const ngayDanSu = bundle.q10.ngay.ngayDanSu;
  const muiGio = bundle.q10.ngay.muiGio;
  const sourcePin = HAN_CORPUS_MANIFEST.find((r) => r.quyen === 11);
  if (
    sourcePin?.tep !== 'KR3g0051_011.txt' ||
    sourcePin.revision !== '8b5522eb0299afbd575f1cb556e972c71c40c42a' ||
    sourcePin.sha256 !== 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'
  ) {
    throw new Error('A2 73 Q11: đã đổi revision/sha của Hán nguồn chưa được kiểm lại');
  }
  if (
    bundle.soLanTinhYeuToNgay !== 1 ||
    !muiGio.trim() ||
    bundle.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bundle.q11.theoMuc.length !== 73 ||
    DANH_MUC_73_DUNG_SU_Q11.length !== 73 ||
    NGUYEN_VAN_HAN_73_MUC_Q11.length !== 73
  ) {
    throw new Error('A2 manifest: cần một bản chứng nguồn Q10/Q11 73 mục duy nhất');
  }
  const theoMuc: MucManifestQ11A2[] = DANH_MUC_73_DUNG_SU_Q11.map((index, i) => {
    const source = NGUYEN_VAN_HAN_73_MUC_Q11[i];
    const day = bundle.q11.theoMuc[i];
    const certificate = day?.chungNhanTronMenhDeNguon ?? null;
    const grammar = layDauHieuNguPhapHanMucQ11(index.maMucNguon);
    if (
      !source ||
      !day ||
      !grammar ||
      index.so !== i + 1 ||
      source.so !== i + 1 ||
      source.maMucNguon !== index.maMucNguon ||
      day.maMucNguon !== index.maMucNguon ||
      day.tenHan !== index.tenHan ||
      source.tieuDeHan !== index.tieuDeHan ||
      source.trangHanMoDau !== index.trangHanMoDau ||
      (certificate !== null &&
        (certificate.maMucNguon !== index.maMucNguon ||
          certificate.chuHanNen !== source.nenHan ||
          certificate.chuHanKy !== source.kyHan ||
          certificate.trangHanMoDau !== source.trangHanMoDau ||
          certificate.duocKetLuanNgay !== false ||
          certificate.daKhoaVanBanHaiChungBan !== true))
    ) {
      throw new Error('A2 manifest: một section/paragraph Q11 bị đổi nguồn: ' + index.maMucNguon);
    }
    const append = (phia: 'YI' | 'JI', text: string) =>
      Object.freeze({
        maMenhDe: index.maMucNguon + ':' + phia + ':RAW',
        phia,
        chuHan: text,
        loai: 'CHUA_CO_BIEN_DICH' as const,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' as const,
        viTriTrongDoan: null,
        phamVi: 'MOT_MENH_DE_NGUON_KHONG_PHAI_PHO_CHU_Q10' as const,
        duocKetLuanNgay: false as const,
      });
    const nen = certificate
      ? danhSoMenhDe(index.maMucNguon, 'YI', source.nenHan ?? '', certificate.cacMenhDeNen)
      : source.nenHan === null
        ? []
        : [append('YI', source.nenHan)];
    const ky = certificate
      ? danhSoMenhDe(index.maMucNguon, 'JI', source.kyHan, certificate.cacMenhDeKy)
      : source.kyHan === '忌無'
        ? []
        : [append('JI', source.kyHan)];
    const clauses = Object.freeze([...nen, ...ky]);
    const links = LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.filter(
      (x) => x.maDungSuNguon === index.maMucNguon || x.maDungSuDich === index.maMucNguon,
    ).map((x) => x.maKhoanQ10);
    return Object.freeze({
      so: index.so,
      maMucNguon: index.maMucNguon,
      tieuDeHan: source.tieuDeHan,
      trangHanMoDau: source.trangHanMoDau,
      trangViet: certificate?.trangViet ?? null,
      maVerticalHienTai: index.maVerticalHienTai ?? null,
      coCrosswalkLegacy: index.maVerticalHienTai !== undefined,
      nenHan: source.nenHan,
      kyHan: source.kyHan,
      khongCoDongNenRieng: grammar.khongCoDongNenRieng,
      khongCoDongKyRieng: grammar.khongCoDongKiRieng,
      cacMenhDe: clauses,
      soMenhDeCoOracleNgay: clauses.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      soMenhDeChuaOracleNgay: clauses.filter((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU').length,
      cacDauHieuNguPhap: Object.freeze(grammar.dauHieu.map((x) => x.loai)),
      maKhoanQ10LienHe: Object.freeze([...new Set(links)]),
      daKhoaDichVanBanHaiNguon: certificate !== null,
      ketQuaPhoChuQ10: 'CHUA_DU_CHUNG_CU' as const,
      duocKetLuanNgay: false as const,
    });
  });
  if (
    theoMuc.filter((x) => x.coCrosswalkLegacy).length !== 38 ||
    theoMuc.filter((x) => !x.coCrosswalkLegacy).length !== 35 ||
    new Set(theoMuc.map((x) => x.maVerticalHienTai).filter(Boolean)).size !== 38
  ) {
    throw new Error('A2 manifest: 38 legacy / 35 nguồn Q11 không còn song ánh');
  }
  return Object.freeze({
    ngayDanSu,
    muiGio,
    nguonHanQ11: Object.freeze({
      revision: '8b5522eb0299afbd575f1cb556e972c71c40c42a' as const,
      sha256: 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be' as const,
    }),
    soLanTinhYeuToNgay: 1 as const,
    theoMuc: Object.freeze(theoMuc),
    soMuc: 73 as const,
    soMucCoCrosswalk: 38 as const,
    soMucChuaCrosswalk: 35 as const,
    soMenhDeCoOracleNgay: theoMuc.reduce((n, x) => n + x.soMenhDeCoOracleNgay, 0),
    soMenhDeChuaOracleNgay: theoMuc.reduce((n, x) => n + x.soMenhDeChuaOracleNgay, 0),
    loai: 'M3_M4_73_MUC_TUNG_MENH_DE_NGUON_KHONG_QUYET_DINH_NGAY' as const,
    duocPhepPhoChu: false as const,
    duocKetLuanNgay: false as const,
  });
}

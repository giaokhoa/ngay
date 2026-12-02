import { PHIEN_BAN_NGUON_Q10_Q11 } from './pinned-source-revision';

/**
 * D1/D4 public-web contract for the book's three independent outcome axes.
 *
 * This is NOT a new date engine. The current Q10 (31/31 source paragraphs)
 * has zero full-day adjudication oracles; no Yi/Ji or recommendation may be
 * derived from any Q11 source witness or API response.
 */
export interface KetQuaLuanSachTheoMucApi {
  maDungSu: string;
  ngayIso: string;
  ruleRevision: string;
  trangThaiChungMinh: 'CHUA_KHOA_NGUON';
  phoChu: { loai: 'CHUA_KET_LUAN' };
  khaNangTuyenChon: 'CHUA_THE_KET_LUAN';
  bangChung: {
    nguon: readonly [];
    yeuTo: readonly [];
    quyTacQ11: readonly [];
    quyTacQ10: readonly [];
    quyTacBiBoQua: readonly [];
    thieuDauVao: readonly [];
    gioiHanPhamVi: string;
  };
}

/**
 * Fail closed on any outcome offered as final for Q11 until a separately
 * source-locked, independently tested Q10 decision kernel exists. Match the
 * exact current API adapter shape, without duplicating the server's oracle.
 */
export function kiemTraOutcomeNguonQ11ChuaDuKetLuan(
  value: unknown,
  maMucNguon: string,
  ngayIso: string,
  gateReasons: readonly string[],
): value is KetQuaLuanSachTheoMucApi {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const x = value as Record<string, unknown>;
  if (
    x.maDungSu !== maMucNguon ||
    x.ngayIso !== ngayIso ||
    x.trangThaiChungMinh !== 'CHUA_KHOA_NGUON' ||
    x.khaNangTuyenChon !== 'CHUA_THE_KET_LUAN' ||
    x.ruleRevision !== PHIEN_BAN_NGUON_Q10_Q11
  )
    return false;

  const note = x.phoChu;
  if (!note || typeof note !== 'object' || Array.isArray(note)) return false;
  if ((note as Record<string, unknown>).loai !== 'CHUA_KET_LUAN') return false;

  const proof = x.bangChung;
  if (!proof || typeof proof !== 'object' || Array.isArray(proof)) return false;
  const p = proof as Record<string, unknown>;
  const emptyKeys = ['nguon', 'yeuTo', 'quyTacQ11', 'quyTacQ10', 'quyTacBiBoQua', 'thieuDauVao'];
  if (!emptyKeys.every((key) => Array.isArray(p[key]) && p[key].length === 0)) return false;
  const expected = 'SOURCE_ONLY_Q11_NOT_Q10_VERDICT: ' + gateReasons.join('; ');
  return (
    gateReasons.length > 0 &&
    gateReasons.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE') &&
    p.gioiHanPhamVi === expected
  );
}

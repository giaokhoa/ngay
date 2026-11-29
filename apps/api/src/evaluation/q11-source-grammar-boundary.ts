import { QuyTacDungSu, TacDongDungSu } from '../activities/activity-rule';
import { DoanChungCuVanBanHanQ11 } from './q11-original-lexical-proof';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';

/**
 * A WORD MATCH is not yet an atomic original-book Yi/Ji statement.
 *
 * This source-only guard holds witnesses whose grammar is unresolved.
 * All reasons are book-pattern types, never inferred "bad" dates.
 * Keep factor/oracle validation separate from this source boundary.
 */
export type LyDoChuaDuNguPhapNguonQ11 =
  | 'AND_CONJUNCTION_NEEDS_COMPOSITION'
  | 'SUBACTIVITY_SCOPE_NOT_SELECTED'
  | 'AFTER_EARTH_REIGN_NOT_DURING_18_DAYS'
  | 'SOLAR_TERM_INTERVAL_NOT_PROVEN'
  | 'Q10_EXCEPTION_REFERENCE_UNRESOLVED';

export function timLyDoChuaDuNguPhapChoRuleNguonQ11(
  maMucNguon: string,
  rule: Pick<QuyTacDungSu, 'tacDong' | 'dieuKien'>,
  lexical: DoanChungCuVanBanHanQ11,
): LyDoChuaDuNguPhapNguonQ11 | null {
  return timLyDoChuaDuNguPhapNguonQ11(maMucNguon, rule.tacDong, rule.dieuKien.loai, lexical);
}

/** The same strict source rule, reusable by the Q10/Q11 integrity guard. */
export function timLyDoChuaDuNguPhapNguonQ11(
  maMucNguon: string,
  tacDong: TacDongDungSu,
  loaiDieuKien: string,
  lexical: DoanChungCuVanBanHanQ11,
): LyDoChuaDuNguPhapNguonQ11 | null {
  if (lexical.maMucNguon !== maMucNguon || lexical.tacDong !== tacDong) {
    throw new Error('Sai danh tính nguồn Q11 trong kiểm ngữ pháp');
  }
  const section = layDauHieuNguPhapHanMucQ11(maMucNguon);
  if (!section) throw new Error('Thiếu nguồn Hán 73 mục Q11');

  const markers = section.dauHieu.filter(
    (marker) => marker.phia === (tacDong === TacDongDungSu.NEN ? 'YI' : 'JI'),
  );
  const matchInSpan = (marker: (typeof markers)[number]) =>
    lexical.viTriTrongDoan >= marker.viTri &&
    lexical.viTriTrongDoan + lexical.chuNguonHan.length <= marker.viTri + marker.chuHanNguon.length;

  if (
    loaiDieuKien === 'THO_VUONG' &&
    markers.some((m) => m.loai === 'SAU_THO_VUONG' && matchInSpan(m))
  ) {
    // 土王用事後 is NOT the 18 days *during* 土王用事.
    // Never convert a Q1 correct calendar interval to an unrelated Q11 Ji.
    return 'AFTER_EARTH_REIGN_NOT_DURING_18_DAYS';
  }

  if (markers.some((m) => m.loai === 'GIOI_HAN_CHI_RIENG_VIEC')) {
    // §8 (止宜襲爵受封), §56 (止忌開渠/穿井), §58 (止忌補垣)
    // need sub-activity identity before emitting an overall Yi or Ji.
    return 'SUBACTIVITY_SCOPE_NOT_SELECTED';
  }

  if (tacDong === TacDongDungSu.NEN && markers.some((m) => m.loai === 'KHOANG_TIET_KHI')) {
    // §63/65/66 include seasonal bounds before the entire Yi list.
    // A matching 危日/收日 is not a proof of the interval.
    return 'SOLAR_TERM_INTERVAL_NOT_PROVEN';
  }

  if (markers.some((m) => m.loai === 'TO_HOP_DIEU_KIEN_VOI_NHAU' && matchInSpan(m))) {
    // The conjunction needs a separate composition proof:
    //  天恩與驛馬天馬建日併者, for example.
    return 'AND_CONJUNCTION_NEEDS_COMPOSITION';
  }

  if (markers.some((m) => m.loai === 'GHI_CHU_CHIEU_Q10' && matchInSpan(m))) {
    // A Q11 marginal note cannot be interpreted without the Q10 decision.
    return 'Q10_EXCEPTION_REFERENCE_UNRESOLVED';
  }
  return null;
}

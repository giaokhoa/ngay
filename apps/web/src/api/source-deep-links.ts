import { DUONG_DAN } from '../routes';

const MA_MUC_GOC_Q11 = /^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/;

/** Only a pinned original Q11 identity, never a date verdict or personal context. */
export function taoDuongDanNguyenVanQ11(maMucNguon: string): string {
  if (!MA_MUC_GOC_Q11.test(maMucNguon)) {
    throw new Error('Cần mã mục nguyên thư Quyển 11 từ 01 đến 73');
  }
  return DUONG_DAN.TRA_CUU + '?' + new URLSearchParams({ maMucNguon }).toString();
}

/** A source reader must only prefill a heading present in the canonical book index. */
export function xacNhanMucNguonTuDuongDan(
  maMucNguon: string,
  muc: readonly { maMucNguon: string }[],
): string | null {
  if (!MA_MUC_GOC_Q11.test(maMucNguon)) return null;
  return muc.some((row) => row.maMucNguon === maMucNguon) ? maMucNguon : null;
}

/** A civil date is user intent, NOT a verdict. No invalid URL may prefill
 * the Q11 source-day reader or a J2 source-only search silently.
 */
export function xacNhanNgayNguonTuDuongDan(ngay: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay) || ngay.slice(0, 4) === '0000') return null;
  const instant = new Date(ngay + 'T12:00:00Z');
  return !Number.isNaN(instant.getTime()) && instant.toISOString().slice(0, 10) === ngay
    ? ngay
    : null;
}

/**
 * Only explicit, valid IANA zones may travel through source-day links.
 * Invalid zone intents must not silently fall back to Viet Nam at Jie boundaries.
 */
export function xacNhanMuiGioTuDuongDan(muiGio: string): string | null {
  if (
    !muiGio ||
    muiGio.length > 64 ||
    muiGio.split('/').some((part) => !/^[A-Za-z0-9_+-]+$/.test(part))
  )
    return null;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: muiGio });
    return muiGio;
  } catch {
    return null;
  }
}

/** J1 day → J8 original Q11 day-source reader, with optional exact book item. */
export function taoDuongDanTraNguonTheoNgay(
  ngay: string,
  maMucNguon?: string,
  muiGio?: string,
): string {
  if (!xacNhanNgayNguonTuDuongDan(ngay)) throw new Error('Ngày dân sự nguồn không hợp lệ');
  const params = new URLSearchParams({ ngayDanSu: ngay });
  if (maMucNguon !== undefined) {
    if (!MA_MUC_GOC_Q11.test(maMucNguon)) throw new Error('Mục nguồn phải thuộc 73 mục gốc Q11');
    params.set('maMucNguon', maMucNguon);
  }
  if (muiGio !== undefined) {
    if (!xacNhanMuiGioTuDuongDan(muiGio)) throw new Error('Múi giờ nguồn IANA không hợp lệ');
    params.set('muiGio', muiGio);
  }
  return DUONG_DAN.TRA_CUU + '?' + params.toString();
}

/** J1 day → J2 same-day *source* search; no DOB or fabricated candidate. */
export function taoDuongDanTraNguonTheoViecTrongNgay(
  ngay: string,
  maMucNguon?: string,
  muiGio?: string,
): string {
  if (!xacNhanNgayNguonTuDuongDan(ngay)) throw new Error('Ngày dân sự nguồn không hợp lệ');
  const params = new URLSearchParams({ tuNgay: ngay, denNgay: ngay });
  if (maMucNguon !== undefined) {
    if (!MA_MUC_GOC_Q11.test(maMucNguon)) {
      throw new Error('Mục nguồn phải thuộc 73 mục gốc Q11');
    }
    params.set('maMucNguon', maMucNguon);
  }
  if (muiGio !== undefined) {
    if (!xacNhanMuiGioTuDuongDan(muiGio)) throw new Error('Múi giờ nguồn IANA không hợp lệ');
    params.set('muiGio', muiGio);
  }
  return DUONG_DAN.CHON_NGAY + '?' + params.toString();
}

/** A source-only result returns to the calendar in the SAME IANA context. */
export function taoDuongDanLichTheoNgay(ngay: string, muiGio?: string): string {
  if (!xacNhanNgayNguonTuDuongDan(ngay)) throw new Error('Ngày dân sự nguồn không hợp lệ');
  if (muiGio === undefined) return DUONG_DAN.LICH + '/' + ngay;
  if (!xacNhanMuiGioTuDuongDan(muiGio)) throw new Error('Múi giờ nguồn IANA không hợp lệ');
  return DUONG_DAN.LICH + '/' + ngay + '?' + new URLSearchParams({ muiGio }).toString();
}

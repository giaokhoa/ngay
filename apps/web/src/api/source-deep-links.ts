import { DUONG_DAN } from '../routes';

/** Only a pinned original Q11 identity, never a date verdict or personal context. */
export function taoDuongDanNguyenVanQ11(maMucNguon: string): string {
  if (!/^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/.test(maMucNguon)) {
    throw new Error('Cần mã mục nguyên thư Quyển 11 từ 01 đến 73');
  }
  return DUONG_DAN.TRA_CUU + '?' + new URLSearchParams({ maMucNguon }).toString();
}

/** A source reader must only prefill a heading present in the canonical book index. */
export function xacNhanMucNguonTuDuongDan(
  maMucNguon: string,
  muc: readonly { maMucNguon: string }[],
): string | null {
  if (!/^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/.test(maMucNguon)) return null;
  return muc.some((row) => row.maMucNguon === maMucNguon) ? maMucNguon : null;
}

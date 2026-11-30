import type { DanhMucDungSuQ11Api } from './book';
import { DUONG_DAN } from '../routes';

const ROUTES_NGUON = new Set(['TRANG_CHU', 'LICH', 'LICH_NGAY', 'CHON_NGAY', 'TRA_CUU']);
/**
 * The pinned 73-heading Q11 book registry already provides the mapping
 * for 38 legacy verticals. Do not copy 38 names into another registry
 * or invent a date-selection verdict for a legacy route.
 */
/**
 * Runtime API boundary: every public 73-section payload is validated before
 * either UI rendering or legacy deep-link mapping. This verifies IDs, shapes,
 * and 38 registered route identities; it does NOT certify original Q11 rules.
 */
export function xacNhanDanhMucQ11TuApi(danhMuc: Readonly<DanhMucDungSuQ11Api>): void {
  if (
    danhMuc.quyen !== 11 ||
    danhMuc.loai !== 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY' ||
    danhMuc.soMuc !== 73 ||
    !Array.isArray(danhMuc.muc) ||
    danhMuc.muc.length !== 73 ||
    danhMuc.soMucCoVertical !== 38 ||
    danhMuc.soMucChuaCoVertical !== 35
  )
    throw new Error('Mục lục Q11 không đủ 73 mục/38 liên kết legacy');
  const codes = new Set<string>();
  const ids = new Set<string>();
  for (const [index, muc] of danhMuc.muc.entries()) {
    if (
      muc.so !== index + 1 ||
      muc.maMucNguon !== 'Q11:SECTION_' + String(index + 1).padStart(2, '0') ||
      ids.has(muc.maMucNguon) ||
      typeof muc.tenHan !== 'string' ||
      !muc.tenHan.trim() ||
      typeof muc.tieuDeHan !== 'string' ||
      !muc.tieuDeHan.trim() ||
      typeof muc.trangHanMoDau !== 'string' ||
      !/^\d+[ab]$/.test(muc.trangHanMoDau) ||
      typeof muc.coVerticalHienTai !== 'boolean' ||
      muc.coVerticalHienTai !== Boolean(muc.maVerticalHienTai)
    ) {
      throw new Error('Mục lục Q11 giả định danh/ordinal, chứng cứ nguồn hoặc cờ vertical');
    }
    ids.add(muc.maMucNguon);
    if (muc.maVerticalHienTai) {
      if (
        codes.has(muc.maVerticalHienTai) ||
        ROUTES_NGUON.has(muc.maVerticalHienTai) ||
        !(muc.maVerticalHienTai in DUONG_DAN)
      ) {
        throw new Error('Một việc legacy bị gán hai mục nguồn hoặc route không tồn tại');
      }
      codes.add(muc.maVerticalHienTai);
    }
  }
  if (codes.size !== 38) throw new Error('Không đủ 38 đường dẫn legacy đã đối chiếu Q11');
}

export function timMucNguonQ11TheoVertical(
  danhMuc: Readonly<DanhMucDungSuQ11Api>,
  maVertical: string,
): string | null {
  xacNhanDanhMucQ11TuApi(danhMuc);
  return danhMuc.muc.find((row) => row.maVerticalHienTai === maVertical)?.maMucNguon ?? null;
}

export function taoLinkNguonTheoVertical(
  danhMuc: Readonly<DanhMucDungSuQ11Api>,
  maVertical: string,
  thang: string,
): string | null {
  const muc = timMucNguonQ11TheoVertical(danhMuc, maVertical);
  if (!muc) return null;
  const query = new URLSearchParams({ maMucNguon: muc });
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(thang);
  if (match && Number(match[1]) >= 1) {
    const nam = Number(match[1]);
    const month = Number(match[2]);
    const last = new Date(0);
    last.setUTCFullYear(nam, month, 0);
    query.set('tuNgay', thang + '-01');
    query.set('denNgay', thang + '-' + String(last.getUTCDate()).padStart(2, '0'));
  }
  return DUONG_DAN.CHON_NGAY + '?' + query.toString();
}

import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';

/**
 * Shared Q5 seasonal source-predicate algorithm. The original Hán/Vietnamese
 * tables are owned, separately source-locked, by the four caller ledgers.
 * It is NOT a source of new factor identities, a lucky-day calculator,
 * an activity score, or a final Q10 annotation/balancing algorithm.
 *
 * This function consumes the ONE civil-day Q10/Q11 context. A month-changing
 * Jie means the month at noon cannot assert a whole-day source predicate.
 * UNKNOWN must never be interpreted as FALSE.
 */
export interface BangViTriNguonQ5 {
  readonly [Mua.XUAN]: DiaChi;
  readonly [Mua.HA]: DiaChi;
  readonly [Mua.THU]: DiaChi;
  readonly [Mua.DONG]: DiaChi;
}

export interface ThamSoDoiChieuViTriNguonQ5 {
  /** For audit errors, NOT a second calculator or namespace-merged alias. */
  maNguon: string;
  chiThangTheoTiet: DiaChi | undefined;
  chiNgay: DiaChi | undefined;
  /** True ONLY when stable across the entire local civil day. */
  daKhoaKhongGiaoTietDoiThang: boolean | undefined;
  bangGoc: Readonly<BangViTriNguonQ5>;
  /** An original-book semantic rival: 王日 != 官日, 民日 != 相日. */
  bangKhongDuocDongNhat?: Readonly<BangViTriNguonQ5>;
}

export interface KetQuaViTriNguonQ5 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiKhopMua: DiaChi | null;
  duocKetLuanNgay: false;
}

export function doiChieuViTriChiNgayTheoMuaQ5(
  src: Readonly<ThamSoDoiChieuViTriNguonQ5>,
): Readonly<KetQuaViTriNguonQ5> {
  if (!/^Q5:[A-Z_]+$/.test(src.maNguon)) throw new Error('Nguồn Q5: thiếu mã chứng thư nguyên bản');

  // Validate the source TABLE before any query, even when the date has no
  // context: otherwise forged definitions could hide behind UNKNOWN.
  for (const mua of [Mua.XUAN, Mua.HA, Mua.THU, Mua.DONG]) {
    const target = src.bangGoc?.[mua];
    const other = src.bangKhongDuocDongNhat?.[mua];
    if (
      !DIA_CHI_THEO_THU_TU.includes(target) ||
      (src.bangKhongDuocDongNhat && (!DIA_CHI_THEO_THU_TU.includes(other!) || target === other))
    )
      throw new Error('Nguồn Q5 ' + src.maNguon + ': bảng bốn mùa mâu thuẫn hoặc nhập sai alias');
  }

  if (
    src.daKhoaKhongGiaoTietDoiThang !== true ||
    src.chiThangTheoTiet === undefined ||
    src.chiNgay === undefined
  )
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      chiKhopMua: null,
      duocKetLuanNgay: false,
    };

  if (
    !DIA_CHI_THEO_THU_TU.includes(src.chiThangTheoTiet) ||
    !DIA_CHI_THEO_THU_TU.includes(src.chiNgay)
  )
    throw new Error('Nguồn Q5 ' + src.maNguon + ': Chi tháng/ngày không thuộc Địa Chi nguyên thư');

  const chiKhopMua = src.bangGoc[tinhMuaTheoChiThang(src.chiThangTheoTiet)];
  return {
    ketQuaDieuKien: src.chiNgay === chiKhopMua ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiKhopMua,
    duocKetLuanNgay: false,
  };
}

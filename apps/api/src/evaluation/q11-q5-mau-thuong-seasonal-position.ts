import { tinhMuaTheoChiThang } from '../calendar/season';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { DINH_NGHIA_MAU_THUONG } from '../factors/maternal-storehouse-definition';
import {
  NGUON_MAU_THUONG_Q5,
  kiemTraNguonMauThuongQ5,
} from '../factors/q5-mau-thuong-after-earth-source';
import type { KetQuaDieuKienNguon } from './source-condition';

/**
 * A narrow original Q5 seasonal lookup from Vietnamese T1 pp415–416 / PDF422–423
 * and pinned Hán WYG_005-26b..27a. The alternative 土王後 巳午 branch is
 * SOURCE-ATTESTED but its civil-day "after" onset is NOT proved here.
 * This is a SOURCE OPERAND only; NEVER Q11 宜/日宜 or a selected day.
 */
export interface ChiTheoMuaMauThuongQ5 {
  maNguon: 'Q5:MAU_THUONG';
  tenHan: '母倉';
  tapViet: 1;
  trangInViet: readonly [415, 416];
  folioHan: 'WYG_005-26b..27a';
  mua: Mua | null;
  chiTheoMuaNguonQ5: readonly DiaChi[];
  chiRiengSauThoVuongNguonQ5: readonly [DiaChi.TI, DiaChi.NGO];
  /** This *seasonal-table* branch position can be proven, not Q5 whole predicate. */
  ketQuaViTriChiTheoMua: KetQuaDieuKienNguon;
  /** Civil-day branch for independently checking the union exclusion, NOT a Q5 AFTER date. */
  chiNgayXetNguonQ5: DiaChi | null;
  ketQuaRanhSauThoVuong: 'CHUA_DU_CHUNG_CU';
  /** FALSE only if the day branch is outside BOTH the seasonal AND after-earth sets. */
  ketQuaMenhDeNenQ11: 'CHUA_DU_CHUNG_CU' | 'KHONG_KHOP_DIEU_KIEN';
  duocKetLuanNgay: false;
}

export function doiChieuChiMuaMauThuongQ5(
  context?: Readonly<{
    chiThangTheoTiet: DiaChi;
    canChiNgay: Readonly<{ chi: DiaChi }>;
    tietKhiDoiChiThangTrongNgay: readonly unknown[];
  }>,
): Readonly<ChiTheoMuaMauThuongQ5> {
  if (kiemTraNguonMauThuongQ5().length) {
    throw new Error('Q5 母倉: bảng mùa/nguồn Việt–Hán đã pin bị sửa hoặc thiếu chứng cứ');
  }
  const mua = context ? tinhMuaTheoChiThang(context.chiThangTheoTiet) : null;
  const chiTheoMuaNguonQ5: readonly DiaChi[] =
    mua === null ? [] : NGUON_MAU_THUONG_Q5.chiTheoMua[mua];
  if (
    mua !== null &&
    JSON.stringify(chiTheoMuaNguonQ5) !== JSON.stringify(DINH_NGHIA_MAU_THUONG.chiNgayTheoMua[mua])
  ) {
    throw new Error('Q5 母倉: vị trí mùa source Q5 khác bảng được phép dùng');
  }
  const ketQuaViTriChiTheoMua: KetQuaDieuKienNguon =
    !context || context.tietKhiDoiChiThangTrongNgay.length !== 0
      ? 'CHUA_DU_CHUNG_CU'
      : chiTheoMuaNguonQ5.includes(context.canChiNgay.chi)
        ? 'KHOP_DIEU_KIEN'
        : 'KHONG_KHOP_DIEU_KIEN';
  // Even without the unproved date boundary of '土王後', the original
  // source exhaustively gives the FOUR seasonal sets and a separate
  // 巳午 alternative. A day branch absent from BOTH can never be 母倉.
  // This is a source-necessary FALSE, NOT a positive original Yi.
  const ketQuaMenhDeNenQ11 =
    context &&
    context.tietKhiDoiChiThangTrongNgay.length === 0 &&
    !chiTheoMuaNguonQ5.includes(context.canChiNgay.chi) &&
    !NGUON_MAU_THUONG_Q5.chiSauThoVuong.includes(context.canChiNgay.chi as DiaChi.TI | DiaChi.NGO)
      ? ('KHONG_KHOP_DIEU_KIEN' as const)
      : ('CHUA_DU_CHUNG_CU' as const);
  return {
    maNguon: 'Q5:MAU_THUONG',
    tenHan: '母倉',
    tapViet: 1,
    trangInViet: [415, 416],
    folioHan: 'WYG_005-26b..27a',
    mua,
    chiTheoMuaNguonQ5,
    chiRiengSauThoVuongNguonQ5: [DiaChi.TI, DiaChi.NGO],
    ketQuaViTriChiTheoMua,
    chiNgayXetNguonQ5: context?.canChiNgay.chi ?? null,
    ketQuaRanhSauThoVuong: 'CHUA_DU_CHUNG_CU',
    ketQuaMenhDeNenQ11,
    duocKetLuanNgay: false,
  };
}

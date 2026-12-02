import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import type { ChungCuRanhSauThoVuongQ5 } from '../factors/q5-mau-thuong-after-earth-source';

/**
 * Q10 WYG_010-10b..11a, original printed Vietnamese Tập I pp771–772
 * / PDF pp778–779, gives three RELATIVE grades of 母倉 day branches:
 * 春月亥日吉子日次之 夏月寅日吉卯日次之 冬月申日吉酉日次之.
 *
 * Crucial: Q5 WYG_005-26b says 土王後巳午 while Q10 WYG_010-11a
 * literally has 土王後之己午日. Vietnamese Q10 p772 reads Tị Ngọ.
 * The different source glyphs are NOT silently normalized and neither
 * reading can supply the exact Q5 AFTER-earth civil-day boundary.
 *
 * This is ONLY A TEXTUAL SOURCE COORDINATE of two ranked branches in a
 * season; it is NOT a Q5 母倉 factor positive, Q11 original Yi or Q10
 * post-balancing action verdict. In particular 吉 here is not a whole-day
 * auspiciousness label, and no numeric good/bad score can be inferred.
 */
const BA_CAP_XEP_THU_TU_Q10: Readonly<
  Record<Mua, Readonly<{ chiUuTien: DiaChi; chiThu: DiaChi; chuHan: string }> | null>
> = Object.freeze({
  [Mua.XUAN]: { chiUuTien: DiaChi.HOI, chiThu: DiaChi.TY, chuHan: '春月亥日吉子日次之' },
  [Mua.HA]: { chiUuTien: DiaChi.DAN, chiThu: DiaChi.MAO, chuHan: '夏月寅日吉卯日次之' },
  [Mua.THU]: null,
  [Mua.DONG]: { chiUuTien: DiaChi.THAN, chiThu: DiaChi.DAU, chuHan: '冬月申日吉酉日次之' },
});

export interface ChungCuUuTienMauThuongQ10 {
  ngayDanSu: NgayDanSu;
  chiThangTheoTietTaiGiuaNgay: DiaChi;
  chiNgay: DiaChi;
  muaTaiGiuaNgay: Mua;
  maNguon: 'Q10:MAU_THUONG_THU_TU_NGUON';
  banHanQ10: 'Q10:WYG_010-10b..11a';
  banVietQ10: 'T1_Q10_IN771_772_PDF778_779';
  banHanQ5: 'Q5:WYG_005-26b';
  /** One whole original Hán source string for the selected season, or no order for Autumn. */
  capChuHanTheoMua: string | null;
  haiChiTheoThuTu: readonly [DiaChi, DiaChi] | null;
  /** A midday TEXT POSITION only, never a day-level favorable Yi. */
  chuHangTaiGiuaNgay: '吉' | '次之' | null;
  ketQuaToaDoNguonCaNgay:
    | 'CHUA_DU_CHUNG_CU'
    | 'CHI_GIAI_TRUOC_TRONG_CAP_NGUON'
    | 'CHI_GIAI_SAU_TRONG_CAP_NGUON'
    | 'NGOAI_CAP_CHI_NGUON';
  /** Hán Q10 says differences of relative flourishing/decline, NOT an ordinal autumn ranking. */
  nguonHanThuVaSauThoVuong: '至秋月之辰戌丑未日土王後之己午日則衰旺各有不同是又不可以不辨';
  kyHanQ10: '己午';
  kyHanQ5: '巳午';
  chuVietQ10: 'Tị Ngọ';
  tinhTrangSaiKhacChu: 'CHUA_PHAN_XU_KHAC_CHU_KY_HAN_Q10_VA_SI_HAN_Q5_VIET';
  tinhTrangMauThuong: 'Q5_SAU_THO_VUONG_CHUA_KHOA_TOAN_NGAY';
  phamVi: 'TOA_DO_THU_TU_CHI_NGUON_KHONG_PHAI_MAU_THUONG_YI_HAY_PHAN_NGAY';
  duocPhepGhiNhanMauThuongQ11: false;
  duocPhepCanCatHungQ10: false;
  duocKetLuanNgay: false;
}

/**
 * Replay existing Q10 source calendar, existing Q5 AFTER-earth guard,
 * existing day branch, no fresh factor pass and no alternate calendar.
 * Jie-changing days retain UNKNOWN for the whole local civil date.
 */
export function doiChieuThuTuMauThuongQ10TheoNgay(
  ngayDanSu: NgayDanSu,
  chiThangTheoTietTaiGiuaNgay: DiaChi,
  chiNgay: DiaChi,
  coJieDoiChiThang: boolean,
  ranhMauThuongQ5: Readonly<ChungCuRanhSauThoVuongQ5>,
): Readonly<ChungCuUuTienMauThuongQ10> {
  phanTichNgayDanSu(ngayDanSu);
  if (
    tinhCanChiNgay(ngayDanSu).chi !== chiNgay ||
    ranhMauThuongQ5.ngay !== ngayDanSu ||
    ranhMauThuongQ5.ketQuaMenhDeMauThuong !== 'CHUA_DU_CHUNG_CU' ||
    ranhMauThuongQ5.duocPhepGhiNhanNhanToQ11 !== false ||
    ranhMauThuongQ5.duocPhepKetLuanNgay !== false
  ) {
    throw new Error('Q10/Q5 母倉: dữ kiện Chi ngày hoặc chặn sau Thổ Vượng bị giả');
  }
  const muaTaiGiuaNgay = tinhMuaTheoChiThang(chiThangTheoTietTaiGiuaNgay);
  const cap = BA_CAP_XEP_THU_TU_Q10[muaTaiGiuaNgay];
  const chuHangTaiGiuaNgay =
    cap === null
      ? null
      : chiNgay === cap.chiUuTien
        ? ('吉' as const)
        : chiNgay === cap.chiThu
          ? ('次之' as const)
          : null;
  // Neither autumn nor an in-day Jie can be promoted to a source-certified
  // whole-day order. Stable-day coordinate truth still is NOT an actual Yi.
  const ketQuaToaDoNguonCaNgay =
    coJieDoiChiThang || cap === null
      ? ('CHUA_DU_CHUNG_CU' as const)
      : chuHangTaiGiuaNgay === '吉'
        ? ('CHI_GIAI_TRUOC_TRONG_CAP_NGUON' as const)
        : chuHangTaiGiuaNgay === '次之'
          ? ('CHI_GIAI_SAU_TRONG_CAP_NGUON' as const)
          : ('NGOAI_CAP_CHI_NGUON' as const);
  return {
    ngayDanSu,
    chiThangTheoTietTaiGiuaNgay,
    chiNgay,
    muaTaiGiuaNgay,
    maNguon: 'Q10:MAU_THUONG_THU_TU_NGUON',
    banHanQ10: 'Q10:WYG_010-10b..11a',
    banVietQ10: 'T1_Q10_IN771_772_PDF778_779',
    banHanQ5: 'Q5:WYG_005-26b',
    capChuHanTheoMua: cap?.chuHan ?? null,
    haiChiTheoThuTu: cap ? [cap.chiUuTien, cap.chiThu] : null,
    chuHangTaiGiuaNgay,
    ketQuaToaDoNguonCaNgay,
    nguonHanThuVaSauThoVuong: '至秋月之辰戌丑未日土王後之己午日則衰旺各有不同是又不可以不辨',
    kyHanQ10: '己午',
    kyHanQ5: '巳午',
    chuVietQ10: 'Tị Ngọ',
    tinhTrangSaiKhacChu: 'CHUA_PHAN_XU_KHAC_CHU_KY_HAN_Q10_VA_SI_HAN_Q5_VIET',
    tinhTrangMauThuong: 'Q5_SAU_THO_VUONG_CHUA_KHOA_TOAN_NGAY',
    phamVi: 'TOA_DO_THU_TU_CHI_NGUON_KHONG_PHAI_MAU_THUONG_YI_HAY_PHAN_NGAY',
    duocPhepGhiNhanMauThuongQ11: false,
    duocPhepCanCatHungQ10: false,
    duocKetLuanNgay: false,
  };
}

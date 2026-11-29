import { DiaChi } from '../calendar/domain/earthly-branch';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { LoaiYeuTo } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTheoChiThang } from './factor-definition';

const { TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI } = DiaChi;

/**
 * Original Q6 陽徳 WYG_006-48b..50a:
 * 正月起戌順行六陽辰, repeating the six Qian Nàjiǎ branches 戌子寅辰午申.
 * Canonical Vietnamese Tập I printed p527 / PDF 534 has twelve monthly
 * wedges. This is DAY BRANCH per solar month, not 天徳 (Q5).
 */
export const DINH_NGHIA_DUONG_DUC_Q6: DinhNghiaYeuToTheoChiThang = {
  ma: MaYeuTo.DUONG_DUC,
  loai: LoaiYeuTo.THAN_SAT,
  tenKhac: ['Dương Đức'],
  chiNgayTheoChiThang: {
    [DAN]: [TUAT],
    [MAO]: [TY],
    [THIN]: [DAN],
    [TI]: [THIN],
    [NGO]: [NGO],
    [MUI]: [THAN],
    [THAN]: [TUAT],
    [DAU]: [TY],
    [TUAT]: [DAN],
    [HOI]: [THIN],
    [TY]: [NGO],
    [SUU]: [THAN],
  },
  nguon: nguonHaiBan(527, 'Dương Đức', '陽徳', 'WYG_006-48b..50a; 正月起戌順行六陽辰'),
};

/**
 * Original Q6 隂徳 WYG_006-49b..50a:
 * 正月起酉逆行六隂辰, repeating Yin Nàjiǎ 酉未巳卯丑亥.
 * Canonical Vietnamese Tập I p529 / PDF 536 shows twelve month wedges.
 * Distinct from 陽徳 and Q5 天徳/月徳, no synonym substitution.
 */
export const DINH_NGHIA_AM_DUC_Q6: DinhNghiaYeuToTheoChiThang = {
  ma: MaYeuTo.AM_DUC,
  loai: LoaiYeuTo.THAN_SAT,
  tenKhac: ['Âm Đức'],
  chiNgayTheoChiThang: {
    [DAN]: [DAU],
    [MAO]: [MUI],
    [THIN]: [TI],
    [TI]: [MAO],
    [NGO]: [SUU],
    [MUI]: [HOI],
    [THAN]: [DAU],
    [DAU]: [MUI],
    [TUAT]: [TI],
    [HOI]: [MAO],
    [TY]: [SUU],
    [SUU]: [HOI],
  },
  nguon: nguonHaiBan(529, 'Âm Đức', '隂徳', 'WYG_006-49b..50a; 正月起酉逆行六隂辰'),
};

export const DINH_NGHIA_AM_DUONG_DUC_Q6: readonly DinhNghiaYeuToTheoChiThang[] = Object.freeze([
  DINH_NGHIA_DUONG_DUC_Q6,
  DINH_NGHIA_AM_DUC_Q6,
]);

function nguonHaiBan(
  trang: number,
  muc: string,
  tenGoc: string,
  hanAnchor: string,
): readonly ThamChieuNguon[] {
  return [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 6,
      trang,
      muc,
      tenGoc,
      ghiChu: 'Canon Vietnamese monthly-branch/day-branch circle p' + trang,
      daXacMinh: true,
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 6,
      muc: tenGoc,
      tenGoc,
      ghiChu: hanAnchor,
      daXacMinh: true,
    },
  ];
}

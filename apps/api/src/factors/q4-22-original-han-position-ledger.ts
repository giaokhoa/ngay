import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { LoaiNguon } from '../sources/source-reference';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTheoTruc } from './factor-definition';
import { DINH_NGHIA_YEU_TO_THEO_TRUC } from './q4-shared-position-definitions';
import { MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE } from './q11-officer-verified-registry';

const { KIEN, TRU, MAN, BINH, DINH, CHAP, PHA, THANH, THU, KHAI, BE } = ThapNhiTruc;
const { DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI, TY, SUU } = DiaChi;

const DUONG: readonly DiaChi[] = [DAN, THIN, NGO, THAN, TUAT, TY];
const AM: readonly DiaChi[] = [MAO, TI, MUI, DAU, HOI, SUU];

interface ChinhBienQ4 {
  ma: MaYeuTo;
  tenHanRef: string;
  trangViet: number;
  /** The ORIGINAL Hán spelling may differ from the registry Unicode variant. */
  trangHan: 'WYG_004-1a' | 'WYG_004-1b' | 'WYG_004-2a';
  /** Full printed source line attesting the actual shared position, not just a detached name. */
  hangNguyenHan: string;
  /** 天罡/河魁 are printed in TWO Hán lines: 平 and 收. */
  hangHanThuHai?: string;
  viTri: readonly { truc: ThapNhiTruc; chiThangApDung?: readonly DiaChi[] }[];
}

const KIEN_HAN = '建(兵福/)　(小時/)　(土府/)';
const TRU_HAN = '除(吉期/)　(兵寶/)';
const MAN_HAN = '滿(福徳/)　(天巫/)　(天狗/)';
const BINH_HAN = '平(陽月天罡/)　(隂月河魁/)　(死神/)';
const DINH_HAN = '定(時隂/)　(官符/)　(死氣/)';
const CHAP_HAN = '執(枝徳/)　(小耗/)';
const PHA_HAN = '破(大耗/)';
const THANH_HAN = '成(天醫/)　(天喜/)';
const THU_HAN = '收(陽月河魁/)　(隂月天罡/)';
const KHAI_HAN = '開(時陽/)　(生氣/)';
const BE_HAN = '閉(血支/)';

/**
 * A second independent Q4 data ledger: 22 original book identities grouped
 * by the literal printed Hán line and Vietnamese printed page. Not built
 * from the factor definitions being checked. Q10 balancing remains disabled.
 */
export const BANG_22_CHUNG_BAN_TRUC_Q4: readonly ChinhBienQ4[] = [
  {
    ma: MaYeuTo.BINH_PHUC,
    tenHanRef: '兵福',
    trangViet: 303,
    trangHan: 'WYG_004-1a',
    hangNguyenHan: KIEN_HAN,
    viTri: [{ truc: KIEN }],
  },
  {
    ma: MaYeuTo.TIEU_THOI,
    tenHanRef: '小時',
    trangViet: 303,
    trangHan: 'WYG_004-1a',
    hangNguyenHan: KIEN_HAN,
    viTri: [{ truc: KIEN }],
  },
  {
    ma: MaYeuTo.THO_PHU,
    tenHanRef: '土府',
    trangViet: 303,
    trangHan: 'WYG_004-1a',
    hangNguyenHan: KIEN_HAN,
    viTri: [{ truc: KIEN }],
  },
  {
    ma: MaYeuTo.CAT_KY,
    tenHanRef: '吉期',
    trangViet: 306,
    trangHan: 'WYG_004-1a',
    hangNguyenHan: TRU_HAN,
    viTri: [{ truc: TRU }],
  },
  {
    ma: MaYeuTo.BINH_BAO,
    tenHanRef: '兵寶',
    trangViet: 306,
    trangHan: 'WYG_004-1a',
    hangNguyenHan: TRU_HAN,
    viTri: [{ truc: TRU }],
  },
  {
    ma: MaYeuTo.PHUC_DUC,
    tenHanRef: '福德',
    trangViet: 308,
    trangHan: 'WYG_004-1a',
    hangNguyenHan: MAN_HAN,
    viTri: [{ truc: MAN }],
  },
  {
    ma: MaYeuTo.THIEN_VU,
    tenHanRef: '天巫',
    trangViet: 308,
    trangHan: 'WYG_004-1a',
    hangNguyenHan: MAN_HAN,
    viTri: [{ truc: MAN }],
  },
  {
    ma: MaYeuTo.THIEN_CUONG,
    tenHanRef: '天罡',
    trangViet: 312,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: BINH_HAN,
    hangHanThuHai: THU_HAN,
    viTri: [
      { truc: BINH, chiThangApDung: DUONG },
      { truc: THU, chiThangApDung: AM },
    ],
  },
  {
    ma: MaYeuTo.HA_KHOI,
    tenHanRef: '河魁',
    trangViet: 312,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: BINH_HAN,
    hangHanThuHai: THU_HAN,
    viTri: [
      { truc: THU, chiThangApDung: DUONG },
      { truc: BINH, chiThangApDung: AM },
    ],
  },
  {
    ma: MaYeuTo.TU_THAN,
    tenHanRef: '死神',
    trangViet: 312,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: BINH_HAN,
    viTri: [{ truc: BINH }],
  },
  {
    ma: MaYeuTo.THOI_AM,
    tenHanRef: '時陰',
    trangViet: 316,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: DINH_HAN,
    viTri: [{ truc: DINH }],
  },
  {
    ma: MaYeuTo.QUAN_PHU,
    tenHanRef: '官符',
    trangViet: 316,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: DINH_HAN,
    viTri: [{ truc: DINH }],
  },
  {
    ma: MaYeuTo.TU_KHI,
    tenHanRef: '死氣',
    trangViet: 316,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: DINH_HAN,
    viTri: [{ truc: DINH }],
  },
  {
    ma: MaYeuTo.CHI_DUC,
    tenHanRef: '枝德',
    trangViet: 319,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: CHAP_HAN,
    viTri: [{ truc: CHAP }],
  },
  {
    ma: MaYeuTo.TIEU_HAO,
    tenHanRef: '小耗',
    trangViet: 319,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: CHAP_HAN,
    viTri: [{ truc: CHAP }],
  },
  {
    ma: MaYeuTo.DAI_HAO,
    tenHanRef: '大耗',
    trangViet: 321,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: PHA_HAN,
    viTri: [{ truc: PHA }],
  },
  {
    ma: MaYeuTo.THIEN_Y,
    tenHanRef: '天醫',
    trangViet: 323,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: THANH_HAN,
    viTri: [{ truc: THANH }],
  },
  {
    ma: MaYeuTo.THIEN_HY,
    tenHanRef: '天喜',
    trangViet: 323,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: THANH_HAN,
    viTri: [{ truc: THANH }],
  },
  {
    ma: MaYeuTo.THOI_DUONG,
    tenHanRef: '時陽',
    trangViet: 326,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: KHAI_HAN,
    viTri: [{ truc: KHAI }],
  },
  {
    ma: MaYeuTo.SINH_KHI,
    tenHanRef: '生氣',
    trangViet: 326,
    trangHan: 'WYG_004-1b',
    hangNguyenHan: KHAI_HAN,
    viTri: [{ truc: KHAI }],
  },
  {
    ma: MaYeuTo.HUYET_CHI,
    tenHanRef: '血支',
    trangViet: 329,
    trangHan: 'WYG_004-2a',
    hangNguyenHan: BE_HAN,
    viTri: [{ truc: BE }],
  },
  {
    ma: MaYeuTo.NGUYET_KIEN,
    tenHanRef: '月建',
    trangViet: 344,
    trangHan: 'WYG_004-2a',
    hangNguyenHan: '月建¶',
    viTri: [{ truc: KIEN }],
  },
] as const;

export function kiemTra22DinhNghiaNguonQ4(
  definitions: readonly DinhNghiaYeuToTheoTruc[] = DINH_NGHIA_YEU_TO_THEO_TRUC,
): readonly string[] {
  const errors: string[] = [];
  const pin = HAN_CORPUS_MANIFEST.find((row) => row.quyen === 4);
  if (
    pin?.sha256 !== 'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae' ||
    pin?.tep !== 'KR3g0051_004.txt'
  )
    errors.push('Nguồn Hán Q4 không đúng revision đã ghim');
  if (
    BANG_22_CHUNG_BAN_TRUC_Q4.length !== 22 ||
    definitions.length !== 22 ||
    new Set(BANG_22_CHUNG_BAN_TRUC_Q4.map((r) => r.ma)).size !== 22 ||
    new Set(definitions.map((r) => r.ma)).size !== 22 ||
    MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE.length !== 22 ||
    new Set(MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE).size !== 22
  )
    errors.push('Số lượng 22 danh tính Q4 không khớp');
  for (const item of BANG_22_CHUNG_BAN_TRUC_Q4) {
    const actual = definitions.find((row) => row.ma === item.ma);
    if (!MA_22_YEU_TO_TRUC_QUYEN_4_DA_CO_ORACLE.includes(item.ma)) {
      errors.push('Danh tính Q4 không có trong bảng admission: ' + item.ma);
    }
    if (!actual || JSON.stringify(actual.viTri) !== JSON.stringify(item.viTri)) {
      errors.push('Q4 sai Trực, thứ tự hoặc nửa tháng âm/dương: ' + item.ma);
      continue;
    }
    const vn = actual.nguon.filter((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET);
    const han = actual.nguon.filter((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN);
    if (
      actual.nguon.length !== 2 ||
      vn.length !== 1 ||
      vn[0]?.tap !== 1 ||
      vn[0]?.quyen !== 4 ||
      vn[0]?.trang !== item.trangViet ||
      vn[0]?.tenGoc !== item.tenHanRef ||
      vn[0]?.daXacMinh !== true ||
      han.length !== 1 ||
      han[0]?.quyen !== 4 ||
      han[0]?.tenGoc !== item.tenHanRef ||
      han[0]?.daXacMinh !== true
    )
      errors.push('Q4 sai tham chiếu song bản Việt–Hán hoặc chữ gốc: ' + item.ma);
  }
  return errors;
}

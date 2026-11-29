import { LoaiCongViec } from '../activities/activity-rule';
import { MUC_DUNG_SU_LIEN_KET_Q10_Q11 } from './hiep-ky-q10-q11-canonical';

/**
 * FULL INDEX of 73 textual Q11 用事 sections extracted from the pinned
 * Kanripo/WYG KR3g0051_011.txt sha256
 * b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be.
 *
 * Section heading is a textual-source identity, NOT a recommendation rule,
 * not a user-facing tool and not an executable activity evaluator.
 *
 * coVerticalHienTai is only a migration marker (38), NOT a claim that
 * Q10 annotation and specialized selection are already source-locked.
 * Source presence != production activation.
 */
export interface MucNguonDungSuQ11 {
  so: number;
  maMucNguon: string;
  /** Preserve parenthetical annotations such as (移徙同/). */
  tieuDeHan: string;
  /** Base Han heading without bracketed note. No semantic merging. */
  tenHan: string;
  /** Exact start position in WYG_011, not an inferred entire-span range. */
  trangHanMoDau: string;
  coVerticalHienTai: boolean;
  maVerticalHienTai?: LoaiCongViec;
}

export const DANH_MUC_73_DUNG_SU_Q11: readonly MucNguonDungSuQ11[] = [
  {
    so: 1,
    maMucNguon: 'Q11:SECTION_01',
    tieuDeHan: '祭祀',
    tenHan: '祭祀',
    trangHanMoDau: '6a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.TE_TU,
  },
  {
    so: 2,
    maMucNguon: 'Q11:SECTION_02',
    tieuDeHan: '祈福',
    tenHan: '祈福',
    trangHanMoDau: '6a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CAU_PHUC,
  },
  {
    so: 3,
    maMucNguon: 'Q11:SECTION_03',
    tieuDeHan: '求嗣',
    tenHan: '求嗣',
    trangHanMoDau: '6b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CAU_TU,
  },
  {
    so: 4,
    maMucNguon: 'Q11:SECTION_04',
    tieuDeHan: '上冊進表章(上冊受封同/)',
    tenHan: '上冊進表章',
    trangHanMoDau: '6b',
    coVerticalHienTai: false,
  },
  {
    so: 5,
    maMucNguon: 'Q11:SECTION_05',
    tieuDeHan: '上表章',
    tenHan: '上表章',
    trangHanMoDau: '7a',
    coVerticalHienTai: false,
  },
  {
    so: 6,
    maMucNguon: 'Q11:SECTION_06',
    tieuDeHan: '頒詔',
    tenHan: '頒詔',
    trangHanMoDau: '7b',
    coVerticalHienTai: false,
  },
  {
    so: 7,
    maMucNguon: 'Q11:SECTION_07',
    tieuDeHan: '覃恩肆赦',
    tenHan: '覃恩肆赦',
    trangHanMoDau: '7b',
    coVerticalHienTai: false,
  },
  {
    so: 8,
    maMucNguon: 'Q11:SECTION_08',
    tieuDeHan: '施恩封拜(襲爵受封同/)',
    tenHan: '施恩封拜',
    trangHanMoDau: '8a',
    coVerticalHienTai: false,
  },
  {
    so: 9,
    maMucNguon: 'Q11:SECTION_09',
    tieuDeHan: '詔命公卿招賢',
    tenHan: '詔命公卿招賢',
    trangHanMoDau: '8a',
    coVerticalHienTai: false,
  },
  {
    so: 10,
    maMucNguon: 'Q11:SECTION_10',
    tieuDeHan: '舉正直',
    tenHan: '舉正直',
    trangHanMoDau: '8b',
    coVerticalHienTai: false,
  },
  {
    so: 11,
    maMucNguon: 'Q11:SECTION_11',
    tieuDeHan: '施恩惠恤孤惸',
    tenHan: '施恩惠恤孤惸',
    trangHanMoDau: '9a',
    coVerticalHienTai: false,
  },
  {
    so: 12,
    maMucNguon: 'Q11:SECTION_12',
    tieuDeHan: '宣政事',
    tenHan: '宣政事',
    trangHanMoDau: '9a',
    coVerticalHienTai: false,
  },
  {
    so: 13,
    maMucNguon: 'Q11:SECTION_13',
    tieuDeHan: '布政事',
    tenHan: '布政事',
    trangHanMoDau: '9b',
    coVerticalHienTai: false,
  },
  {
    so: 14,
    maMucNguon: 'Q11:SECTION_14',
    tieuDeHan: '行惠愛雪寃枉緩刑獄',
    tenHan: '行惠愛雪寃枉緩刑獄',
    trangHanMoDau: '9b',
    coVerticalHienTai: false,
  },
  {
    so: 15,
    maMucNguon: 'Q11:SECTION_15',
    tieuDeHan: '慶賜賞賀',
    tenHan: '慶賜賞賀',
    trangHanMoDau: '10a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.KHANH_THUONG,
  },
  {
    so: 16,
    maMucNguon: 'Q11:SECTION_16',
    tieuDeHan: '宴會(㑹親友同/)',
    tenHan: '宴會',
    trangHanMoDau: '10b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.YEN_HOI,
  },
  {
    so: 17,
    maMucNguon: 'Q11:SECTION_17',
    tieuDeHan: '入學',
    tenHan: '入學',
    trangHanMoDau: '10b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.NHAP_HOC,
  },
  {
    so: 18,
    maMucNguon: 'Q11:SECTION_18',
    tieuDeHan: '冠帶',
    tenHan: '冠帶',
    trangHanMoDau: '11a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.QUAN_DAI,
  },
  {
    so: 19,
    maMucNguon: 'Q11:SECTION_19',
    tieuDeHan: '行幸遣使(出行同/)',
    tenHan: '行幸遣使',
    trangHanMoDau: '11a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.XUAT_HANH,
  },
  {
    so: 20,
    maMucNguon: 'Q11:SECTION_20',
    tieuDeHan: '安撫邊境',
    tenHan: '安撫邊境',
    trangHanMoDau: '11b',
    coVerticalHienTai: false,
  },
  {
    so: 21,
    maMucNguon: 'Q11:SECTION_21',
    tieuDeHan: '選將訓兵',
    tenHan: '選將訓兵',
    trangHanMoDau: '11b',
    coVerticalHienTai: false,
  },
  {
    so: 22,
    maMucNguon: 'Q11:SECTION_22',
    tieuDeHan: '出師',
    tenHan: '出師',
    trangHanMoDau: '12a',
    coVerticalHienTai: false,
  },
  {
    so: 23,
    maMucNguon: 'Q11:SECTION_23',
    tieuDeHan: '上官赴任',
    tenHan: '上官赴任',
    trangHanMoDau: '12b',
    coVerticalHienTai: false,
  },
  {
    so: 24,
    maMucNguon: 'Q11:SECTION_24',
    tieuDeHan: '臨政親民',
    tenHan: '臨政親民',
    trangHanMoDau: '12b',
    coVerticalHienTai: false,
  },
  {
    so: 25,
    maMucNguon: 'Q11:SECTION_25',
    tieuDeHan: '結婚姻',
    tenHan: '結婚姻',
    trangHanMoDau: '13a',
    coVerticalHienTai: false,
  },
  {
    so: 26,
    maMucNguon: 'Q11:SECTION_26',
    tieuDeHan: '納采問名',
    tenHan: '納采問名',
    trangHanMoDau: '13b',
    coVerticalHienTai: false,
  },
  {
    so: 27,
    maMucNguon: 'Q11:SECTION_27',
    tieuDeHan: '嫁娶',
    tenHan: '嫁娶',
    trangHanMoDau: '14a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CUOI_HOI,
  },
  {
    so: 28,
    maMucNguon: 'Q11:SECTION_28',
    tieuDeHan: '進人口',
    tenHan: '進人口',
    trangHanMoDau: '14a',
    coVerticalHienTai: false,
  },
  {
    so: 29,
    maMucNguon: 'Q11:SECTION_29',
    tieuDeHan: '般移(移徙同/)',
    tenHan: '般移',
    trangHanMoDau: '14b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.DI_CHUYEN,
  },
  {
    so: 30,
    maMucNguon: 'Q11:SECTION_30',
    tieuDeHan: '遠迴',
    tenHan: '遠迴',
    trangHanMoDau: '15a',
    coVerticalHienTai: false,
  },
  {
    so: 31,
    maMucNguon: 'Q11:SECTION_31',
    tieuDeHan: '安牀',
    tenHan: '安牀',
    trangHanMoDau: '15a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.AN_GIUONG,
  },
  {
    so: 32,
    maMucNguon: 'Q11:SECTION_32',
    tieuDeHan: '解除',
    tenHan: '解除',
    trangHanMoDau: '15a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.GIAI_TRU,
  },
  {
    so: 33,
    maMucNguon: 'Q11:SECTION_33',
    tieuDeHan: '沐浴',
    tenHan: '沐浴',
    trangHanMoDau: '15b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.TAM_GOI,
  },
  {
    so: 34,
    maMucNguon: 'Q11:SECTION_34',
    tieuDeHan: '整容剃頭',
    tenHan: '整容剃頭',
    trangHanMoDau: '15b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CHINH_DUNG_CAT_TOC,
  },
  {
    so: 35,
    maMucNguon: 'Q11:SECTION_35',
    tieuDeHan: '整手足甲',
    tenHan: '整手足甲',
    trangHanMoDau: '16a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.SUA_MONG_TAY_CHAN,
  },
  {
    so: 36,
    maMucNguon: 'Q11:SECTION_36',
    tieuDeHan: '求醫療病',
    tenHan: '求醫療病',
    trangHanMoDau: '16a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CAU_Y_TRI_BENH,
  },
  {
    so: 37,
    maMucNguon: 'Q11:SECTION_37',
    tieuDeHan: '療目',
    tenHan: '療目',
    trangHanMoDau: '16b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CHUA_MAT,
  },
  {
    so: 38,
    maMucNguon: 'Q11:SECTION_38',
    tieuDeHan: '針刺',
    tenHan: '針刺',
    trangHanMoDau: '16b',
    coVerticalHienTai: false,
  },
  {
    so: 39,
    maMucNguon: 'Q11:SECTION_39',
    tieuDeHan: '裁製(裁衣同/)',
    tenHan: '裁製',
    trangHanMoDau: '17a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.MAY_DO,
  },
  {
    so: 40,
    maMucNguon: 'Q11:SECTION_40',
    tieuDeHan: '營建宮室',
    tenHan: '營建宮室',
    trangHanMoDau: '17a',
    coVerticalHienTai: false,
  },
  {
    so: 41,
    maMucNguon: 'Q11:SECTION_41',
    tieuDeHan: '修宮室',
    tenHan: '修宮室',
    trangHanMoDau: '17b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.SUA_CUNG_THAT,
  },
  {
    so: 42,
    maMucNguon: 'Q11:SECTION_42',
    tieuDeHan: '繕城郭',
    tenHan: '繕城郭',
    trangHanMoDau: '17b',
    coVerticalHienTai: false,
  },
  {
    so: 43,
    maMucNguon: 'Q11:SECTION_43',
    tieuDeHan: '築隄防',
    tenHan: '築隄防',
    trangHanMoDau: '18a',
    coVerticalHienTai: false,
  },
  {
    so: 44,
    maMucNguon: 'Q11:SECTION_44',
    tieuDeHan: '興造動土(修造同/)',
    tenHan: '興造動土',
    trangHanMoDau: '18a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.DONG_THO,
  },
  {
    so: 45,
    maMucNguon: 'Q11:SECTION_45',
    tieuDeHan: '豎柱上梁',
    tenHan: '豎柱上梁',
    trangHanMoDau: '18b',
    coVerticalHienTai: false,
  },
  {
    so: 46,
    maMucNguon: 'Q11:SECTION_46',
    tieuDeHan: '修倉庫',
    tenHan: '修倉庫',
    trangHanMoDau: '19a',
    coVerticalHienTai: false,
  },
  {
    so: 47,
    maMucNguon: 'Q11:SECTION_47',
    tieuDeHan: '鼓鑄',
    tenHan: '鼓鑄',
    trangHanMoDau: '19b',
    coVerticalHienTai: false,
  },
  {
    so: 48,
    maMucNguon: 'Q11:SECTION_48',
    tieuDeHan: '苫蓋',
    tenHan: '苫蓋',
    trangHanMoDau: '19b',
    coVerticalHienTai: false,
  },
  {
    so: 49,
    maMucNguon: 'Q11:SECTION_49',
    tieuDeHan: '經絡',
    tenHan: '經絡',
    trangHanMoDau: '19b',
    coVerticalHienTai: false,
  },
  {
    so: 50,
    maMucNguon: 'Q11:SECTION_50',
    tieuDeHan: '醞釀',
    tenHan: '醞釀',
    trangHanMoDau: '20a',
    coVerticalHienTai: false,
  },
  {
    so: 51,
    maMucNguon: 'Q11:SECTION_51',
    tieuDeHan: '開市',
    tenHan: '開市',
    trangHanMoDau: '20a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.KHAI_TRUONG,
  },
  {
    so: 52,
    maMucNguon: 'Q11:SECTION_52',
    tieuDeHan: '立劵交易',
    tenHan: '立劵交易',
    trangHanMoDau: '20b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.LAP_KHE_UOC_GIAO_DICH,
  },
  {
    so: 53,
    maMucNguon: 'Q11:SECTION_53',
    tieuDeHan: '納財',
    tenHan: '納財',
    trangHanMoDau: '20b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.NAP_TAI,
  },
  {
    so: 54,
    maMucNguon: 'Q11:SECTION_54',
    tieuDeHan: '開倉庫出貨財',
    tenHan: '開倉庫出貨財',
    trangHanMoDau: '21a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.MO_KHO_XUAT_HANG_TIEN,
  },
  {
    so: 55,
    maMucNguon: 'Q11:SECTION_55',
    tieuDeHan: '修置産室',
    tenHan: '修置産室',
    trangHanMoDau: '21b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.SUA_BUONG_SAN_PHU,
  },
  {
    so: 56,
    maMucNguon: 'Q11:SECTION_56',
    tieuDeHan: '開渠穿井',
    tenHan: '開渠穿井',
    trangHanMoDau: '21b',
    coVerticalHienTai: false,
  },
  {
    so: 57,
    maMucNguon: 'Q11:SECTION_57',
    tieuDeHan: '安碓磑',
    tenHan: '安碓磑',
    trangHanMoDau: '22a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.DAT_COI_XAY_GIA,
  },
  {
    so: 58,
    maMucNguon: 'Q11:SECTION_58',
    tieuDeHan: '補垣塞穴',
    tenHan: '補垣塞穴',
    trangHanMoDau: '22a',
    coVerticalHienTai: false,
  },
  {
    so: 59,
    maMucNguon: 'Q11:SECTION_59',
    tieuDeHan: '掃舍宇',
    tenHan: '掃舍宇',
    trangHanMoDau: '22b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.QUET_DON_NHA_CUA,
  },
  {
    so: 60,
    maMucNguon: 'Q11:SECTION_60',
    tieuDeHan: '修飾垣墻',
    tenHan: '修飾垣墻',
    trangHanMoDau: '22b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.TRANG_TRI_TUONG,
  },
  {
    so: 61,
    maMucNguon: 'Q11:SECTION_61',
    tieuDeHan: '平治道塗',
    tenHan: '平治道塗',
    trangHanMoDau: '23a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.SUA_SANG_DUONG_SA,
  },
  {
    so: 62,
    maMucNguon: 'Q11:SECTION_62',
    tieuDeHan: '破屋壊垣',
    tenHan: '破屋壊垣',
    trangHanMoDau: '23a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.PHA_NHA_HUY_TUONG,
  },
  {
    so: 63,
    maMucNguon: 'Q11:SECTION_63',
    tieuDeHan: '伐木',
    tenHan: '伐木',
    trangHanMoDau: '23b',
    coVerticalHienTai: false,
  },
  {
    so: 64,
    maMucNguon: 'Q11:SECTION_64',
    tieuDeHan: '捕捉',
    tenHan: '捕捉',
    trangHanMoDau: '23b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.TROC_NA_BAT_BO,
  },
  {
    so: 65,
    maMucNguon: 'Q11:SECTION_65',
    tieuDeHan: '畋獵',
    tenHan: '畋獵',
    trangHanMoDau: '23b',
    coVerticalHienTai: false,
  },
  {
    so: 66,
    maMucNguon: 'Q11:SECTION_66',
    tieuDeHan: '取魚',
    tenHan: '取魚',
    trangHanMoDau: '24a',
    coVerticalHienTai: false,
  },
  {
    so: 67,
    maMucNguon: 'Q11:SECTION_67',
    tieuDeHan: '乘船渡水',
    tenHan: '乘船渡水',
    trangHanMoDau: '24a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.DI_THUYEN_VUOT_SONG_NUOC,
  },
  {
    so: 68,
    maMucNguon: 'Q11:SECTION_68',
    tieuDeHan: '栽種',
    tenHan: '栽種',
    trangHanMoDau: '24a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.TRONG_TROT,
  },
  {
    so: 69,
    maMucNguon: 'Q11:SECTION_69',
    tieuDeHan: '牧養',
    tenHan: '牧養',
    trangHanMoDau: '24b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CHAN_THA_GIA_SUC_GIA_CAM,
  },
  {
    so: 70,
    maMucNguon: 'Q11:SECTION_70',
    tieuDeHan: '納畜',
    tenHan: '納畜',
    trangHanMoDau: '25a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.NHAN_NAP_GIA_SUC,
  },
  {
    so: 71,
    maMucNguon: 'Q11:SECTION_71',
    tieuDeHan: '破土',
    tenHan: '破土',
    trangHanMoDau: '25a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.PHA_VO_DAT,
  },
  {
    so: 72,
    maMucNguon: 'Q11:SECTION_72',
    tieuDeHan: '安葬',
    tenHan: '安葬',
    trangHanMoDau: '25b',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.AN_TANG,
  },
  {
    so: 73,
    maMucNguon: 'Q11:SECTION_73',
    tieuDeHan: '啓攢',
    tenHan: '啓攢',
    trangHanMoDau: '26a',
    coVerticalHienTai: true,
    maVerticalHienTai: LoaiCongViec.CAI_TANG_KHAI_TOAN,
  },
];
export function layMucNguonQ11(so: number): MucNguonDungSuQ11 | undefined {
  if (!Number.isInteger(so) || so < 1 || so > 73) return undefined;
  return DANH_MUC_73_DUNG_SU_Q11[so - 1];
}

export function kiemTraDanhMuc73Q11(): readonly string[] {
  const loi: string[] = [];
  if (DANH_MUC_73_DUNG_SU_Q11.length !== 73) loi.push('Q11 requires 73 textual sections');
  const seen = new Set<string>();
  let verticals = 0;
  for (const [index, section] of DANH_MUC_73_DUNG_SU_Q11.entries()) {
    if (section.so !== index + 1) loi.push('Q11 text section ordering mismatch');
    if (section.maMucNguon !== `Q11:SECTION_${String(section.so).padStart(2, '0')}`) {
      loi.push(`Section Q11 ${section.so} has invalid canonical source key`);
    }
    if (seen.has(section.maMucNguon)) loi.push(`Duplicate Q11 section ${section.maMucNguon}`);
    seen.add(section.maMucNguon);
    if (!section.tenHan || !section.tieuDeHan.startsWith(section.tenHan)) {
      loi.push(`Q11 ${section.so} mismatched raw heading`);
    }
    if (!/^\d+[ab]$/.test(section.trangHanMoDau)) loi.push(`Q11 ${section.so} invalid WYG page`);
    if (section.coVerticalHienTai) {
      verticals++;
      if (!section.maVerticalHienTai) loi.push(`Q11 ${section.so} missing existing vertical ID`);
    } else if (section.maVerticalHienTai) {
      loi.push(`Q11 ${section.so} has vertical ID but marked outside migration scope`);
    }
  }
  if (verticals !== 38) loi.push(`Expected 38 current verticals, received ${verticals}`);
  if (DANH_MUC_73_DUNG_SU_Q11.length - verticals !== 35)
    loi.push('Q11 35 sections without verticals changed');

  for (const linked of MUC_DUNG_SU_LIEN_KET_Q10_Q11) {
    const match = DANH_MUC_73_DUNG_SU_Q11.filter(
      (item) => item.maVerticalHienTai === linked.maVerticalHienTai,
    );
    if (match.length !== 1 || match[0]?.tenHan !== linked.tenHan) {
      loi.push(`Q10–Q11 canonical crosswalk mismatch: ${linked.ma}`);
    }
    // Always compare the *first page*; a chapter may continue past it.
    if (match[0]?.trangHanMoDau !== linked.trangHan.split('..')[0]) {
      loi.push(`Q10–Q11 WYG anchor mismatch: ${linked.ma}`);
    }
  }
  return loi;
}

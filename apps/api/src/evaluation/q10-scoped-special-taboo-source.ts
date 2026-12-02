/**
 * Two literal, activity-scoped 專忌 examples directly enumerated by
 * ORIGINAL Q10. They are NOT a comprehensive list of every special taboo,
 * a day-fact, a factor alias, or a Ji for a user-selected activity.
 *
 * Hán KR3g0051_010.txt WYG_010-27a and WYG_010-37b
 * SHA256 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5.
 *
 * Q10 WYG_010-33b's 除建破等日...專忌...外餘分為六等 therefore
 * CANNOT authorize a single unscoped "all special-taboo days" boolean.
 */
export interface ViDuChuyenKyRiengViecGocQ10 {
  chuHanYeuTo: '土府' | '血支';
  trangHan: 'WYG_010-27a' | 'WYG_010-37b';
  cauHanNguyenVan: string;
  /** Exact adjacent source-ordered lexical action spans, not Q11 vertical IDs. */
  cacViecHan: readonly string[];
  loai: 'VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY';
  duocPhepGhiKy: false;
  duocPhepBoQuaCanBang: false;
  duocKetLuanNgay: false;
}

const THO_PHU_HAN = Object.freeze([
  '營建宮室',
  '修宮室',
  '繕城郭',
  '築隄防',
  '興造動土',
  '修倉庫',
  '修置產室',
  '開渠穿井',
  '安碓磑',
  '補垣',
  '修飾垣墻',
  '平治道塗',
  '破屋壞垣',
  '栽種',
  '破土',
] as const);
const HUYET_CHI_HAN = Object.freeze(['針刺'] as const);

/**
 * A SOURCE-ONLY, immutable verb lexicon. A member here is a *source
 * spelling*, not a currently verified Ji predicate and not a claim that
 * these TWO examples cover all 專忌 named across 36 volumes.
 */
const HAI_VI_DU_CHUYEN_KY: readonly Readonly<ViDuChuyenKyRiengViecGocQ10>[] = Object.freeze([
  Object.freeze({
    chuHanYeuTo: '土府',
    trangHan: 'WYG_010-27a',
    cauHanNguyenVan: '又為土府專忌' + THO_PHU_HAN.join(''),
    cacViecHan: THO_PHU_HAN,
    loai: 'VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY',
    duocPhepGhiKy: false,
    duocPhepBoQuaCanBang: false,
    duocKetLuanNgay: false,
  }),
  Object.freeze({
    chuHanYeuTo: '血支',
    trangHan: 'WYG_010-37b',
    cauHanNguyenVan: '又為血支專忌' + HUYET_CHI_HAN.join(''),
    cacViecHan: HUYET_CHI_HAN,
    loai: 'VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY',
    duocPhepGhiKy: false,
    duocPhepBoQuaCanBang: false,
    duocKetLuanNgay: false,
  }),
]);

export function layHaiViDuChuyenKyTheoViecQ10(): readonly Readonly<ViDuChuyenKyRiengViecGocQ10>[] {
  if (
    HAI_VI_DU_CHUYEN_KY.length !== 2 ||
    HAI_VI_DU_CHUYEN_KY[0]?.cauHanNguyenVan !== '又為土府專忌' + THO_PHU_HAN.join('') ||
    HAI_VI_DU_CHUYEN_KY[1]?.cauHanNguyenVan !== '又為血支專忌針刺' ||
    new Set(HAI_VI_DU_CHUYEN_KY.map((row) => row.trangHan)).size !== 2
  ) {
    throw new Error('Q10 專忌: sai hai ví dụ chuyên Kị theo việc của Hán nguồn');
  }
  return HAI_VI_DU_CHUYEN_KY;
}

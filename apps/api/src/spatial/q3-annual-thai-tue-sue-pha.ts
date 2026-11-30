import { nhomSonQ2, timHuongDoiQ2, type SonQ2Han } from './q2-24-mountain-context';
import { timCungQ2TheoSon, type CungQ2Han } from './q2-24-mountain-palaces';

/**
 * Q3 義例一 太歲 / 歲破(大耗) source-only annual SPATIAL positions.
 * Hán: WYG_003-13b / 15b / 16b–17a;
 * Việt T1 printed 222–225, 227 / PDF 228–231, 233.
 *
 * Positions are sourced from the ANNUAL BRANCH supplied by a caller with
 * an independent calendar-year boundary. No civil-date input, clock, DOB,
 * day-factor or auspiciousness decision is accepted or generated here.
 *
 * The Q3 text restricts effects to particular actions and orientation;
 * a one-sector match is NOT an automatic Ji, and a nonmatch is NOT Yi.
 */
const DIA_CHI_NAM_Q3 = [
  '子',
  '丑',
  '寅',
  '卯',
  '辰',
  '巳',
  '午',
  '未',
  '申',
  '酉',
  '戌',
  '亥',
] as const;

export type ChiNamQ3Han = (typeof DIA_CHI_NAM_Q3)[number];

export interface DoiChieuViTriThaiTueTuePhaQ3 {
  phamVi: 'Q3_NIEN_THAN_KHONG_GIAN_KHONG_PHAI_NGAY_KY';
  chuHanNguon: '太歲歲破大耗';
  nguonHan: {
    file: 'KR3g0051_003.txt';
    sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';
    trang: readonly ['WYG_003-13b', 'WYG_003-15b', 'WYG_003-16b', 'WYG_003-17a'];
  };
  nguonViet: { tap: 1; trangIn: readonly [222, 225, 227]; trangPdf: readonly [228, 231, 233] };
  chiNamHan: ChiNamQ3Han;
  /** Source identity of the year's branch, NOT a calendar date or civil timestamp. */
  sonThaiTueHan: ChiNamQ3Han;
  sonTuePhaHan: ChiNamQ3Han;
  cungThaiTueHan: CungQ2Han;
  cungTuePhaHan: CungQ2Han;
  sonTacDongHan: SonQ2Han | null;
  quanHeNguon:
    | 'CHUA_CO_SON_TAC_DONG'
    | 'TRUNG_O_THAI_TUE'
    | 'TRUNG_O_TUE_PHA_DAI_HAO'
    | 'KHONG_TRUNG_HAI_O_DA_DOI_CHIEU';
  /** 22 non-matches do NOT prove anything about the other 34 annual spirits. */
  doiChieu24Son: 'DOI_VI_12_O_THEO_Q2';
  dauVetNam: 'CHI_NAM_DUOC_CAP_DOC_LAP_CHUA_XAC_MINH_RANH_GIAO_NAM';
  duocPhepKetLuanPhuongTotXau: false;
  duocKetLuanNgay: false;
}

export function laChiNamQ3Han(value: string): value is ChiNamQ3Han {
  return (DIA_CHI_NAM_Q3 as readonly string[]).includes(value);
}

/**
 * One exact Q2 mountain sector, not an 8-palace area or a GPS heading.
 * A missing site bearing is UNKNOWN. Opposing position is only a Q2
 * identity relation; no "avoid Tai Sui" verdict is issued here.
 */
export function doiChieuThaiTueTuePhaQ3(
  chiNam: string,
  sonTacDong?: string,
): Readonly<DoiChieuViTriThaiTueTuePhaQ3> {
  if (!laChiNamQ3Han(chiNam)) {
    throw new RangeError('Q3 cần đúng Địa chi năm Hán từ 12 chi, không phải tên ngày/tháng');
  }
  if (sonTacDong !== undefined) {
    // Q2 validates a full 24-sector identity, including the 4 duy and 8 can.
    nhomSonQ2(sonTacDong);
  }

  const thaiTue = chiNam;
  const tuePha = timHuongDoiQ2(thaiTue);
  if (!laChiNamQ3Han(tuePha)) throw new Error('Q3: Tuế Phá phải nằm trong 12 địa chi năm');
  const target = (sonTacDong as SonQ2Han | undefined) ?? null;

  return {
    phamVi: 'Q3_NIEN_THAN_KHONG_GIAN_KHONG_PHAI_NGAY_KY',
    chuHanNguon: '太歲歲破大耗',
    nguonHan: {
      file: 'KR3g0051_003.txt',
      sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616',
      trang: ['WYG_003-13b', 'WYG_003-15b', 'WYG_003-16b', 'WYG_003-17a'],
    },
    nguonViet: { tap: 1, trangIn: [222, 225, 227], trangPdf: [228, 231, 233] },
    chiNamHan: chiNam,
    sonThaiTueHan: thaiTue,
    sonTuePhaHan: tuePha,
    cungThaiTueHan: timCungQ2TheoSon(thaiTue).cungHan,
    cungTuePhaHan: timCungQ2TheoSon(tuePha).cungHan,
    sonTacDongHan: target,
    quanHeNguon:
      target === null
        ? 'CHUA_CO_SON_TAC_DONG'
        : target === thaiTue
          ? 'TRUNG_O_THAI_TUE'
          : target === tuePha
            ? 'TRUNG_O_TUE_PHA_DAI_HAO'
            : 'KHONG_TRUNG_HAI_O_DA_DOI_CHIEU',
    doiChieu24Son: 'DOI_VI_12_O_THEO_Q2',
    dauVetNam: 'CHI_NAM_DUOC_CAP_DOC_LAP_CHUA_XAC_MINH_RANH_GIAO_NAM',
    duocPhepKetLuanPhuongTotXau: false,
    duocKetLuanNgay: false,
  };
}

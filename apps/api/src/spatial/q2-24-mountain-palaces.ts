import { laSonQ2, timHuongDoiQ2, type SonQ2Han } from './q2-24-mountain-context';

/**
 * Q2 二十四方位 Hán WYG_002-3a and Vietnamese T1 printed p148/PDF149.
 * Eight palaces each have THREE mountain identities. This is geographic
 * identity, not a Q4 daily spirit or an auspicious-direction oracle.
 */
export const TAM_SON_TAM_CUNG_Q2 = [
  { cung: '乾', son: ['戌', '乾', '亥'] },
  { cung: '坎', son: ['壬', '子', '癸'] },
  { cung: '艮', son: ['丑', '艮', '寅'] },
  { cung: '震', son: ['甲', '卯', '乙'] },
  { cung: '巽', son: ['辰', '巽', '巳'] },
  { cung: '離', son: ['丙', '午', '丁'] },
  { cung: '坤', son: ['未', '坤', '申'] },
  { cung: '兌', son: ['庚', '酉', '辛'] },
] as const satisfies readonly { cung: string; son: readonly SonQ2Han[] }[];

export type CungQ2Han = (typeof TAM_SON_TAM_CUNG_Q2)[number]['cung'];

export const CHUNG_CU_Q2_HAN = {
  book: 'KR3g0051',
  sourceFile: 'KR3g0051_002.txt',
  sourceRevision: '8b5522eb0299afbd575f1cb556e972c71c40c42a',
  sourceSha256: '033682d16e14732d358ec6d0cd6b95475231ed0bb220ca1b6effa82e4de2ad8d',
  trangHan: ['WYG_002-2b', 'WYG_002-3a'],
  trangViet: { tap: 1, trangIn: [147, 148], trangPdf: [148, 149] },
  chuDoiChieu: 'HAN_WYG_GHI_戊巳_VIET_GHI_MAU_KY_CHUA_HIEU_DINH',
} as const;

/** One mountain maps to exactly ONE of 8 Q2 palaces. */
export function timCungQ2TheoSon(son: string): Readonly<{
  sonHan: SonQ2Han;
  cungHan: CungQ2Han;
  nhomNguon: 'Q2_BAT_CUNG_BA_SON';
  trangHan: 'WYG_002-3a';
  duocKetLuanNgay: false;
  duocKetLuanHuongTotXau: false;
}> {
  if (!laSonQ2(son)) throw new RangeError('Q2 chỉ nhận đúng 24 sơn trong nguyên thư');
  const matched = TAM_SON_TAM_CUNG_Q2.filter((group) =>
    (group.son as readonly string[]).includes(son),
  );
  if (matched.length !== 1) throw new Error('Q2: một sơn phải thuộc đúng một cung nguồn');
  return {
    sonHan: son,
    cungHan: matched[0]!.cung,
    nhomNguon: 'Q2_BAT_CUNG_BA_SON',
    trangHan: 'WYG_002-3a',
    duocKetLuanNgay: false,
    duocKetLuanHuongTotXau: false,
  };
}

/** Mountain→heading and their respective palaces; not a compass measurement. */
export function doiChieuCungSonHuongQ2(son: string): Readonly<{
  sonToa: SonQ2Han;
  huongDoi: SonQ2Han;
  cungSon: CungQ2Han;
  cungHuong: CungQ2Han;
  ketQuaHinhHoc: 'DOI_12_O_TRONG_VONG_24_SON';
  phanLoaiNguon: 'SPATIAL_IDENTITY_ONLY_NOT_DATE_JI';
  duocPhepKetLuanHuongTotXau: false;
  duocKetLuanNgay: false;
}> {
  const mountain = timCungQ2TheoSon(son);
  const opposite = timHuongDoiQ2(son);
  const heading = timCungQ2TheoSon(opposite);
  return {
    sonToa: mountain.sonHan,
    huongDoi: opposite,
    cungSon: mountain.cungHan,
    cungHuong: heading.cungHan,
    ketQuaHinhHoc: 'DOI_12_O_TRONG_VONG_24_SON',
    phanLoaiNguon: 'SPATIAL_IDENTITY_ONLY_NOT_DATE_JI',
    duocPhepKetLuanHuongTotXau: false,
    duocKetLuanNgay: false,
  };
}

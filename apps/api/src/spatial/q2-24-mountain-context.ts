/**
 * Q2 二十四方位, source-only spatial identity.
 * Vietnamese T1 printed p147 / exact uploaded PDF page 148 has a 24-mountain
 * ring and says a mountain's heading is the opposing mountain (子↔午, 壬↔丙).
 * Compass degree calibration, Q3 yearly positions, Q8 nine-palace flights and
 * Q33/34 application are NOT established here. Never a day-factor oracle.
 */
export const SON_24_THEO_VONG_Q2 = [
  '子',
  '癸',
  '丑',
  '艮',
  '寅',
  '甲',
  '卯',
  '乙',
  '辰',
  '巽',
  '巳',
  '丙',
  '午',
  '丁',
  '未',
  '坤',
  '申',
  '庚',
  '酉',
  '辛',
  '戌',
  '乾',
  '亥',
  '壬',
] as const;

export type SonQ2Han = (typeof SON_24_THEO_VONG_Q2)[number];

const THIEN_CAN_Q2 = new Set<string>(['甲', '乙', '丙', '丁', '庚', '辛', '壬', '癸']);
const DIA_CHI_Q2 = new Set<string>([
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
]);
const QUAI_DUY_Q2 = new Set<string>(['乾', '坤', '艮', '巽']);

export type NhomSonQ2 = 'THIEN_CAN' | 'DIA_CHI' | 'QUAI_DUY';

export interface BoiCanhKhongGianQ2 {
  phamVi: 'Q2_24_SON_VA_SON_HUONG_DOI_KHONG_LUAN_NGAY';
  nguonViet: { tap: 1; trangIn: 147; trangPdf: 148 };
  nguonHan: 'Q2_HAN_CHUA_DOI_CHIEU_CHUAN_HOA_TUNG_CAP';
  sonToa: SonQ2Han | null;
  huongDoi: SonQ2Han | null;
  phuongTacDong: SonQ2Han | null;
  trangThaiBoiCanh: 'DA_CO_CAP_SON_HUONG' | 'THIEU_SON_HUONG';
  doLaBan: 'CHUA_CO_ORACLE_DO_LA_BAN_Q2';
  duocPhepKetLuanPhuong: false;
  duocKetLuanNgay: false;
}

export function laSonQ2(chuHan: string): chuHan is SonQ2Han {
  return (SON_24_THEO_VONG_Q2 as readonly string[]).includes(chuHan);
}

export function nhomSonQ2(son: string): NhomSonQ2 {
  if (!laSonQ2(son)) throw new RangeError('Sơn không thuộc 24 phương vị Q2');
  if (THIEN_CAN_Q2.has(son)) return 'THIEN_CAN';
  if (DIA_CHI_Q2.has(son)) return 'DIA_CHI';
  if (QUAI_DUY_Q2.has(son)) return 'QUAI_DUY';
  throw new Error('Q2: một sơn nằm ngoài 4 duy + 8 can + 12 chi');
}

/** Index 12 on the original 24-sector ring, not a compass coordinate. */
export function timHuongDoiQ2(son: string): SonQ2Han {
  if (!laSonQ2(son)) throw new RangeError('Sơn không thuộc đồ hình 24 sơn Q2');
  const index = SON_24_THEO_VONG_Q2.indexOf(son);
  return SON_24_THEO_VONG_Q2[(index + 12) % 24]!;
}

/** Context for future Q2/Q3/Q8/Q33 work. Missing orientation never becomes
 * an all-purpose date ban, and site/location is NOT a mountain direction.
 */
export function taoBoiCanhSonHuongQ2(
  input: Readonly<{
    sonToa?: string;
    huongDoi?: string;
    phuongTacDong?: string;
  }>,
): Readonly<BoiCanhKhongGianQ2> {
  for (const candidate of [input.sonToa, input.huongDoi, input.phuongTacDong]) {
    if (candidate !== undefined && !laSonQ2(candidate)) {
      throw new RangeError('Q2 chỉ nhận tên 24 sơn Hán từ bản đồ nguồn');
    }
  }
  const toa = input.sonToa
    ? (input.sonToa as SonQ2Han)
    : input.huongDoi
      ? timHuongDoiQ2(input.huongDoi)
      : null;
  const huong = input.huongDoi ? (input.huongDoi as SonQ2Han) : toa ? timHuongDoiQ2(toa) : null;
  if (toa && huong && timHuongDoiQ2(toa) !== huong) {
    throw new RangeError('Sơn và hướng phải là hai vị trí đối nhau trong đồ hình Q2');
  }
  return {
    phamVi: 'Q2_24_SON_VA_SON_HUONG_DOI_KHONG_LUAN_NGAY',
    nguonViet: { tap: 1, trangIn: 147, trangPdf: 148 },
    nguonHan: 'Q2_HAN_CHUA_DOI_CHIEU_CHUAN_HOA_TUNG_CAP',
    sonToa: toa,
    huongDoi: huong,
    phuongTacDong: (input.phuongTacDong as SonQ2Han | undefined) ?? null,
    trangThaiBoiCanh: toa ? 'DA_CO_CAP_SON_HUONG' : 'THIEU_SON_HUONG',
    doLaBan: 'CHUA_CO_ORACLE_DO_LA_BAN_Q2',
    duocPhepKetLuanPhuong: false,
    duocKetLuanNgay: false,
  };
}

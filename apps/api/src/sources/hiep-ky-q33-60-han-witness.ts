/**
 * Q33 pinned original Hán WYG_032-38b..39b, literally read from
 * source-archive/KR3g0051_032.txt, SHA256 adef32b89b2d117e...
 *
 * A separate ORIGINAL witness. Not derived from Vietnamese transliteration:
 * each triplet is the original visible Hán quote and folio locator. The
 * corresponding test verifies each against exact archive lines and SHA256.
 *
 * Folio/row order differs from Vietnamese printed pp739–740; we compare
 * the *full* (birth-year pair -> kị pair), not array position.
 */
export type FolioBangTuongChuHanQ33 = 'WYG_032-38b' | 'WYG_032-39a' | 'WYG_032-39b';

export interface DongBangHanTuongChuQ33 {
  canChiMenhHan: string;
  canChiKiHan: string;
  folio: FolioBangTuongChuHanQ33;
  trichHan: string;
}

export const BANG_60_TUONG_CHU_HAN_Q33: readonly DongBangHanTuongChuQ33[] = [
  { canChiMenhHan: '甲子', canChiKiHan: '戊午', folio: 'WYG_032-38b', trichHan: '甲子忌戊午' },
  { canChiMenhHan: '乙丑', canChiKiHan: '己未', folio: 'WYG_032-38b', trichHan: '乙丑忌己未' },
  { canChiMenhHan: '丙寅', canChiKiHan: '甲申', folio: 'WYG_032-38b', trichHan: '丙寅忌甲申' },
  { canChiMenhHan: '丁夘', canChiKiHan: '乙酉', folio: 'WYG_032-38b', trichHan: '丁夘忌乙酉' },
  { canChiMenhHan: '戊辰', canChiKiHan: '庚戌', folio: 'WYG_032-38b', trichHan: '戊辰忌庚戌' },
  { canChiMenhHan: '己巳', canChiKiHan: '辛亥', folio: 'WYG_032-38b', trichHan: '己巳忌辛亥' },
  { canChiMenhHan: '庚午', canChiKiHan: '壬子', folio: 'WYG_032-38b', trichHan: '庚午忌壬子' },
  { canChiMenhHan: '辛未', canChiKiHan: '癸丑', folio: 'WYG_032-38b', trichHan: '辛未忌癸丑' },
  { canChiMenhHan: '壬申', canChiKiHan: '丙寅', folio: 'WYG_032-38b', trichHan: '壬申忌丙寅' },
  { canChiMenhHan: '癸酉', canChiKiHan: '丁夘', folio: 'WYG_032-38b', trichHan: '癸酉忌丁夘' },
  { canChiMenhHan: '甲戌', canChiKiHan: '壬辰', folio: 'WYG_032-38b', trichHan: '甲戌忌壬辰' },
  { canChiMenhHan: '乙亥', canChiKiHan: '癸巳', folio: 'WYG_032-38b', trichHan: '乙亥忌癸巳' },
  { canChiMenhHan: '丙子', canChiKiHan: '庚午', folio: 'WYG_032-38b', trichHan: '丙子忌庚午' },
  { canChiMenhHan: '丁丑', canChiKiHan: '辛未', folio: 'WYG_032-38b', trichHan: '丁丑忌辛未' },
  { canChiMenhHan: '戊寅', canChiKiHan: '庚申', folio: 'WYG_032-38b', trichHan: '戊寅忌庚申' },
  { canChiMenhHan: '己夘', canChiKiHan: '辛酉', folio: 'WYG_032-38b', trichHan: '己夘忌辛酉' },
  { canChiMenhHan: '庚辰', canChiKiHan: '甲戌', folio: 'WYG_032-38b', trichHan: '庚辰忌甲戌' },
  { canChiMenhHan: '辛巳', canChiKiHan: '乙亥', folio: 'WYG_032-38b', trichHan: '辛巳忌乙亥' },
  { canChiMenhHan: '壬午', canChiKiHan: '甲子', folio: 'WYG_032-38b', trichHan: '壬午忌甲子' },
  { canChiMenhHan: '癸未', canChiKiHan: '乙丑', folio: 'WYG_032-38b', trichHan: '癸未忌乙丑' },
  { canChiMenhHan: '甲申', canChiKiHan: '戊寅', folio: 'WYG_032-38b', trichHan: '甲申忌戊寅' },
  { canChiMenhHan: '乙酉', canChiKiHan: '己夘', folio: 'WYG_032-38b', trichHan: '乙酉忌己夘' },
  { canChiMenhHan: '丙戌', canChiKiHan: '戊辰', folio: 'WYG_032-38b', trichHan: '丙戌忌戊辰' },
  { canChiMenhHan: '丁亥', canChiKiHan: '己巳', folio: 'WYG_032-38b', trichHan: '丁亥忌己巳' },
  { canChiMenhHan: '戊子', canChiKiHan: '丙午', folio: 'WYG_032-39a', trichHan: '戊子忌丙午' },
  { canChiMenhHan: '己丑', canChiKiHan: '丁未', folio: 'WYG_032-39a', trichHan: '己丑忌丁未' },
  { canChiMenhHan: '庚寅', canChiKiHan: '壬申', folio: 'WYG_032-39a', trichHan: '庚寅忌壬申' },
  { canChiMenhHan: '辛夘', canChiKiHan: '癸酉', folio: 'WYG_032-39a', trichHan: '辛夘忌癸酉' },
  { canChiMenhHan: '壬辰', canChiKiHan: '丙戌', folio: 'WYG_032-39a', trichHan: '壬辰忌丙戌' },
  { canChiMenhHan: '癸巳', canChiKiHan: '丁亥', folio: 'WYG_032-39a', trichHan: '癸巳忌丁亥' },
  { canChiMenhHan: '甲午', canChiKiHan: '戊子', folio: 'WYG_032-39a', trichHan: '甲午忌戊子' },
  { canChiMenhHan: '乙未', canChiKiHan: '己丑', folio: 'WYG_032-39a', trichHan: '乙未忌己丑' },
  { canChiMenhHan: '丙申', canChiKiHan: '甲寅', folio: 'WYG_032-39a', trichHan: '丙申忌甲寅' },
  { canChiMenhHan: '丁酉', canChiKiHan: '乙夘', folio: 'WYG_032-39a', trichHan: '丁酉忌乙夘' },
  { canChiMenhHan: '戊戌', canChiKiHan: '庚辰', folio: 'WYG_032-39a', trichHan: '戊戌忌庚辰' },
  { canChiMenhHan: '己亥', canChiKiHan: '辛巳', folio: 'WYG_032-39a', trichHan: '己亥忌辛巳' },
  { canChiMenhHan: '庚子', canChiKiHan: '壬午', folio: 'WYG_032-39a', trichHan: '庚子忌壬午' },
  { canChiMenhHan: '辛丑', canChiKiHan: '癸未', folio: 'WYG_032-39a', trichHan: '辛丑忌癸未' },
  { canChiMenhHan: '壬寅', canChiKiHan: '丙申', folio: 'WYG_032-39a', trichHan: '壬寅忌丙申' },
  { canChiMenhHan: '癸夘', canChiKiHan: '丁酉', folio: 'WYG_032-39a', trichHan: '癸夘忌丁酉' },
  { canChiMenhHan: '甲辰', canChiKiHan: '壬戌', folio: 'WYG_032-39a', trichHan: '甲辰忌壬戌' },
  { canChiMenhHan: '乙巳', canChiKiHan: '癸亥', folio: 'WYG_032-39a', trichHan: '乙巳忌癸亥' },
  { canChiMenhHan: '丙午', canChiKiHan: '庚子', folio: 'WYG_032-39a', trichHan: '丙午忌庚子' },
  { canChiMenhHan: '丁未', canChiKiHan: '辛丑', folio: 'WYG_032-39a', trichHan: '丁未忌辛丑' },
  { canChiMenhHan: '戊申', canChiKiHan: '庚寅', folio: 'WYG_032-39a', trichHan: '戊申忌庚寅' },
  { canChiMenhHan: '己酉', canChiKiHan: '辛夘', folio: 'WYG_032-39a', trichHan: '己酉忌辛夘' },
  { canChiMenhHan: '庚戌', canChiKiHan: '甲辰', folio: 'WYG_032-39a', trichHan: '庚戌忌甲辰' },
  { canChiMenhHan: '辛亥', canChiKiHan: '乙巳', folio: 'WYG_032-39a', trichHan: '辛亥忌乙巳' },
  { canChiMenhHan: '壬子', canChiKiHan: '甲午', folio: 'WYG_032-39b', trichHan: '壬子忌甲午' },
  { canChiMenhHan: '癸丑', canChiKiHan: '乙未', folio: 'WYG_032-39b', trichHan: '癸丑忌乙未' },
  { canChiMenhHan: '甲寅', canChiKiHan: '戊申', folio: 'WYG_032-39b', trichHan: '甲寅忌戊申' },
  { canChiMenhHan: '乙夘', canChiKiHan: '己酉', folio: 'WYG_032-39b', trichHan: '乙夘忌己酉' },
  { canChiMenhHan: '丙辰', canChiKiHan: '戊戌', folio: 'WYG_032-39b', trichHan: '丙辰忌戊戌' },
  { canChiMenhHan: '丁巳', canChiKiHan: '己亥', folio: 'WYG_032-39b', trichHan: '丁巳忌己亥' },
  { canChiMenhHan: '戊午', canChiKiHan: '丙子', folio: 'WYG_032-39b', trichHan: '戊午忌丙子' },
  { canChiMenhHan: '己未', canChiKiHan: '丁丑', folio: 'WYG_032-39b', trichHan: '己未忌丁丑' },
  { canChiMenhHan: '庚申', canChiKiHan: '壬寅', folio: 'WYG_032-39b', trichHan: '庚申忌壬寅' },
  { canChiMenhHan: '辛酉', canChiKiHan: '癸夘', folio: 'WYG_032-39b', trichHan: '辛酉忌癸夘' },
  { canChiMenhHan: '壬戌', canChiKiHan: '丙辰', folio: 'WYG_032-39b', trichHan: '壬戌忌丙辰' },
  { canChiMenhHan: '癸亥', canChiKiHan: '丁巳', folio: 'WYG_032-39b', trichHan: '癸亥忌丁巳' },
] as const;

/** Only source-script orthography. Q33 has 夘, not an invented new day factor. */
const CAN_VIET_TO_HAN: Readonly<Record<string, string>> = {
  Giáp: '甲',
  Ất: '乙',
  Bính: '丙',
  Đinh: '丁',
  Mậu: '戊',
  Kỷ: '己',
  Canh: '庚',
  Tân: '辛',
  Nhâm: '壬',
  Quý: '癸',
};
const CHI_VIET_TO_HAN: Readonly<Record<string, string>> = {
  Tý: '子',
  Sửu: '丑',
  Dần: '寅',
  Mão: '夘',
  Thìn: '辰',
  Tị: '巳',
  Ngọ: '午',
  Mùi: '未',
  Thân: '申',
  Dậu: '酉',
  Tuất: '戌',
  Hợi: '亥',
};

export function chuyenChuCanChiTuVietSangHanQ33(value: string): string | null {
  if (typeof value !== 'string') return null;
  const words = value.split(' ');
  if (words.length !== 2) return null;
  const can = CAN_VIET_TO_HAN[words[0]!];
  const chi = CHI_VIET_TO_HAN[words[1]!];
  return can && chi ? can + chi : null;
}

export function timDungDongHanTheoCapQ33(
  namSinhCanChiViet: string,
  canChiKiViet: string,
): DongBangHanTuongChuQ33 | null {
  const canChiMenhHan = chuyenChuCanChiTuVietSangHanQ33(namSinhCanChiViet);
  const canChiKiHan = chuyenChuCanChiTuVietSangHanQ33(canChiKiViet);
  if (!canChiMenhHan || !canChiKiHan) return null;
  return (
    BANG_60_TUONG_CHU_HAN_Q33.find(
      (x) => x.canChiMenhHan === canChiMenhHan && x.canChiKiHan === canChiKiHan,
    ) ?? null
  );
}

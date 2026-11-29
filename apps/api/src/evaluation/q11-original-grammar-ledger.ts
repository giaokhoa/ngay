import {
  NGUYEN_VAN_HAN_73_MUC_Q11,
  LOI_KET_CHUNG_HAN_Q11,
} from '../sources/hiep-ky-q11-han-clause-ledger';

/**
 * A LOSSLESS INDEX of source-language constraints in all 73 original Q11
 * Yi/Ji paragraphs. This is NOT a parser that has solved their semantics:
 * even a correct 614-factor lexical match may be part of a conjunction,
 * restricted sub-activity or temporal interval.
 *
 * Markers are sourced from exact WYG text; no translation, astrology
 * folklore, extra vertical or recommendation is invented.
 */
export type LoaiDauHieuNguPhapQ11 =
  | 'TO_HOP_DIEU_KIEN_VOI_NHAU' // 又…與…併者
  | 'GIOI_HAN_CHI_RIENG_VIEC' // 止宜 / 止忌, sometimes prefixed 壬日/卯日
  | 'SAU_THO_VUONG' // 土王用事後
  | 'KHOANG_TIET_KHI' // 霜降後立春前 and similar
  | 'GHI_CHU_CHIEU_Q10' // reference to 鋪註條例 within §2
  | 'KHONG_CO_DONG_NEN_RIENG'
  | 'KHONG_CO_DONG_KI_RIENG';

export type PhiaNguonNguPhapQ11 = 'YI' | 'JI' | 'LOI_KET_CHUNG';

export interface DauHieuNguPhapHanQ11 {
  maMucNguon: string;
  loai: LoaiDauHieuNguPhapQ11;
  phia: PhiaNguonNguPhapQ11;
  chuHanNguon: string;
  /** Exact original character offset, not a date-dependent computed flag. */
  viTri: number;
  phamVi: 'DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA';
}

export interface KiemKeNguPhapGocMucQ11 {
  maMucNguon: string;
  so: number;
  tieuDeHan: string;
  /** True does not imply the source says Yi is impossible. See final note. */
  khongCoDongNenRieng: boolean;
  khongCoDongKiRieng: boolean;
  dauHieu: readonly DauHieuNguPhapHanQ11[];
  daKhoaCuPhapToanMuc: false;
  duocKetLuanNgay: false;
}

interface MauDauHieu {
  loai: LoaiDauHieuNguPhapQ11;
  phia: 'YI' | 'JI';
  pattern: RegExp;
}

const MAU_NGU_PHAP_HAN_Q11: readonly MauDauHieu[] = [
  { loai: 'TO_HOP_DIEU_KIEN_VOI_NHAU', phia: 'YI', pattern: /又[^又]*?併者/g },
  {
    loai: 'GIOI_HAN_CHI_RIENG_VIEC',
    phia: 'YI',
    pattern: /止宜襲爵受封/g,
  },
  {
    loai: 'GIOI_HAN_CHI_RIENG_VIEC',
    phia: 'JI',
    pattern: /(?:壬日|卯日)?止忌(?:開渠|穿井|補垣)/g,
  },
  { loai: 'SAU_THO_VUONG', phia: 'JI', pattern: /土王用事後/g },
  {
    loai: 'KHOANG_TIET_KHI',
    phia: 'YI',
    pattern: /(?:立冬後立春前|霜降後立春前|雨水後立夏前)/g,
  },
  {
    loai: 'GHI_CHU_CHIEU_Q10',
    phia: 'JI',
    pattern: /\(又忌[^)]*見鋪註條例[^)]*\)/g,
  },
];

function dauHieu(
  maMucNguon: string,
  loai: LoaiDauHieuNguPhapQ11,
  phia: PhiaNguonNguPhapQ11,
  chuHanNguon: string,
  viTri: number,
): DauHieuNguPhapHanQ11 {
  return {
    maMucNguon,
    loai,
    phia,
    chuHanNguon,
    viTri,
    phamVi: 'DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA',
  };
}

function indexVanBanHanQ11(
  source: (typeof NGUYEN_VAN_HAN_73_MUC_Q11)[number],
): KiemKeNguPhapGocMucQ11 {
  const result: DauHieuNguPhapHanQ11[] = [];
  for (const { loai, phia, pattern } of MAU_NGU_PHAP_HAN_Q11) {
    const original = phia === 'YI' ? source.nenHan : source.kyHan;
    if (!original) continue;
    for (const match of original.matchAll(pattern)) {
      result.push(dauHieu(source.maMucNguon, loai, phia, match[0], match.index));
    }
  }
  if (source.nenHan === null) {
    const nhomLoiKet: Readonly<Record<number, string>> = {
      30: '遠迴乘船渡水無宜日',
      67: '遠迴乘船渡水無宜日',
      37: '療目針刺無宜日',
      38: '療目針刺無宜日',
      47: '鼓鑄苫蓋無宜日',
      48: '鼓鑄苫蓋無宜日',
    };
    const phrase = nhomLoiKet[source.so];
    if (!phrase) throw new Error('Q11 không có lời kết đối chiếu mục thiếu dòng 宜');
    const offset = LOI_KET_CHUNG_HAN_Q11.indexOf(phrase);
    if (offset < 0) throw new Error('Lời kết nguồn Q11 thiếu cụm 無宜日');
    result.push(
      dauHieu(source.maMucNguon, 'KHONG_CO_DONG_NEN_RIENG', 'LOI_KET_CHUNG', phrase, offset),
    );
  }
  if (source.kyHan === '忌無') {
    result.push(dauHieu(source.maMucNguon, 'KHONG_CO_DONG_KI_RIENG', 'JI', '忌無', 0));
  }
  result.sort((a, b) => a.phia.localeCompare(b.phia) || a.viTri - b.viTri);
  return {
    maMucNguon: source.maMucNguon,
    so: source.so,
    tieuDeHan: source.tieuDeHan,
    khongCoDongNenRieng: source.nenHan === null,
    khongCoDongKiRieng: source.kyHan === '忌無',
    dauHieu: Object.freeze(result),
    daKhoaCuPhapToanMuc: false,
    duocKetLuanNgay: false,
  };
}

/**
 * One source-led structural inventory, including 35 original sections not
 * mapped to legacy verticals. It does NOT assert that this exhausts all
 * syntactic or semantic conditions of the 73 source paragraphs.
 */
export const DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11: readonly KiemKeNguPhapGocMucQ11[] = Object.freeze(
  NGUYEN_VAN_HAN_73_MUC_Q11.map(indexVanBanHanQ11),
);

export function layDauHieuNguPhapHanMucQ11(maMucNguon: string): KiemKeNguPhapGocMucQ11 | null {
  return DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.find((row) => row.maMucNguon === maMucNguon) ?? null;
}

export function canhBaoNguPhapNguonQ11(maMucNguon: string): readonly LoaiDauHieuNguPhapQ11[] {
  return [...new Set(layDauHieuNguPhapHanMucQ11(maMucNguon)?.dauHieu.map((row) => row.loai) ?? [])];
}

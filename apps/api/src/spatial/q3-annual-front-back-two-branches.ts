import { nhomSonQ2, SON_24_THEO_VONG_Q2, type SonQ2Han } from './q2-24-mountain-context';
import { timCungQ2TheoSon, type CungQ2Han } from './q2-24-mountain-palaces';
import { laChiNamQ3Han, type ChiNamQ3Han } from './q3-annual-thai-tue-sue-pha';

/**
 * Q3 歲前二辰 / 歲後二辰 annual SPATIAL evidence, not day factors.
 * Q3 喪門 WYG_003-28b, 太隂 WYG_003-29b..30b, 弔客 WYG_003-30b.
 * T1 Vietnamese PDF p249/p250 (printed 243/244).
 * Q3 太隂 is NOT the same Tai Yin used by 四利三元: "同名不同位".
 */
export const CHI_12_THEO_VONG_Q3 = SON_24_THEO_VONG_Q2.filter(
  (son) => nhomSonQ2(son) === 'DIA_CHI',
) as readonly ChiNamQ3Han[];

export interface ChungCuQ3TangMonThaiAmDieuKhach {
  phamVi: 'Q3_NIEN_THAN_TRUOC_SAU_2_CHI_KHONG_PHAI_NGAY';
  nguonHan: {
    file: 'KR3g0051_003.txt';
    sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';
    trang: readonly ['WYG_003-28b', 'WYG_003-29b', 'WYG_003-30a', 'WYG_003-30b'];
  };
  nguonViet: { tap: 1; trangIn: readonly [243, 244]; trangPdf: readonly [249, 250] };
  chiNamHan: ChiNamQ3Han;
  tangMonHan: ChiNamQ3Han;
  thaiAmHan: ChiNamQ3Han;
  dieuKhachHan: ChiNamQ3Han;
  cungTangMonHan: CungQ2Han;
  cungThaiAmDieuKhachHan: CungQ2Han;
  sonTacDongHan: SonQ2Han | null;
  quanHeNguon:
    | 'CHUA_CO_SON_TAC_DONG'
    | 'TRUNG_O_TANG_MON'
    | 'TRUNG_O_THAI_AM_DIEU_KHACH'
    | 'KHONG_TRUNG_HAI_O_NGUON_Q3_DA_DOI_CHIEU';
  lopThaiAm: 'Q3_THAI_AM_HAU_2_CHI_KHAC_FOUR_LI_THREE_YUAN';
  dauVetNam: 'CHI_NAM_DUOC_CAP_DOC_LAP_CHUA_XAC_MINH_RANH_GIAO_NAM';
  duocPhepKetLuanPhuongTotXau: false;
  duocKetLuanNgay: false;
}

/**
 * The book has two opposite concepts of "Tai Yin". Preserve ONLY the Q3
 * annual 2-branch-behind version; no Q8/三元 ambiguity is resolved here.
 *
 * Returns exact sector-identity evidence. It never decides whether a
 * particular project, journey, visit or date is permitted or prohibited.
 */
export function doiChieuTangMonThaiAmDieuKhachQ3(
  chiNam: string,
  sonTacDong?: string,
): Readonly<ChungCuQ3TangMonThaiAmDieuKhach> {
  if (!laChiNamQ3Han(chiNam)) {
    throw new RangeError('Q3 chỉ nhận đúng địa chi năm Hán đã xác minh');
  }
  if (sonTacDong !== undefined) {
    nhomSonQ2(sonTacDong);
  }
  if (
    CHI_12_THEO_VONG_Q3.length !== 12 ||
    new Set(CHI_12_THEO_VONG_Q3).size !== 12 ||
    !CHI_12_THEO_VONG_Q3.every(laChiNamQ3Han)
  ) {
    throw new Error('Bản đồ Q2 không cho đủ vòng 12 địa chi của nguồn Q3');
  }
  const n = CHI_12_THEO_VONG_Q3.indexOf(chiNam);
  if (n < 0) throw new Error('Chi năm biến mất khỏi đồ hình Q3');
  const tangMon = CHI_12_THEO_VONG_Q3[(n + 2) % 12]!;
  const thaiAm = CHI_12_THEO_VONG_Q3[(n + 10) % 12]!;
  const target = (sonTacDong as SonQ2Han | undefined) ?? null;

  return {
    phamVi: 'Q3_NIEN_THAN_TRUOC_SAU_2_CHI_KHONG_PHAI_NGAY',
    nguonHan: {
      file: 'KR3g0051_003.txt',
      sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616',
      trang: ['WYG_003-28b', 'WYG_003-29b', 'WYG_003-30a', 'WYG_003-30b'],
    },
    nguonViet: { tap: 1, trangIn: [243, 244], trangPdf: [249, 250] },
    chiNamHan: chiNam,
    tangMonHan: tangMon,
    thaiAmHan: thaiAm,
    dieuKhachHan: thaiAm,
    cungTangMonHan: timCungQ2TheoSon(tangMon).cungHan,
    cungThaiAmDieuKhachHan: timCungQ2TheoSon(thaiAm).cungHan,
    sonTacDongHan: target,
    quanHeNguon:
      target === null
        ? 'CHUA_CO_SON_TAC_DONG'
        : target === tangMon
          ? 'TRUNG_O_TANG_MON'
          : target === thaiAm
            ? 'TRUNG_O_THAI_AM_DIEU_KHACH'
            : 'KHONG_TRUNG_HAI_O_NGUON_Q3_DA_DOI_CHIEU',
    lopThaiAm: 'Q3_THAI_AM_HAU_2_CHI_KHAC_FOUR_LI_THREE_YUAN',
    dauVetNam: 'CHI_NAM_DUOC_CAP_DOC_LAP_CHUA_XAC_MINH_RANH_GIAO_NAM',
    duocPhepKetLuanPhuongTotXau: false,
    duocKetLuanNgay: false,
  };
}

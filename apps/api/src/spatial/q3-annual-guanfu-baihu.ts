import { nhomSonQ2, type SonQ2Han } from './q2-24-mountain-context';
import { timCungQ2TheoSon, type CungQ2Han } from './q2-24-mountain-palaces';
import { laChiNamQ3Han, type ChiNamQ3Han } from './q3-annual-thai-tue-sue-pha';
import { CHI_12_THEO_VONG_Q3 } from './q3-annual-front-back-two-branches';

/**
 * Q3 官符/畜官 and 白虎 are ANNUAL SPATIAL spirits (歲前四辰 / 歲後四辰).
 * Hán WYG_003-33b..35b, Việt T1 printed 250–253 / PDF 257–260.
 *
 * Same source position can have DIFFERENT activity scope: 畜官 concerns
 * livestock structures, 官符 construction/litigation. A matched position
 * is never a general-purpose forbidden day or compass-direction verdict.
 */
export interface ChungCuQuanPhuSucQuanBachHoQ3 {
  phamVi: 'Q3_NIEN_THAN_TRUOC_SAU_4_CHI_KHONG_PHAI_NGAY';
  nguonHan: {
    file: 'KR3g0051_003.txt';
    sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';
    trang: readonly ['WYG_003-33b', 'WYG_003-34a', 'WYG_003-35b'];
  };
  nguonViet: {
    tap: 1;
    trangIn: readonly [250, 251, 252, 253];
    trangPdf: readonly [257, 258, 259, 260];
  };
  chiNamHan: ChiNamQ3Han;
  sonQuanPhuHan: ChiNamQ3Han;
  sonSucQuanHan: ChiNamQ3Han;
  sonBachHoHan: ChiNamQ3Han;
  cungQuanPhuSucQuanHan: CungQ2Han;
  cungBachHoHan: CungQ2Han;
  sonTacDongHan: SonQ2Han | null;
  quanHeNguon:
    | 'CHUA_CO_SON_TAC_DONG'
    | 'TRUNG_O_QUAN_PHU_SUC_QUAN'
    | 'TRUNG_O_BACH_HO'
    | 'KHONG_TRUNG_HAI_O_NGUON_Q3_DA_DOI_CHIEU';
  /** Source witness attests different job scopes, not a per-day Ji decision. */
  phanBietCungO: 'Q3_QUAN_PHU_HANH_CHINH_SUC_QUAN_GIA_SUC_CUNG_O_KHAC_VIEC';
  khongTrungMaYeuToNgay: 'KHONG_NHAP_Q4_QUAN_PHU_HOAC_BACH_HO_NGAY';
  dauVetNam: 'CHI_NAM_DUOC_CAP_DOC_LAP_CHUA_XAC_MINH_RANH_GIAO_NAM';
  duocPhepKetLuanPhuongTotXau: false;
  duocKetLuanNgay: false;
}

/** Compare exact annual branch positions only; never infer GPS or calendar-year boundaries. */
export function doiChieuQuanPhuSucQuanBachHoQ3(
  chiNam: string,
  sonTacDong?: string,
): Readonly<ChungCuQuanPhuSucQuanBachHoQ3> {
  if (!laChiNamQ3Han(chiNam)) {
    throw new RangeError('Q3 Quan Phù/Bạch Hổ cần đúng Địa chi năm Hán');
  }
  if (sonTacDong !== undefined) {
    nhomSonQ2(sonTacDong);
  }
  if (
    CHI_12_THEO_VONG_Q3.length !== 12 ||
    new Set(CHI_12_THEO_VONG_Q3).size !== 12 ||
    !CHI_12_THEO_VONG_Q3.every(laChiNamQ3Han)
  ) {
    throw new Error('Đồ hình Q2 chưa cho đủ 12 Địa chi để tra Q3');
  }
  const index = CHI_12_THEO_VONG_Q3.indexOf(chiNam);
  if (index < 0) throw new Error('Chi năm không tồn tại trong đồ hình Q3');
  const quanPhu = CHI_12_THEO_VONG_Q3[(index + 4) % 12]!;
  const bachHo = CHI_12_THEO_VONG_Q3[(index + 8) % 12]!;
  const target = (sonTacDong as SonQ2Han | undefined) ?? null;

  return {
    phamVi: 'Q3_NIEN_THAN_TRUOC_SAU_4_CHI_KHONG_PHAI_NGAY',
    nguonHan: {
      file: 'KR3g0051_003.txt',
      sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616',
      trang: ['WYG_003-33b', 'WYG_003-34a', 'WYG_003-35b'],
    },
    nguonViet: {
      tap: 1,
      trangIn: [250, 251, 252, 253],
      trangPdf: [257, 258, 259, 260],
    },
    chiNamHan: chiNam,
    sonQuanPhuHan: quanPhu,
    sonSucQuanHan: quanPhu,
    sonBachHoHan: bachHo,
    cungQuanPhuSucQuanHan: timCungQ2TheoSon(quanPhu).cungHan,
    cungBachHoHan: timCungQ2TheoSon(bachHo).cungHan,
    sonTacDongHan: target,
    quanHeNguon:
      target === null
        ? 'CHUA_CO_SON_TAC_DONG'
        : target === quanPhu
          ? 'TRUNG_O_QUAN_PHU_SUC_QUAN'
          : target === bachHo
            ? 'TRUNG_O_BACH_HO'
            : 'KHONG_TRUNG_HAI_O_NGUON_Q3_DA_DOI_CHIEU',
    phanBietCungO: 'Q3_QUAN_PHU_HANH_CHINH_SUC_QUAN_GIA_SUC_CUNG_O_KHAC_VIEC',
    khongTrungMaYeuToNgay: 'KHONG_NHAP_Q4_QUAN_PHU_HOAC_BACH_HO_NGAY',
    dauVetNam: 'CHI_NAM_DUOC_CAP_DOC_LAP_CHUA_XAC_MINH_RANH_GIAO_NAM',
    duocPhepKetLuanPhuongTotXau: false,
    duocKetLuanNgay: false,
  };
}

import { nhomSonQ2, timHuongDoiQ2, type SonQ2Han } from './q2-24-mountain-context';
import { timCungQ2TheoSon, type CungQ2Han } from './q2-24-mountain-palaces';
import {
  doiChieuThaiTueTuePhaQ3,
  laChiNamQ3Han,
  type ChiNamQ3Han,
} from './q3-annual-thai-tue-sue-pha';
import { doiChieuTangMonThaiAmDieuKhachQ3 } from './q3-annual-front-back-two-branches';
import { doiChieuQuanPhuSucQuanBachHoQ3 } from './q3-annual-guanfu-baihu';

/**
 * Q3 黃幡 (Kanripo escape 黄&KR1814;) / 豹尾 are ANNUAL SPATIAL positions
 * that the book EXPLICITLY says are co-located with other annual spirits:
 * "然則黄&KR1814;豹尾二神固虛設也".
 * Hán WYG_003-36b/37b/38a, Việt T1 printed p254–256 / PDF p261–263.
 *
 * Important dual-witness glyph discrepancy:
 * Hán 豹尾 (bao wei) ≠ printed Vietnamese heading "CẨU VĨ".
 * The Han WYG_003-38a recap also writes 寅申己亥 (己 ≠ 巳);
 * the primary table WYG_003-36b instead has the right year-branch group
 * separately as 巳酉丑 and 寅午戌 etc. Preserve the discrepancy, do not
 * rewrite either witness or claim a correct translation.
 */
const HOANG_PHAN_THEO_TAM_HOP_Q3 = [
  { chiNam: ['寅', '午', '戌'], sonHoangPhan: '戌', nhom: 'TAM_HOP_HOA' },
  { chiNam: ['申', '子', '辰'], sonHoangPhan: '辰', nhom: 'TAM_HOP_THUY' },
  { chiNam: ['亥', '卯', '未'], sonHoangPhan: '未', nhom: 'TAM_HOP_MOC' },
  { chiNam: ['巳', '酉', '丑'], sonHoangPhan: '丑', nhom: 'TAM_HOP_KIM' },
] as const satisfies readonly {
  chiNam: readonly ChiNamQ3Han[];
  sonHoangPhan: ChiNamQ3Han;
  nhom: string;
}[];

type NhomNamCoViTriTrung = 'NAM_TU_TRONG_Q3' | 'NAM_TU_MANH_Q3' | 'NAM_TU_QUY_Q3';
type DongViHoangPhan = 'Q3_QUAN_PHU' | 'Q3_BACH_HO' | 'Q3_THAI_TUE';
type DongViBaoWei = 'Q3_DIEU_KHACH' | 'Q3_TANG_MON' | 'Q3_TUE_PHA';

export interface ChungCuHoangPhanBaoViQ3 {
  phamVi: 'Q3_NIEN_THAN_HOANG_PHAN_BAO_VI_DONG_VI_KHONG_DEM_LAP';
  nguonHan: {
    file: 'KR3g0051_003.txt';
    sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616';
    trang: readonly ['WYG_003-36b', 'WYG_003-37b', 'WYG_003-38a'];
    tenHan: '黄&KR1814;/豹尾';
  };
  nguonViet: {
    tap: 1;
    trangIn: readonly [254, 255, 256];
    trangPdf: readonly [261, 262, 263];
    tenVietTrongBan: 'HOÀNG PHAN / CẨU VĨ';
  };
  saiKhacChungBan: readonly [
    'HAN_BAO_WEI_豹尾_VIET_CAU_VI_CHUA_HIEU_DINH',
    'HAN_WYG_003_38A_GHI_寅申己亥_KHONG_DOI_THANH_寅申巳亥',
  ];
  chiNamHan: ChiNamQ3Han;
  sonHoangPhanHan: ChiNamQ3Han;
  sonBaoWeiHan: ChiNamQ3Han;
  cungHoangPhanHan: CungQ2Han;
  cungBaoWeiHan: CungQ2Han;
  sonTacDongHan: SonQ2Han | null;
  quanHeNguon:
    | 'CHUA_CO_SON_TAC_DONG'
    | 'TRUNG_O_HOANG_PHAN'
    | 'TRUNG_O_BAO_WEI'
    | 'KHONG_TRUNG_HAI_O_Q3_DA_DOI_CHIEU';
  nhomNamTrungViTri: NhomNamCoViTriTrung;
  hoangPhanTrungNguonQ3: DongViHoangPhan;
  baoWeiTrungNguonQ3: DongViBaoWei;
  khongDuocDemHaiLan: true;
  duocPhepKetLuanPhuongTotXau: false;
  duocKetLuanNgay: false;
}

function phanLoaiNhomNamQ3(chiNam: ChiNamQ3Han): Readonly<{
  nhom: NhomNamCoViTriTrung;
  aliasHuang: DongViHoangPhan;
  aliasBao: DongViBaoWei;
}> {
  if (['子', '午', '卯', '酉'].includes(chiNam)) {
    return { nhom: 'NAM_TU_TRONG_Q3', aliasHuang: 'Q3_QUAN_PHU', aliasBao: 'Q3_DIEU_KHACH' };
  }
  if (['寅', '申', '巳', '亥'].includes(chiNam)) {
    return { nhom: 'NAM_TU_MANH_Q3', aliasHuang: 'Q3_BACH_HO', aliasBao: 'Q3_TANG_MON' };
  }
  return { nhom: 'NAM_TU_QUY_Q3', aliasHuang: 'Q3_THAI_TUE', aliasBao: 'Q3_TUE_PHA' };
}

/** Position-only; the book states these duplicate already inventoried Q3 spirits. */
export function doiChieuHoangPhanBaoViQ3(
  chiNam: string,
  sonTacDong?: string,
): Readonly<ChungCuHoangPhanBaoViQ3> {
  if (!laChiNamQ3Han(chiNam)) {
    throw new RangeError('Hoàng Phan/豹尾 Q3 cần đúng địa chi năm Hán nguồn');
  }
  if (sonTacDong !== undefined) nhomSonQ2(sonTacDong);

  const matched = HOANG_PHAN_THEO_TAM_HOP_Q3.filter((row) =>
    (row.chiNam as readonly string[]).includes(chiNam),
  );
  if (
    matched.length !== 1 ||
    HOANG_PHAN_THEO_TAM_HOP_Q3.flatMap((row) => row.chiNam).length !== 12
  ) {
    throw new Error('Q3: bảng tam hợp niên thần không có đúng một nhóm cho mỗi chi năm');
  }
  const hoangPhan = matched[0]!.sonHoangPhan;
  const baoWei = timHuongDoiQ2(hoangPhan);
  if (!laChiNamQ3Han(baoWei)) throw new Error('Q3: vị trí 豹尾 phải nằm trong 12 chi');
  const nhom = phanLoaiNhomNamQ3(chiNam);

  // Three source-collisions, expressly described at WYG_003-38a.
  const prevTaiTue = doiChieuThaiTueTuePhaQ3(chiNam);
  const prevTangMon = doiChieuTangMonThaiAmDieuKhachQ3(chiNam);
  const prevQuanPhu = doiChieuQuanPhuSucQuanBachHoQ3(chiNam);
  const expectedHuang =
    nhom.aliasHuang === 'Q3_QUAN_PHU'
      ? prevQuanPhu.sonQuanPhuHan
      : nhom.aliasHuang === 'Q3_BACH_HO'
        ? prevQuanPhu.sonBachHoHan
        : prevTaiTue.sonThaiTueHan;
  const expectedBao =
    nhom.aliasBao === 'Q3_DIEU_KHACH'
      ? prevTangMon.dieuKhachHan
      : nhom.aliasBao === 'Q3_TANG_MON'
        ? prevTangMon.tangMonHan
        : prevTaiTue.sonTuePhaHan;
  if (hoangPhan !== expectedHuang || baoWei !== expectedBao) {
    throw new Error('Q3 Hoàng Phan/豹尾 không khớp các niên thần đồng vị đã chứng thực');
  }
  const target = (sonTacDong as SonQ2Han | undefined) ?? null;
  return {
    phamVi: 'Q3_NIEN_THAN_HOANG_PHAN_BAO_VI_DONG_VI_KHONG_DEM_LAP',
    nguonHan: {
      file: 'KR3g0051_003.txt',
      sourceSha256: '44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616',
      trang: ['WYG_003-36b', 'WYG_003-37b', 'WYG_003-38a'],
      tenHan: '黄&KR1814;/豹尾',
    },
    nguonViet: {
      tap: 1,
      trangIn: [254, 255, 256],
      trangPdf: [261, 262, 263],
      tenVietTrongBan: 'HOÀNG PHAN / CẨU VĨ',
    },
    saiKhacChungBan: [
      'HAN_BAO_WEI_豹尾_VIET_CAU_VI_CHUA_HIEU_DINH',
      'HAN_WYG_003_38A_GHI_寅申己亥_KHONG_DOI_THANH_寅申巳亥',
    ],
    chiNamHan: chiNam,
    sonHoangPhanHan: hoangPhan,
    sonBaoWeiHan: baoWei,
    cungHoangPhanHan: timCungQ2TheoSon(hoangPhan).cungHan,
    cungBaoWeiHan: timCungQ2TheoSon(baoWei).cungHan,
    sonTacDongHan: target,
    quanHeNguon:
      target === null
        ? 'CHUA_CO_SON_TAC_DONG'
        : target === hoangPhan
          ? 'TRUNG_O_HOANG_PHAN'
          : target === baoWei
            ? 'TRUNG_O_BAO_WEI'
            : 'KHONG_TRUNG_HAI_O_Q3_DA_DOI_CHIEU',
    nhomNamTrungViTri: nhom.nhom,
    hoangPhanTrungNguonQ3: nhom.aliasHuang,
    baoWeiTrungNguonQ3: nhom.aliasBao,
    khongDuocDemHaiLan: true,
    duocPhepKetLuanPhuongTotXau: false,
    duocKetLuanNgay: false,
  };
}

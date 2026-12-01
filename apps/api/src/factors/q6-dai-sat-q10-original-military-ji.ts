import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Original 大煞 monthly Ji, with STRICT Q10 exception distinct from 兵禁:
 * 德合 coincidence DOES NOT waive Ji, 赦願 cannot coincide with 大煞.
 * Q10 explicitly removes older nonmilitary Ji (進人口/納財/豎柱上梁).
 * This only resolves THREE ORIGINAL Q11 military Ji source predicates.
 */
export const NGUON_DAI_SAT_Q6_Q10 = {
  ma: 'Q6:大煞',
  tenHan: '大煞',
  khongPhai: ['兵禁', '兵吉', '兵福', '兵寶'],
  hanQ6: {
    tep: 'KR3g0051_006.txt',
    sha256: 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a',
    revision: KANRIPO_KR3G0051_REVISION,
    folio: 'WYG_006-61b..62a',
    bang: '李鼎祚曰大煞者正月在戌二月在巳三月在午四月在未五月在寅六月在夘七月在辰八月在亥九月在子十月在丑十一月在申十二月在酉',
    loiCu: '神樞經曰大煞者月中亷察也所值之日忌出軍征討嫁娶納財豎柱上樑移徙置室',
  },
  banVietQ6: { tap: 1, quyen: 6, trangIn: [545, 546], trangPdf: [552, 553] },
  hanQ10: {
    tep: 'KR3g0051_010.txt',
    sha256: '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    revision: KANRIPO_KR3G0051_REVISION,
    folio: 'WYG_010-62b..63a',
    phamVi: '大煞忌安撫邊境選將訓兵出師',
    gapDucHop: '與德合併猶忌',
    khongTheDongHoiXaNguyen: '(赦願不得/與大煞併)',
    chinhTacGiaXoaLoiCu: '按舊本並忌進人口納財豎柱上梁其義不倫故刪',
  },
  banVietQ10: { tap: 1, quyen: 10, trangIn: 821, trangPdf: 828 },
  baMucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
  khongGopQuyTacBinhCam: 'Q10_DAI_SAT_XA_NGUYEN_KHONG_DONG_HOI_KHAC_BINH_CAM',
  duocPhepHoaGiaiKyDaiSatBoiDucHop: false,
  duocKetLuanNgay: false,
} as const;

/** 十二節月 from independent original Li Dingzuo table, not modern days. */
const DAI_SAT_THEO_CHI_THANG: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.TUAT,
  [DiaChi.MAO]: DiaChi.TI,
  [DiaChi.THIN]: DiaChi.NGO,
  [DiaChi.TI]: DiaChi.MUI,
  [DiaChi.NGO]: DiaChi.DAN,
  [DiaChi.MUI]: DiaChi.MAO,
  [DiaChi.THAN]: DiaChi.THIN,
  [DiaChi.DAU]: DiaChi.HOI,
  [DiaChi.TUAT]: DiaChi.TY,
  [DiaChi.HOI]: DiaChi.SUU,
  [DiaChi.TY]: DiaChi.THAN,
  [DiaChi.SUU]: DiaChi.DAU,
};

export interface ChungCuDaiSatQ6Q10 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiDaiSat: DiaChi | null;
  nguonQ10:
    | 'DAI_SAT_GAP_DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_THE_DONG_HOI'
    | 'KHONG_CO_DAI_SAT'
    | 'CHUA_DU_CHUNG_CU';
  nguon: readonly ThamChieuNguon[];
  duocPhepHoaGiaiKyDaiSatBoiDucHop: false;
  duocKetLuanNgay: false;
}

export function kiemTraNguonDaiSatQ6Q10(
  src: typeof NGUON_DAI_SAT_Q6_Q10 = NGUON_DAI_SAT_Q6_Q10,
): void {
  const q6 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 6),
    q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const months: readonly DiaChi[] = [
    DiaChi.DAN,
    DiaChi.MAO,
    DiaChi.THIN,
    DiaChi.TI,
    DiaChi.NGO,
    DiaChi.MUI,
    DiaChi.THAN,
    DiaChi.DAU,
    DiaChi.TUAT,
    DiaChi.HOI,
    DiaChi.TY,
    DiaChi.SUU,
  ];
  const expected: readonly DiaChi[] = [
    DiaChi.TUAT,
    DiaChi.TI,
    DiaChi.NGO,
    DiaChi.MUI,
    DiaChi.DAN,
    DiaChi.MAO,
    DiaChi.THIN,
    DiaChi.HOI,
    DiaChi.TY,
    DiaChi.SUU,
    DiaChi.THAN,
    DiaChi.DAU,
  ];
  if (
    !q6 ||
    !q10 ||
    q6.tep !== src.hanQ6.tep ||
    q6.sha256 !== src.hanQ6.sha256 ||
    q6.revision !== src.hanQ6.revision ||
    q10.tep !== src.hanQ10.tep ||
    q10.sha256 !== src.hanQ10.sha256 ||
    q10.revision !== src.hanQ10.revision ||
    src.ma !== 'Q6:大煞' ||
    src.tenHan !== '大煞' ||
    src.khongPhai.join(',') !== '兵禁,兵吉,兵福,兵寶' ||
    src.hanQ6.folio !== 'WYG_006-61b..62a' ||
    src.hanQ6.bang !==
      '李鼎祚曰大煞者正月在戌二月在巳三月在午四月在未五月在寅六月在夘七月在辰八月在亥九月在子十月在丑十一月在申十二月在酉' ||
    src.hanQ6.loiCu !== '神樞經曰大煞者月中亷察也所值之日忌出軍征討嫁娶納財豎柱上樑移徙置室' ||
    src.banVietQ6.trangIn.join(',') !== '545,546' ||
    src.banVietQ6.trangPdf.join(',') !== '552,553' ||
    src.hanQ10.folio !== 'WYG_010-62b..63a' ||
    src.hanQ10.phamVi !== '大煞忌安撫邊境選將訓兵出師' ||
    src.hanQ10.gapDucHop !== '與德合併猶忌' ||
    src.hanQ10.khongTheDongHoiXaNguyen !== '(赦願不得/與大煞併)' ||
    src.hanQ10.chinhTacGiaXoaLoiCu !== '按舊本並忌進人口納財豎柱上梁其義不倫故刪' ||
    src.banVietQ10.trangIn !== 821 ||
    src.banVietQ10.trangPdf !== 828 ||
    src.baMucQ11.join(',') !== 'Q11:SECTION_20,Q11:SECTION_21,Q11:SECTION_22' ||
    src.khongGopQuyTacBinhCam !== 'Q10_DAI_SAT_XA_NGUYEN_KHONG_DONG_HOI_KHAC_BINH_CAM' ||
    src.duocPhepHoaGiaiKyDaiSatBoiDucHop !== false ||
    src.duocKetLuanNgay !== false ||
    Object.keys(DAI_SAT_THEO_CHI_THANG).length !== 12 ||
    months.some((m, i) => DAI_SAT_THEO_CHI_THANG[m] !== expected[i])
  )
    throw new Error('Q6/Q10 大煞: sai nguồn/12 tháng/Kị/quy tắc Đức Hợp/Xá Nguyện đã hiệu đính');
}

export function doiChieuDaiSatNguonQ6Q10(
  chiThang: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  daKhoaKhongDoiChiThangTrongNgay: boolean | undefined,
): Readonly<ChungCuDaiSatQ6Q10> {
  kiemTraNguonDaiSatQ6Q10();
  const nguon: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 6,
      trang: 545,
      muc: 'Đại Sát',
      tenGoc: '大煞',
      daXacMinh: true,
      ghiChu:
        'Việt I in545–546/PDF552–553: Lí Đỉnh Tộ mười hai Chi theo tháng; trích Thần Khu có lời Kị cũ rộng hơn Q10.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 6,
      muc: '大煞',
      tenGoc: '大煞',
      daXacMinh: true,
      ghiChu: 'Pin WYG_006-61b..62a: 正月在戌...十二月在酉; trích Thần樞經 là bản cũ.',
    },
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 10,
      trang: 821,
      muc: 'Đại Sát',
      tenGoc: '大煞',
      daXacMinh: true,
      ghiChu:
        'Việt I in821/PDF828: chỉ ba việc quân sự; Đức Hợp vẫn Kị; Xá/Nguyện không thể cùng Đại Sát; bỏ Kị cũ Nạp tiền, Dựng cột, Lên xà...',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 10,
      muc: '大煞',
      tenGoc: '大煞',
      daXacMinh: true,
      ghiChu:
        'Pin WYG_010-62b..63a: 與德合併猶忌(赦願不得與大煞併); 舊本并忌進人口納財豎柱上梁故刪. Không gộp 兵禁.',
    },
  ];
  if (daKhoaKhongDoiChiThangTrongNgay !== true || chiThang === undefined || chiNgay === undefined)
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      chiDaiSat: null,
      nguonQ10: 'CHUA_DU_CHUNG_CU',
      nguon,
      duocPhepHoaGiaiKyDaiSatBoiDucHop: false,
      duocKetLuanNgay: false,
    };
  if (!DIA_CHI_THEO_THU_TU.includes(chiThang) || !DIA_CHI_THEO_THU_TU.includes(chiNgay))
    throw new Error('Q6/Q10 大煞: Chi ngày/tháng không hợp lệ');
  const chiDaiSat = DAI_SAT_THEO_CHI_THANG[chiThang];
  const found = chiNgay === chiDaiSat;
  return {
    ketQuaDieuKien: found ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiDaiSat,
    nguonQ10: found
      ? 'DAI_SAT_GAP_DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_THE_DONG_HOI'
      : 'KHONG_CO_DAI_SAT',
    nguon,
    duocPhepHoaGiaiKyDaiSatBoiDucHop: false,
    duocKetLuanNgay: false,
  };
}

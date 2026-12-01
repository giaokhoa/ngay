import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Q6 original 兵禁: first solar month 寅, reverse on the SIX yang branches.
 * Q10 WYG_010-62b: even when 德合赦願 co-occur, the military Ji is NOT waived.
 * This proves an individual Q11 original Ji and a SCOPED non-waiver clause,
 * never an entire Qi/Ji balance, selection, or hour verdict.
 */
export const NGUON_BINH_CAM_Q6_Q10 = {
  ma: 'Q6:兵禁',
  tenHan: '兵禁',
  khongPhai: ['兵吉', '兵福', '兵寶'],
  hanQ6: {
    tep: 'KR3g0051_006.txt',
    sha256: 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a',
    revision: KANRIPO_KR3G0051_REVISION,
    folio: 'WYG_006-52b..53a',
    ky: '總要歴曰兵禁者用兵凶辰也其日忌出師振旅閱武教戰',
    quyTacThang: '歴例曰兵禁者正月起寅逆行六陽辰',
  },
  banVietQ6: { tap: 1, quyen: 6, trangIn: [534, 535], trangPdf: [541, 542] },
  hanQ10: {
    tep: 'KR3g0051_010.txt',
    sha256: '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    revision: KANRIPO_KR3G0051_REVISION,
    folio: 'WYG_010-62b',
    loaiKy: '兵禁忌安撫邊境選將訓兵出師',
    khongHoaGiai: '與德合赦願併猶忌',
    lyDo: '按兵禁取逆義故忌軍事雖與德合赦願併無解於其逆也故猶忌大煞倣此',
  },
  banVietQ10: { tap: 1, quyen: 10, trangIn: 821, trangPdf: 828 },
  baMucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
  khongDongNhatNgoaiLeDaiSat: 'Q10_DAI_SAT_CO_NGOAI_LE_KHAC_XA_NGUYEN_KHONG_GOP_DUOC',
  duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen: false,
  duocKetLuanNgay: false,
} as const;

/** An independent 12-month month→DAY BRANCH list.
 * 1 正月寅; each successive lunar-NAMED solar month goes two Yang-branch
 * positions backwards: 寅→子→戌→申→午→辰, repeated a second time.
 */
const BINH_CAM_THEO_CHI_THANG: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.DAN,
  [DiaChi.MAO]: DiaChi.TY,
  [DiaChi.THIN]: DiaChi.TUAT,
  [DiaChi.TI]: DiaChi.THAN,
  [DiaChi.NGO]: DiaChi.NGO,
  [DiaChi.MUI]: DiaChi.THIN,
  [DiaChi.THAN]: DiaChi.DAN,
  [DiaChi.DAU]: DiaChi.TY,
  [DiaChi.TUAT]: DiaChi.TUAT,
  [DiaChi.HOI]: DiaChi.THAN,
  [DiaChi.TY]: DiaChi.NGO,
  [DiaChi.SUU]: DiaChi.THIN,
};

export interface ChungCuBinhCamQ6Q10 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  chiBinhCam: DiaChi | null;
  /** THIS IS A PROHIBITION of cancellation, not a final original-book date verdict. */
  ngoaiLeQ10:
    'CHI_NGUON_BINH_CAM_DUC_HOP_XA_NGUYEN_VAN_KY' | 'KHONG_CO_BINH_CAM' | 'CHUA_DU_CHUNG_CU';
  nguon: readonly ThamChieuNguon[];
  duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen: false;
  duocKetLuanNgay: false;
}

export function kiemTraNguonBinhCamQ6Q10(
  src: typeof NGUON_BINH_CAM_Q6_Q10 = NGUON_BINH_CAM_Q6_Q10,
): void {
  const q6 = HAN_CORPUS_MANIFEST.find((r) => r.quyen === 6),
    q10 = HAN_CORPUS_MANIFEST.find((r) => r.quyen === 10);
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
    DiaChi.DAN,
    DiaChi.TY,
    DiaChi.TUAT,
    DiaChi.THAN,
    DiaChi.NGO,
    DiaChi.THIN,
    DiaChi.DAN,
    DiaChi.TY,
    DiaChi.TUAT,
    DiaChi.THAN,
    DiaChi.NGO,
    DiaChi.THIN,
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
    src.ma !== 'Q6:兵禁' ||
    src.tenHan !== '兵禁' ||
    src.khongPhai.join(',') !== '兵吉,兵福,兵寶' ||
    src.hanQ6.folio !== 'WYG_006-52b..53a' ||
    src.hanQ6.ky !== '總要歴曰兵禁者用兵凶辰也其日忌出師振旅閱武教戰' ||
    src.hanQ6.quyTacThang !== '歴例曰兵禁者正月起寅逆行六陽辰' ||
    src.banVietQ6.trangIn.join(',') !== '534,535' ||
    src.banVietQ6.trangPdf.join(',') !== '541,542' ||
    src.hanQ10.folio !== 'WYG_010-62b' ||
    src.hanQ10.loaiKy !== '兵禁忌安撫邊境選將訓兵出師' ||
    src.hanQ10.khongHoaGiai !== '與德合赦願併猶忌' ||
    src.hanQ10.lyDo !== '按兵禁取逆義故忌軍事雖與德合赦願併無解於其逆也故猶忌大煞倣此' ||
    src.banVietQ10.trangIn !== 821 ||
    src.banVietQ10.trangPdf !== 828 ||
    src.baMucQ11.join(',') !== 'Q11:SECTION_20,Q11:SECTION_21,Q11:SECTION_22' ||
    src.khongDongNhatNgoaiLeDaiSat !== 'Q10_DAI_SAT_CO_NGOAI_LE_KHAC_XA_NGUYEN_KHONG_GOP_DUOC' ||
    src.duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen !== false ||
    src.duocKetLuanNgay !== false ||
    Object.keys(BINH_CAM_THEO_CHI_THANG).length !== 12 ||
    months.some((m, i) => BINH_CAM_THEO_CHI_THANG[m] !== expected[i])
  )
    throw new Error(
      'Q6/Q10 兵禁: sai Hán/Việt tháng dương, phạm vi Kị hoặc ngoại lệ không hóa giải',
    );
}

export function doiChieuBinhCamNguonQ6Q10(
  chiThang: DiaChi | undefined,
  chiNgay: DiaChi | undefined,
  daKhoaKhongDoiChiThangTrongNgay: boolean | undefined,
): Readonly<ChungCuBinhCamQ6Q10> {
  kiemTraNguonBinhCamQ6Q10();
  const nguon: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 6,
      trang: 534,
      muc: 'Binh Cấm',
      tenGoc: '兵禁',
      daXacMinh: true,
      ghiChu: 'Việt Tập I in534–535/PDF541–542: Giêng Dần, nghịch hành sáu thời dương.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 6,
      muc: '兵禁',
      tenGoc: '兵禁',
      daXacMinh: true,
      ghiChu: 'WYG_006-52b..53a 歴例曰兵禁者正月起寅逆行六陽辰; pinned Q6.',
    },
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 10,
      trang: 821,
      muc: 'Binh Cấm',
      tenGoc: '兵禁',
      daXacMinh: true,
      ghiChu:
        'Việt Tập I in821/PDF828: Kị phù dụ biên cảnh, kén tướng luyện quân, xuất quân, gặp cùng Đức Hợp/Xá/Nguyện vẫn phải Kị.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 10,
      muc: '兵禁',
      tenGoc: '兵禁',
      daXacMinh: true,
      ghiChu:
        'WYG_010-62b: 忌安撫邊境選將訓兵出師; 與德合赦願併猶忌. Đại Sát có ngoại lệ phối hợp KHÁC ở 63a.',
    },
  ];
  if (daKhoaKhongDoiChiThangTrongNgay !== true || chiThang === undefined || chiNgay === undefined)
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      chiBinhCam: null,
      ngoaiLeQ10: 'CHUA_DU_CHUNG_CU',
      nguon,
      duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen: false,
      duocKetLuanNgay: false,
    };
  if (!DIA_CHI_THEO_THU_TU.includes(chiThang) || !DIA_CHI_THEO_THU_TU.includes(chiNgay))
    throw new Error('Q6/Q10 兵禁: Chi tháng/ngày không hợp lệ');
  const chiBinhCam = BINH_CAM_THEO_CHI_THANG[chiThang];
  const found = chiNgay === chiBinhCam;
  return {
    ketQuaDieuKien: found ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
    chiBinhCam,
    ngoaiLeQ10: found ? 'CHI_NGUON_BINH_CAM_DUC_HOP_XA_NGUYEN_VAN_KY' : 'KHONG_CO_BINH_CAM',
    nguon,
    duocPhepHoaGiaiKyBinhCamBoiDucHopXaNguyen: false,
    duocKetLuanNgay: false,
  };
}

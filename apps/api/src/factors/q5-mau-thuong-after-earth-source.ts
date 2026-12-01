import { NgayDanSu, phanTichNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { Mua } from '../calendar/domain/season';
import { DINH_NGHIA_MAU_THUONG } from './maternal-storehouse-definition';
import { layKhoanChanNguonPhepDocQ11 } from '../evaluation/q11-unread-source-blockers';
import { MaYeuTo } from './domain/factor-code';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';

/**
 * Source-only Q5 母倉. The characters 土王後 / the printed Vietnamese
 * "Sau Thổ vượng" are independently located, but are NOT an operational
 * rule saying that Q1's dangThoVuong=true is sufficient to admit an 宜.
 *
 * Tập I printed 415–416 = PDF 422–423; Hán Q5 WYG_005-26b..27a.
 * The seasonal and 巳午 SETS are certain; the civil-day AFTER onset
 * boundary is NOT certified for Q11 by these two quotations alone.
 */
export const NGUON_MAU_THUONG_Q5 = {
  maNguon: 'Q5:MAU_THUONG',
  banViet: {
    tap: 1,
    quyen: 5,
    trangIn: [415, 416],
    trangPdf: [422, 423],
    cauGoc: 'Sau Thổ vượng là Tị Ngọ',
  },
  banHan: {
    quyen: 5,
    file: 'KR3g0051_005.txt',
    folio: 'WYG_005-26b..27a',
    revision: KANRIPO_KR3G0051_REVISION,
    sha256: '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    cauGoc: '如遇土王後則以巳午為之',
    bangGoc: '春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午',
  },
  chiTheoMua: {
    [Mua.XUAN]: [DiaChi.HOI, DiaChi.TY],
    [Mua.HA]: [DiaChi.DAN, DiaChi.MAO],
    [Mua.THU]: [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI],
    [Mua.DONG]: [DiaChi.THAN, DiaChi.DAU],
  },
  chiSauThoVuong: [DiaChi.TI, DiaChi.NGO],
  mucQ11DangChan: ['Q11:SECTION_53', 'Q11:SECTION_68', 'Q11:SECTION_69', 'Q11:SECTION_70'],
  maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
  khongDongNhat: 'DANG_THO_VUONG_KHAC_CHUNG_CU_NGAY_SAU_THO_VUONG',
  trangThai: 'BLOCKED_Q11_DAY_PREDICATE',
  duocPhepGhiNhanNhanToQ11: false,
  duocPhepKetLuanNgay: false,
} as const;

export type VungRanhSauThoVuongQ5 =
  'NGOAI_18_NGAY_THO_VUONG' | 'NGAY_DAU_18_NGAY' | 'SAU_NGAY_DAU_TRUOC_LAP' | 'NGAY_LAP';

export interface ChungCuRanhSauThoVuongQ5 {
  ngay: NgayDanSu;
  vungRanh: VungRanhSauThoVuongQ5;
  ngayBatDau: NgayDanSu | null;
  ngayLap: NgayDanSu | null;
  dangThoVuongQ1: boolean;
  /** Fact about calendar intervals, NOT a resolved Q5 day predicate. */
  daQuaNgayBatDau: boolean;
  maChan: typeof NGUON_MAU_THUONG_Q5.maChan;
  ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU';
  duocPhepGhiNhanNhanToQ11: false;
  duocPhepKetLuanNgay: false;
}

/**
 * Independent source audit at the four Q1 18-day civil-date boundaries.
 * Q1's civil-date interval is an explicit project calendar convention.
 * This function deliberately DOES NOT infer the semantic instant or day
 * on which Q5 '土王後' changes its table (and thus cannot admit Yi).
 */
export function xetRanhSauThoVuongNguonQ5(
  ngay: NgayDanSu,
  muiGio: string,
  time: Pick<TinhThoVuongService, 'tinhCacKhoangThoVuong'>,
): ChungCuRanhSauThoVuongQ5 {
  const { nam } = phanTichNgayDanSu(ngay);
  const windows = time.tinhCacKhoangThoVuong(nam, muiGio);
  const inside = windows.find(
    (row) => soSanhNgayDanSu(ngay, row.tuNgay) >= 0 && soSanhNgayDanSu(ngay, row.denTruocNgay) < 0,
  );
  const atLap = windows.find((row) => row.denTruocNgay === ngay);
  const picked = inside ?? atLap;
  const vungRanh: VungRanhSauThoVuongQ5 = inside
    ? inside.tuNgay === ngay
      ? 'NGAY_DAU_18_NGAY'
      : 'SAU_NGAY_DAU_TRUOC_LAP'
    : atLap
      ? 'NGAY_LAP'
      : 'NGOAI_18_NGAY_THO_VUONG';
  return {
    ngay,
    vungRanh,
    ngayBatDau: picked?.tuNgay ?? null,
    ngayLap: picked?.denTruocNgay ?? null,
    dangThoVuongQ1: inside !== undefined,
    daQuaNgayBatDau: inside !== undefined && soSanhNgayDanSu(ngay, inside.tuNgay) > 0,
    maChan: NGUON_MAU_THUONG_Q5.maChan,
    ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
    duocPhepGhiNhanNhanToQ11: false,
    duocPhepKetLuanNgay: false,
  };
}

/** Fail-closed D1.7 proof for exact Q5 words/seasonal SETS and Q11 blockers. */
export function kiemTraNguonMauThuongQ5(
  src: typeof NGUON_MAU_THUONG_Q5 = NGUON_MAU_THUONG_Q5,
): readonly string[] {
  const errors: string[] = [];
  const corpus = HAN_CORPUS_MANIFEST.find((row) => row.quyen === 5);
  const actual = DINH_NGHIA_MAU_THUONG;
  const code = MaYeuTo.MAU_THUONG;
  if (
    corpus?.tep !== src.banHan.file ||
    corpus.revision !== src.banHan.revision ||
    corpus.sha256 !== src.banHan.sha256 ||
    src.maNguon !== 'Q5:MAU_THUONG' ||
    src.banHan.quyen !== 5 ||
    src.banHan.file !== 'KR3g0051_005.txt' ||
    src.banHan.sha256 !== '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4' ||
    src.banHan.folio !== 'WYG_005-26b..27a' ||
    src.banHan.cauGoc !== '如遇土王後則以巳午為之' ||
    src.banHan.bangGoc !== '春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午'
  )
    errors.push('Q5 Mẫu Thương bị sửa nguồn/chữ Hán đã ghim');
  if (
    src.banViet.tap !== 1 ||
    src.banViet.quyen !== 5 ||
    JSON.stringify(src.banViet.trangIn) !== JSON.stringify([415, 416]) ||
    JSON.stringify(src.banViet.trangPdf) !== JSON.stringify([422, 423]) ||
    src.banViet.cauGoc !== 'Sau Thổ vượng là Tị Ngọ'
  )
    errors.push('Q5 Mẫu Thương sai nguồn/trang Việt đã đọc trực tiếp');
  const seasonal = {
    [Mua.XUAN]: [DiaChi.HOI, DiaChi.TY],
    [Mua.HA]: [DiaChi.DAN, DiaChi.MAO],
    [Mua.THU]: [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI],
    [Mua.DONG]: [DiaChi.THAN, DiaChi.DAU],
  };
  if (
    Object.values(Mua).some(
      (mua) =>
        JSON.stringify(src.chiTheoMua[mua]) !== JSON.stringify(seasonal[mua]) ||
        JSON.stringify(actual.chiNgayTheoMua[mua]) !== JSON.stringify(seasonal[mua]),
    )
  )
    errors.push('Q5 Mẫu Thương sai bốn tập Chi mùa nguồn');
  if (
    JSON.stringify(src.chiSauThoVuong) !== JSON.stringify([DiaChi.TI, DiaChi.NGO]) ||
    JSON.stringify(actual.chiNgayKhiThoVuong) !== JSON.stringify([DiaChi.TI, DiaChi.NGO])
  )
    errors.push('Q5 Mẫu Thương sai tập Tị/Ngọ của phần nguồn sau Thổ vượng');
  if (
    JSON.stringify(src.mucQ11DangChan) !==
      JSON.stringify(['Q11:SECTION_53', 'Q11:SECTION_68', 'Q11:SECTION_69', 'Q11:SECTION_70']) ||
    layKhoanChanNguonPhepDocQ11(code)?.maChan !== src.maChan ||
    src.maChan !== 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA' ||
    src.khongDongNhat !== 'DANG_THO_VUONG_KHAC_CHUNG_CU_NGAY_SAU_THO_VUONG' ||
    src.trangThai !== 'BLOCKED_Q11_DAY_PREDICATE' ||
    src.duocPhepGhiNhanNhanToQ11 !== false ||
    src.duocPhepKetLuanNgay !== false
  )
    errors.push('Q5 Mẫu Thương bị cấp oracle ngày hoặc sai phạm vi Q11 đã chặn');
  return errors;
}

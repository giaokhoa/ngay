import { laySaiKhacNguonHan } from './han-source-discrepancies';
import { layHoSoQuyenHiepKy, taoMaMucHiepKy, traNguonHiepKy } from './hiep-ky-registry';
import { LoaiNguon, ThamChieuNguon } from './source-reference';

/**
 * Bản ghi về một MỤC nguồn trong 36 quyển, không phải một feature UI.
 * Quyển có oracle một phần KHÔNG khiến mục nào trong đó tự động ORACLE_TESTED.
 */
export type VaiTroMucNguonHiepKy =
  | 'GIAI_NGHIA'
  | 'CONG_THUC'
  | 'BANG_TRA'
  | 'QUY_TAC_NGHI_KI'
  | 'DUNG_SU'
  | 'PHUONG_PHAP_TUYEN_TRACH'
  | 'PHU_LUC_THAM_KHAO'
  | 'BIEN_NGUY';

export type TrangThaiMucNguonHiepKy =
  'DA_DINH_VI' | 'DA_DOI_CHIEU_VIET_HAN' | 'DA_KHOA_NGU_NGHIA' | 'DA_TEST_ORACLE' | 'BI_CHAN_NGUON';

export interface MucNguonHiepKy {
  ma: string;
  quyen: number;
  tenHan: string;
  tenViet?: string;
  vaiTro: VaiTroMucNguonHiepKy;
  trangThai: TrangThaiMucNguonHiepKy;
  /**
   * Đây là lời chỉ dẫn đến văn bản thật, không phải chứng nhận rule đúng.
   * Có thể tham chiếu thêm quyển khác; chính mục phải có anchor cùng quyển.
   */
  thamChieu: readonly ThamChieuNguon[];
  /**
   * Ví dụ: mục của bản Việt bị lược, Hán dùng làm nguồn riêng.
   * Phải là ID đang tồn tại trong discrepancy registry đã review.
   */
  saiKhacIds?: readonly string[];
  /** Mã mục canonical liên quan ở bất kỳ quyển nào, không là URL. */
  mucLienQuan?: readonly string[];
  /** Chỉ được ghi khi có test độc lập, không tự suy từ daXacMinh legacy. */
  maOracleTests?: readonly string[];
  lyDoChan?: string;
}

const NHOM_VAI_TRO_CHUYEN_BIET: Partial<Record<VaiTroMucNguonHiepKy, number>> = {
  QUY_TAC_NGHI_KI: 10,
  DUNG_SU: 11,
  PHU_LUC_THAM_KHAO: 35,
  BIEN_NGUY: 36,
};

export function kiemTraMucNguonHiepKy(muc: MucNguonHiepKy): readonly string[] {
  const loi: string[] = [];
  if (!layHoSoQuyenHiepKy(muc.quyen)) loi.push(`${muc.ma}: quyển ngoài 1–36`);

  let maChuan: string | undefined;
  try {
    maChuan = taoMaMucHiepKy(muc.quyen, muc.ma.split(':').slice(1).join(':'));
  } catch {
    loi.push(`${muc.ma}: mã mục không hợp lệ`);
  }
  if (muc.ma !== maChuan) loi.push(`${muc.ma}: không đúng prefix quyển/mã canonical`);
  if (!muc.tenHan.trim()) loi.push(`${muc.ma}: thiếu tên Hán gốc`);
  if (muc.tenViet !== undefined && !muc.tenViet.trim()) {
    loi.push(`${muc.ma}: tên Việt rỗng`);
  }

  const quyenBatBuoc = NHOM_VAI_TRO_CHUYEN_BIET[muc.vaiTro];
  if (quyenBatBuoc !== undefined && muc.quyen !== quyenBatBuoc) {
    loi.push(`${muc.ma}: vai trò ${muc.vaiTro} phải thuộc Q${quyenBatBuoc}`);
  }

  const thuocQuyen = muc.thamChieu.filter((thamChieu) => thamChieu.quyen === muc.quyen);
  if (thuocQuyen.length === 0) loi.push(`${muc.ma}: thiếu anchor trực tiếp trong quyển`);
  for (const nguon of muc.thamChieu) {
    const ketQua = traNguonHiepKy(nguon);
    if (!ketQua.hopLe) {
      loi.push(`${muc.ma}: ${ketQua.loi.join('; ')}`);
    }
  }

  const saiKhac = muc.saiKhacIds ?? [];
  for (const ma of saiKhac) {
    const item = laySaiKhacNguonHan(ma);
    if (!item) {
      loi.push(`${muc.ma}: sai khác ${ma} không tồn tại`);
    } else if (item.quyen !== muc.quyen) {
      loi.push(`${muc.ma}: sai khác ${ma} không thuộc Q${muc.quyen}`);
    }
  }

  if (
    muc.trangThai === 'DA_DOI_CHIEU_VIET_HAN' ||
    muc.trangThai === 'DA_KHOA_NGU_NGHIA' ||
    muc.trangThai === 'DA_TEST_ORACLE'
  ) {
    const coViet = thuocQuyen.some((item) => item.loaiNguon === LoaiNguon.BAN_VIET);
    const coHan = thuocQuyen.some((item) => item.loaiNguon === LoaiNguon.HAN_BAN);
    if (!coHan || (!coViet && saiKhac.length === 0)) {
      loi.push(`${muc.ma}: chưa đủ chứng cứ hai bản hoặc sai khác được ghi nhận`);
    }
    if (!thuocQuyen.every((item) => item.daXacMinh)) {
      loi.push(`${muc.ma}: anchor chưa được tác giả nguồn xác nhận`);
    }
  }
  if (muc.trangThai === 'DA_TEST_ORACLE' && !muc.maOracleTests?.length) {
    loi.push(`${muc.ma}: ORACLE cần test ID độc lập`);
  }
  if (muc.trangThai === 'BI_CHAN_NGUON' && !muc.lyDoChan?.trim()) {
    loi.push(`${muc.ma}: blocked-source phải ghi lý do`);
  }
  return loi;
}

/**
 * Kiểm tra các liên kết cross-volume khi một set mục được đưa vào registry.
 * Chưa tạo catalog section giả: đầu vào luôn là các mục đã được nghiên cứu.
 */
export function kiemTraDanhMucNguonHiepKy(danhMuc: readonly MucNguonHiepKy[]): readonly string[] {
  const loi: string[] = [];
  const maDaCo = new Set<string>();
  for (const muc of danhMuc) {
    loi.push(...kiemTraMucNguonHiepKy(muc));
    if (maDaCo.has(muc.ma)) loi.push(`${muc.ma}: mã mục bị trùng`);
    maDaCo.add(muc.ma);
  }
  for (const muc of danhMuc) {
    for (const maLienQuan of muc.mucLienQuan ?? []) {
      if (!maDaCo.has(maLienQuan)) {
        loi.push(`${muc.ma}: tham chiếu mục không tồn tại ${maLienQuan}`);
      }
    }
  }
  return loi;
}

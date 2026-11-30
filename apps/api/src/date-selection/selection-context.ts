import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/**
 * Ngữ cảnh của ba hướng dùng chung Hiệp Kỷ.
 * Không suy rằng yêu cầu đầy đủ họ tên/ngày sinh trong mọi trường hợp.
 */
export type LuongSuDungNgay = 'XEM_LICH' | 'CHON_NGAY' | 'TUYEN_TRACH_CHUYEN_SAU';
export type VaiTroLienQuan = 'CHU_NHA' | 'NGUOI_MAT' | 'TE_CHU';
export type YeuCauBoiCanh =
  'KHOANG_THOI_GIAN' | 'CHU_NHA_NAM_SINH' | 'NGUOI_MAT_NAM_SINH' | 'LONG' | 'SON' | 'HUONG';

export interface NguoiLienQuanTuyenTrach {
  vaiTro: VaiTroLienQuan;
  namSinh?: number;
}

export interface ViTriTuyenTrach {
  /** Không tự gộp long, sơn, hướng thành một góc compass. */
  long?: string;
  son?: string;
  huong?: string;
}

export interface BoiCanhTuyenTrach {
  luong: LuongSuDungNgay;
  timezone: string;
  /** Cho tìm kiếm ứng viên, không bắt buộc với người mở ngày bất kỳ. */
  khoang?: { tuNgay: string; denNgay: string };
  nguoiLienQuan?: readonly NguoiLienQuanTuyenTrach[];
  viTri?: ViTriTuyenTrach;
}

export interface HoSoNhuCauTuyenTrach {
  ma: string;
  ten: string;
  luong: LuongSuDungNgay;
  yeuCau: readonly YeuCauBoiCanh[];
  /**
   * Những phép chuyên biệt vẫn phụ thuộc Q2/Q3/Q8/Q14–19/Q33–34.
   * Block source KHÔNG đồng nghĩa thiếu input người dùng.
   */
  daDuNguonDeKetLuan: boolean;
  thamChieu: readonly ThamChieuNguon[];
}

/** Không bắt DOB để tra lịch; có thể chỉ tra một thời điểm. */
export const HO_SO_LICH_CONG_KHAI: HoSoNhuCauTuyenTrach = {
  ma: 'LICH_CONG_KHAI',
  ten: 'Xem lịch ngày/tháng',
  luong: 'XEM_LICH',
  yeuCau: [],
  daDuNguonDeKetLuan: true,
  thamChieu: [],
};

/**
 * Họ profile nguồn Q33: Luận tương chủ, WYG_032-32b..33a,
 * Việt Tập II trang in 733–734.
 * ĐẦU VÀO được source-lock; phép Long–Sơn–Hướng vẫn chưa đủ oracle.
 */
const NGUON_Q33_TUONG_CHU: readonly ThamChieuNguon[] = [
  {
    loaiNguon: LoaiNguon.BAN_VIET,
    tap: 2,
    quyen: 33,
    trang: 733,
    muc: 'Bàn về tương chủ',
    daXacMinh: true,
    ghiChu: 'PDF Tập II trang 736–737: chủ nhà tu tạo, người mất an táng, luận năm sinh.',
  },
  {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 33,
    muc: '論相主',
    tenGoc: '論相主',
    daXacMinh: true,
    ghiChu: 'WYG_032-32b..33a: 從來皆論生年不論生日; 修造以宅長一人之命為主, 葬以亡命為主.',
  },
];

export const HO_SO_CHON_NGAY_CO_BAN: HoSoNhuCauTuyenTrach = {
  ma: 'CHON_NGAY_THEO_VIEC',
  ten: 'Tìm ứng viên cho một việc có nguồn Q10/Q11',
  luong: 'CHON_NGAY',
  yeuCau: ['KHOANG_THOI_GIAN'],
  daDuNguonDeKetLuan: false,
  thamChieu: [],
};

export const HO_SO_TU_TAO_CHUYEN_SAU: HoSoNhuCauTuyenTrach = {
  ma: 'TU_TAO_CHUYEN_SAU',
  ten: 'Tuyển trạch tu tạo xét tương chủ và tọa hướng',
  luong: 'TUYEN_TRACH_CHUYEN_SAU',
  yeuCau: ['KHOANG_THOI_GIAN', 'CHU_NHA_NAM_SINH', 'LONG', 'SON', 'HUONG'],
  daDuNguonDeKetLuan: false,
  thamChieu: NGUON_Q33_TUONG_CHU,
};

export const HO_SO_AN_TANG_CHUYEN_SAU: HoSoNhuCauTuyenTrach = {
  ma: 'AN_TANG_CHUYEN_SAU',
  ten: 'Tuyển trạch an táng xét tương chủ và tọa hướng',
  luong: 'TUYEN_TRACH_CHUYEN_SAU',
  yeuCau: ['KHOANG_THOI_GIAN', 'NGUOI_MAT_NAM_SINH', 'LONG', 'SON', 'HUONG'],
  daDuNguonDeKetLuan: false,
  thamChieu: NGUON_Q33_TUONG_CHU,
};

export interface KiemTraBoiCanh {
  /** Thiếu input do người dùng chưa cung cấp — không phải Kị. */
  thieuYeuCau: readonly YeuCauBoiCanh[];
  /** Thiếu nguồn/phép tính — nhập đủ input cũng chưa được khẳng định phù hợp. */
  biChanNguon: boolean;
  loiCauTruc: readonly string[];
}

function laNgayIso(ngay: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay)) return false;
  const date = new Date(`${ngay}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === ngay;
}

function timezoneHopLe(timezone: string): boolean {
  try {
    new Intl.DateTimeFormat('vi-VN', { timeZone: timezone }).format(0);
    return true;
  } catch {
    return false;
  }
}

/**
 * Chỉ kiểm tra ĐIỀU KIỆN để được phép đánh giá. Đây không phải
 * logic tính tốt/xấu ngày, không thay thế Q10/Q11.
 */
export function kiemTraBoiCanhTuyenTrach(
  hoSo: HoSoNhuCauTuyenTrach,
  boiCanh: BoiCanhTuyenTrach,
): KiemTraBoiCanh {
  const loiCauTruc: string[] = [];
  const thieuYeuCau: YeuCauBoiCanh[] = [];
  if (hoSo.luong !== boiCanh.luong) {
    loiCauTruc.push(`Luồng ${boiCanh.luong} không khớp hồ sơ ${hoSo.ma}`);
  }
  if (!timezoneHopLe(boiCanh.timezone)) loiCauTruc.push('Múi giờ IANA không hợp lệ');

  if (boiCanh.khoang) {
    if (!laNgayIso(boiCanh.khoang.tuNgay) || !laNgayIso(boiCanh.khoang.denNgay)) {
      loiCauTruc.push('Khoảng ngày phải là ISO YYYY-MM-DD tồn tại');
    } else if (boiCanh.khoang.tuNgay > boiCanh.khoang.denNgay) {
      loiCauTruc.push('Khoảng ngày bị đảo');
    }
  }

  // Q33 uses the year of one specific role, not an arbitrary first entry.
  // A duplicate role makes the identity ambiguous even when the years match.
  const vaiTroDaGap = new Set<VaiTroLienQuan>();
  for (const nguoi of boiCanh.nguoiLienQuan ?? []) {
    if (!['CHU_NHA', 'NGUOI_MAT', 'TE_CHU'].includes(nguoi.vaiTro)) {
      loiCauTruc.push('Vai trò tương chủ không hợp lệ');
      continue;
    }
    if (vaiTroDaGap.has(nguoi.vaiTro)) {
      loiCauTruc.push('Vai trò ' + nguoi.vaiTro + ' bị lặp: không thể chọn ngầm năm sinh');
    }
    vaiTroDaGap.add(nguoi.vaiTro);
    if (
      nguoi.namSinh !== undefined &&
      (!Number.isInteger(nguoi.namSinh) || nguoi.namSinh < 1 || nguoi.namSinh > 9999)
    ) {
      loiCauTruc.push('Năm sinh không hợp lệ cho vai trò ' + nguoi.vaiTro);
    }
  }
  // Blank or whitespace-only coordinates are absent input, not valid places.
  // Keep Long, Sơn, Hướng as distinct source-level concepts (Q33/Q34).
  for (const key of ['long', 'son', 'huong'] as const) {
    const value = boiCanh.viTri?.[key];
    if (value !== undefined && (typeof value !== 'string' || !value.trim())) {
      loiCauTruc.push('Vị trí ' + key.toUpperCase() + ' không hợp lệ');
    }
  }

  for (const yeuCau of hoSo.yeuCau) {
    if (yeuCau === 'KHOANG_THOI_GIAN') {
      if (!boiCanh.khoang) thieuYeuCau.push(yeuCau);
    } else if (yeuCau === 'CHU_NHA_NAM_SINH') {
      if (
        !boiCanh.nguoiLienQuan?.some(
          (nguoi) => nguoi.vaiTro === 'CHU_NHA' && nguoi.namSinh !== undefined,
        )
      ) {
        thieuYeuCau.push(yeuCau);
      }
    } else if (yeuCau === 'NGUOI_MAT_NAM_SINH') {
      if (
        !boiCanh.nguoiLienQuan?.some(
          (nguoi) => nguoi.vaiTro === 'NGUOI_MAT' && nguoi.namSinh !== undefined,
        )
      ) {
        thieuYeuCau.push(yeuCau);
      }
    } else if (!boiCanh.viTri?.[yeuCau.toLowerCase() as Lowercase<typeof yeuCau>]?.trim()) {
      thieuYeuCau.push(yeuCau);
    }
  }

  return {
    thieuYeuCau,
    biChanNguon: !hoSo.daDuNguonDeKetLuan,
    loiCauTruc,
  };
}

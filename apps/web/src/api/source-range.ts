import {
  kiemTraKyChuyenBietBoSungQ10TheoViec,
  type VetChuyenKyKhacQ10Api,
} from './q10-other-nonwaivable-ji';
import {
  kiemTraPhepCanSauDangGiaDinhQ10TheoViec,
  type PhepCanSauDangGiaDinhQ10Api,
} from './q10-six-grade-conditional';
import {
  kiemTraLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangTheoViecQ10Api,
} from './q10-six-grade-exclusion';
import { kiemTraKyKhongHoaGiaiTheoViecQ10 } from './q10-scoped-nonwaivable-ji';
import { kiemTraCanBinhHoiTheoViec } from './q10-ping-hai-month';
import type { CanBinhHoiTheoViecApi } from './q10-ping-hai-month';
import type { VetKyKhongHoaGiaiQ10Api } from './q10-scoped-nonwaivable-ji';

export interface VetKhongChuNenQ10Api {
  maKhoanQ10:
    | 'Q10:PHO_CHU_08'
    | 'Q10:PHO_CHU_09'
    | 'Q10:PHO_CHU_10'
    | 'Q10:PHO_CHU_11'
    | 'Q10:PHO_CHU_16'
    | 'Q10:PHO_CHU_26'
    | 'Q10:PHO_CHU_27';
  maMucNguonQ11: string;
  viecConHan: string | null;
  trangThai:
    'KHONG_DUOC_CHU_NEN_THEO_Q10' | 'QUY_TAC_NAY_KHONG_AP_DUNG' | 'CHUA_DU_CHUNG_CU_CA_NGAY';
  hanChe: 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY';
  duocKetLuanNgay: false;
}

/**
 * Source-fixed Q10 no-Yi scope (14 operations, 7 clauses).
 * Reject a forged Q10 code attached to an unrelated original Q11 use,
 * a substituted subactivity, an omitted row or invented date grade.
 * This does NOT certify the astronomical condition; the API's Q10/Q11
 * kernel remains authoritative for whether a particular day matches.
 */
const MUC_KHONG_CHU_NEN_Q10: Readonly<
  Record<string, readonly (readonly [VetKhongChuNenQ10Api['maKhoanQ10'], string | null])[]>
> = {
  'Q11:SECTION_06': [['Q10:PHO_CHU_16', null]],
  'Q11:SECTION_08': [['Q10:PHO_CHU_16', null]],
  'Q11:SECTION_09': [['Q10:PHO_CHU_16', null]],
  'Q11:SECTION_10': [['Q10:PHO_CHU_16', null]],
  'Q11:SECTION_15': [['Q10:PHO_CHU_10', '慶賜賞賀']],
  'Q11:SECTION_19': [['Q10:PHO_CHU_09', '遣使']],
  'Q11:SECTION_22': [['Q10:PHO_CHU_09', '出師']],
  'Q11:SECTION_34': [['Q10:PHO_CHU_11', '整容']],
  'Q11:SECTION_56': [
    ['Q10:PHO_CHU_08', '開渠'],
    ['Q10:PHO_CHU_08', '穿井'],
  ],
  'Q11:SECTION_58': [['Q10:PHO_CHU_26', '塞穴']],
  'Q11:SECTION_71': [['Q10:PHO_CHU_27', null]],
  'Q11:SECTION_72': [['Q10:PHO_CHU_27', null]],
  'Q11:SECTION_73': [['Q10:PHO_CHU_27', null]],
};

export function kiemTraKhongChuNenQ10TheoViec(
  records: readonly VetKhongChuNenQ10Api[],
  maMucNguonQ11: string,
): boolean {
  const expected = MUC_KHONG_CHU_NEN_Q10[maMucNguonQ11] ?? [];
  if (!Array.isArray(records) || records.length !== expected.length) return false;
  return expected.every(([maKhoanQ10, viecConHan], i) => {
    const row = records[i];
    return Boolean(
      row &&
      row.maKhoanQ10 === maKhoanQ10 &&
      row.maMucNguonQ11 === maMucNguonQ11 &&
      row.viecConHan === viecConHan &&
      [
        'KHONG_DUOC_CHU_NEN_THEO_Q10',
        'QUY_TAC_NAY_KHONG_AP_DUNG',
        'CHUA_DU_CHUNG_CU_CA_NGAY',
      ].includes(row.trangThai) &&
      row.hanChe === 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY' &&
      row.duocKetLuanNgay === false,
    );
  });
}

/** Source-only activity→days projection. Never a selected-day verdict. */
export interface ChungCuNguonKhoangTheoViecQ11Api {
  maMucNguon: string;
  tenHan: string;
  muiGio: string;
  tuNgay: string;
  denNgay: string;
  soNgay: number;
  phamVi: 'CHUNG_CU_NGUON_THEO_VIEC_KHONG_TUYEN_NGAY';
  trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH';
  duocKetLuanNgay: false;
  ngayDaDuocChon: readonly never[];
  theoNgay: readonly {
    ngayDanSu: string;
    soDieuKienNenNguonKhop: number;
    soDieuKienKyNguonKhop: number;
    lyDoChan: readonly string[];
    khongChuNenQ10TheoViec?: readonly VetKhongChuNenQ10Api[];
    loaiTruSauDangQ10TheoViec?: LoaiTruSauDangTheoViecQ10Api;
    phepCanSauDangGiaDinhQ10TheoViec?: PhepCanSauDangGiaDinhQ10Api;
    kyChuyenBietBoSungQ10TheoViec?: readonly VetChuyenKyKhacQ10Api[];
    kyChuyenBietKhongHoaGiaiQ10?: readonly VetKyKhongHoaGiaiQ10Api[];
    canBinhThangHoiQ10?: CanBinhHoiTheoViecApi;
    duocKetLuanNgay: false;
  }[];
}
const MA_MUC_NGUON = /^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/;
const MA_NGAY = /^\d{4}-\d{2}-\d{2}$/;
/** Canonical civil-day index shared with the cross-month source-pager. */
export function soThuTuNgay(ngay: string): number {
  if (!MA_NGAY.test(ngay)) throw new Error('Ngày phải có định dạng YYYY-MM-DD');
  const [nam, thang, day] = ngay.split('-').map(Number);
  const date = new Date(0);
  date.setUTCFullYear(nam!, thang! - 1, day!);
  date.setUTCHours(0, 0, 0, 0);
  if (
    !Number.isFinite(date.getTime()) ||
    date.getUTCFullYear() !== nam ||
    date.getUTCMonth() + 1 !== thang ||
    date.getUTCDate() !== day
  ) {
    throw new Error('Ngày dân sự không tồn tại');
  }
  return Math.floor(date.getTime() / 86400000);
}
/** Reject forged source payloads claiming a date is a valid book recommendation. */
export async function layChungCuNguonQ11TheoKhoang(
  maMucNguon: string,
  tuNgay: string,
  denNgay: string,
  muiGio = 'Asia/Ho_Chi_Minh',
  signal?: AbortSignal,
): Promise<ChungCuNguonKhoangTheoViecQ11Api> {
  if (!MA_MUC_NGUON.test(maMucNguon)) throw new Error('Chọn một mục nguồn trong 73 mục Q11');
  const first = soThuTuNgay(tuNgay);
  const last = soThuTuNgay(denNgay);
  const soNgay = last - first + 1;
  if (soNgay < 1 || soNgay > 31 || tuNgay.slice(0, 7) !== denNgay.slice(0, 7)) {
    throw new Error('Khoảng tra cứu phải có 1–31 ngày trong cùng một tháng');
  }
  if (!muiGio.trim()) throw new Error('Múi giờ không hợp lệ');
  const params = new URLSearchParams({ maMucNguon, tuNgay, denNgay, muiGio });
  const response = await fetch('/book/volumes/11/activity-source-range?' + params.toString(), {
    signal,
  });
  if (!response.ok)
    throw new Error('Không tra được chứng cứ theo khoảng (HTTP ' + response.status + ')');
  const value = (await response.json()) as ChungCuNguonKhoangTheoViecQ11Api;
  if (
    value.maMucNguon !== maMucNguon ||
    !value.tenHan ||
    value.muiGio !== muiGio ||
    value.tuNgay !== tuNgay ||
    value.denNgay !== denNgay ||
    value.soNgay !== soNgay ||
    value.phamVi !== 'CHUNG_CU_NGUON_THEO_VIEC_KHONG_TUYEN_NGAY' ||
    value.trangThaiKetLuan !== 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH' ||
    value.duocKetLuanNgay !== false ||
    !Array.isArray(value.ngayDaDuocChon) ||
    value.ngayDaDuocChon.length !== 0 ||
    !Array.isArray(value.theoNgay) ||
    value.theoNgay.length !== soNgay ||
    value.theoNgay.some(
      (row, i) =>
        row.ngayDanSu !== new Date((first + i) * 86400000).toISOString().slice(0, 10) ||
        row.duocKetLuanNgay !== false ||
        !Number.isInteger(row.soDieuKienNenNguonKhop) ||
        !Number.isInteger(row.soDieuKienKyNguonKhop) ||
        row.soDieuKienNenNguonKhop < 0 ||
        row.soDieuKienKyNguonKhop < 0 ||
        !Array.isArray(row.lyDoChan) ||
        !row.lyDoChan.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE') ||
        (row.kyChuyenBietBoSungQ10TheoViec !== undefined &&
          !kiemTraKyChuyenBietBoSungQ10TheoViec(row.kyChuyenBietBoSungQ10TheoViec, maMucNguon)) ||
        (row.phepCanSauDangGiaDinhQ10TheoViec !== undefined &&
          row.loaiTruSauDangQ10TheoViec !== undefined &&
          JSON.stringify(row.phepCanSauDangGiaDinhQ10TheoViec.loaiTru) !==
            JSON.stringify(row.loaiTruSauDangQ10TheoViec)) ||
        (row.phepCanSauDangGiaDinhQ10TheoViec !== undefined &&
          !kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
            row.phepCanSauDangGiaDinhQ10TheoViec,
            row.ngayDanSu,
            muiGio,
            maMucNguon,
          )) ||
        (row.loaiTruSauDangQ10TheoViec !== undefined &&
          !kiemTraLoaiTruSauDangQ10TheoViec(
            row.loaiTruSauDangQ10TheoViec,
            row.ngayDanSu,
            muiGio,
            maMucNguon,
          )) ||
        (row.khongChuNenQ10TheoViec !== undefined &&
          !kiemTraKhongChuNenQ10TheoViec(row.khongChuNenQ10TheoViec, maMucNguon)) ||
        (row.kyChuyenBietKhongHoaGiaiQ10 !== undefined &&
          !kiemTraKyKhongHoaGiaiTheoViecQ10(row.kyChuyenBietKhongHoaGiaiQ10, maMucNguon)) ||
        (row.canBinhThangHoiQ10 !== undefined &&
          !kiemTraCanBinhHoiTheoViec(row.canBinhThangHoiQ10, maMucNguon)),
    )
  ) {
    throw new Error('Dữ liệu chứng cứ bị sai nguồn, thiếu ngày hoặc giả kết luận chọn ngày');
  }
  return value;
}

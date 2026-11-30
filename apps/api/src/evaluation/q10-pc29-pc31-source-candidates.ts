import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { NGAY_TUE_BAC_TRUC_TRAN_Q4 } from './q4-yem-special-days';

/**
 * These are source candidates, NOT calendar annotations. Q4 WYG_010-48b
 * uses the SOLAR-TERM month branch; PC31 WYG_010-77a explicitly names
 * numerical months. The existing lunar-day API has no lunar month number
 * or leap-month witness, so the two conventions MUST NOT be equated.
 */
const CAP_PC31 = [
  { han: '二月甲戌', can: ThienCan.GIAP, chi: DiaChi.TUAT },
  { han: '四月丙申', can: ThienCan.BINH, chi: DiaChi.THAN },
  { han: '六月甲子', can: ThienCan.GIAP, chi: DiaChi.TY },
  { han: '七月戊申', can: ThienCan.MAU, chi: DiaChi.THAN },
  { han: '八月庚辰', can: ThienCan.CANH, chi: DiaChi.THIN },
  { han: '九月辛夘', can: ThienCan.TAN, chi: DiaChi.MAO },
  { han: '十月甲子', can: ThienCan.GIAP, chi: DiaChi.TY },
  { han: '十二月甲子', can: ThienCan.GIAP, chi: DiaChi.TY },
] as const;

export interface UngVienNgayPC29PC31 {
  ngayDanSu: NgayDanSu;
  canChiNgay: Readonly<{ can: ThienCan; chi: DiaChi }>;
  pc29: {
    tinhTrang: 'CHUA_DU_ORACLE_TU_BAI_BA_NGOAI_LE';
    duocThayDoiPhanLoai: false;
  };
  pc30: {
    /** These identifiers are Q4 source tuples, NOT Q10 final Ji overrides. */
    trungBangQ4TaiGiuaNgay: readonly string[];
    nguonBang: 'Q4:WYG_010-48b';
    tinhTrang: 'CHUA_KHOA_PHEP_CAN_KY_NGUYET_YEM';
    giaoTietKhongDuKetLuanCaNgay: boolean;
    duocXoaKy: false;
  };
  pc31: {
    /** Matching DAY Can-Chi only, not a matching LUNAR month/day pair. */
    cacCapChiTrungCanChiNgay: readonly string[];
    vanTuNguyenBan: '九月辛夘';
    thangAm: 'CHUA_CO_CHUNG_CU_THANG_AM_VA_THANG_NHUAN';
    ducHopXaNguyen: 'CHUA_CO_ORACLE_DONG_HOI';
    duocBoTatCaKy: false;
  };
  phamVi: 'UNG_VIEN_NGUON_Q10_PC29_31_CHUA_PHAN_QUYET';
  duocKetLuanNgay: false;
}

/**
 * Fully deterministic, no new factor/calendar pass. It can narrow down
 * a textual candidate, but cannot infer the lunar month, the exceptions,
 * the Q10 priority/balancing rules, or any Yi/Ji.
 */
export function doiChieuUngVienNguonPC29PC31TheoNgay(
  ngayDanSu: NgayDanSu,
  chiThangTheoTietTaiGiuaNgay: DiaChi,
  chiNgayNguon: DiaChi,
  coGiaoTietDoiThang: boolean,
): Readonly<UngVienNgayPC29PC31> {
  phanTichNgayDanSu(ngayDanSu);
  const canChiNgay = tinhCanChiNgay(ngayDanSu);
  if (canChiNgay.chi !== chiNgayNguon)
    throw new Error('Q10 PC29–31: Chi ngày không khớp lịch dùng chung');
  const dongBangQ4 = NGAY_TUE_BAC_TRUC_TRAN_Q4.filter(
    (item) =>
      item.chiThang === chiThangTheoTietTaiGiuaNgay &&
      item.canNgay === canChiNgay.can &&
      item.chiNgay === canChiNgay.chi,
  );
  if (dongBangQ4.length > 1) throw new Error('Q10 PC30: trùng dòng nguồn Tuế Bạc/Trục Trận Q4');

  const cacCapChiTrungCanChiNgay = CAP_PC31.filter(
    (pair) => pair.can === canChiNgay.can && pair.chi === canChiNgay.chi,
  ).map((pair) => pair.han);
  if (
    CAP_PC31.map((pair) => pair.han).join('') !==
    '二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子'
  ) {
    throw new Error('Q10 PC31: không đúng 8 cặp tháng–Can Chi nguyên Hán');
  }

  return {
    ngayDanSu,
    canChiNgay,
    pc29: { tinhTrang: 'CHUA_DU_ORACLE_TU_BAI_BA_NGOAI_LE', duocThayDoiPhanLoai: false },
    pc30: {
      trungBangQ4TaiGiuaNgay: dongBangQ4.map((item) => item.suffix),
      nguonBang: 'Q4:WYG_010-48b',
      tinhTrang: 'CHUA_KHOA_PHEP_CAN_KY_NGUYET_YEM',
      giaoTietKhongDuKetLuanCaNgay: coGiaoTietDoiThang,
      duocXoaKy: false,
    },
    pc31: {
      cacCapChiTrungCanChiNgay,
      vanTuNguyenBan: '九月辛夘',
      thangAm: 'CHUA_CO_CHUNG_CU_THANG_AM_VA_THANG_NHUAN',
      ducHopXaNguyen: 'CHUA_CO_ORACLE_DONG_HOI',
      duocBoTatCaKy: false,
    },
    phamVi: 'UNG_VIEN_NGUON_Q10_PC29_31_CHUA_PHAN_QUYET',
    duocKetLuanNgay: false,
  };
}

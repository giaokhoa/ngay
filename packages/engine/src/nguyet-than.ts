import { DiaChi, DIA_CHI, chiaDuDuong, soThuTuChi, xungChi } from './can-chi';

export type ThanThangQ4 = 'NGUYET_YEM' | 'DIA_HOA' | 'YEM_DOI' | 'LUC_NGHI' | 'CHIEU_DIEU';

export interface ViTriNhomThanThang {
  nguyetYemVaDiaHoa: DiaChi;
  yemDoiVaLucNghiChieuDieu: DiaChi;
}

/**
 * Q4 月厭: 正月在戌逆行十二辰 (Hán WYG_004-47a; Việt T1 tr.347).
 * Q4 厭對: 月厭所衝之辰; 六儀/招搖 chung vị trí,
 * nhưng KHÔNG chung Nên/Kị (Hán WYG_004-50b..51b; Việt T1 tr.353).
 *
 * "正月" là tháng kiến Dần, không phải tháng âm lịch tùy ý.
 */
export function tinhViTriNhomThanThang(chiThang: DiaChi): ViTriNhomThanThang {
  const soThangTuDan = chiaDuDuong(soThuTuChi(chiThang) - soThuTuChi(DiaChi.DAN), 12);
  const nguyetYem = DIA_CHI[chiaDuDuong(soThuTuChi(DiaChi.TUAT) - soThangTuDan, 12)]!;
  return {
    nguyetYemVaDiaHoa: nguyetYem,
    yemDoiVaLucNghiChieuDieu: xungChi(nguyetYem),
  };
}

/** Chỉ phát hiện vị trí, KHÔNG phán xét công việc/ngày tốt xấu. */
export function anThanThangQ4(chiThang: DiaChi, chiNgay: DiaChi): readonly ThanThangQ4[] {
  soThuTuChi(chiNgay); // validate even if no match
  const viTri = tinhViTriNhomThanThang(chiThang);
  if (chiNgay === viTri.nguyetYemVaDiaHoa) return ['NGUYET_YEM', 'DIA_HOA'];
  if (chiNgay === viTri.yemDoiVaLucNghiChieuDieu) return ['YEM_DOI', 'LUC_NGHI', 'CHIEU_DIEU'];
  return [];
}

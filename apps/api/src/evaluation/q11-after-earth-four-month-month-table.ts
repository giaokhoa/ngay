import { DiaChi } from '../calendar/domain/earthly-branch';

/**
 * Four original MONTH-HEADER NOTES in the user's own Vietnamese T2
 * and pinned Hán 協紀辨方書 Q20..31 monthly tables.
 *
 * First verify EXACT 12 heading sources and scope:
 *  - Việt T2 Q22 printed 367 / PDF368, Hán WYG_021-2b (三月/清明);
 *  - Việt T2 Q25 printed 451 / PDF453, Hán WYG_024-2b (六月/小暑);
 *  - Việt T2 Q28 printed 535 / PDF538, Hán WYG_027-2a (九月/寒露);
 *  - Việt T2 Q31 printed 622 / PDF625, Hán WYG_030-2b (十二月/小寒).
 *
 * The original month-table TEXT `土王用事後忌修造動土...`
 * is NOT a start-day formula for 後, and the 15 Q11 source glyphs
 * DO NOT become settled by absence/presence of a MONTH-HEADER note.
 *
 * IMPORTANT bilingual scribal discrepancy: Hán WYG_027 has 己午
 * (stem 己, not branch 巳); Việt Q28 prints "Tị, Ngọ" as do Q22/25/31,
 * while the 3 other Hán headings have 巳午. Record divergence as-is.
 * Never normalize 己 to 巳 or create a Mother Storehouse day oracle.
 */

export const BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU = Object.freeze([
  {
    soThang: 3,
    chiThangTheoTiet: DiaChi.THIN,
    quyen: 22,
    han: 'WYG_021-2b',
    vietTrangIn: 367,
    vietTrangPdf: 368,
    chuHan: '土王用事後忌修造動土巳午日添母倉',
    mauThuongBanHan: '巳午',
    mauThuongBanViet: 'Tị, Ngọ',
  },
  {
    soThang: 6,
    chiThangTheoTiet: DiaChi.MUI,
    quyen: 25,
    han: 'WYG_024-2b',
    vietTrangIn: 451,
    vietTrangPdf: 453,
    chuHan: '土王用事後忌修造動土巳午日添母倉',
    mauThuongBanHan: '巳午',
    mauThuongBanViet: 'Tị, Ngọ',
  },
  {
    soThang: 9,
    chiThangTheoTiet: DiaChi.TUAT,
    quyen: 28,
    han: 'WYG_027-2a',
    vietTrangIn: 535,
    vietTrangPdf: 538,
    chuHan: '土王用事後忌修造動土己午日添母倉',
    mauThuongBanHan: '己午',
    mauThuongBanViet: 'Tị, Ngọ',
  },
  {
    soThang: 12,
    chiThangTheoTiet: DiaChi.SUU,
    quyen: 31,
    han: 'WYG_030-2b',
    vietTrangIn: 622,
    vietTrangPdf: 625,
    chuHan: '土王用事後忌修造動土巳午日添母倉',
    mauThuongBanHan: '巳午',
    mauThuongBanViet: 'Tị, Ngọ',
  },
] as const);

export const THANG_CHI_NGUYET_BIEU_Q20_Q31: Readonly<Record<DiaChi, number>> = Object.freeze({
  [DiaChi.DAN]: 1,
  [DiaChi.MAO]: 2,
  [DiaChi.THIN]: 3,
  [DiaChi.TI]: 4,
  [DiaChi.NGO]: 5,
  [DiaChi.MUI]: 6,
  [DiaChi.THAN]: 7,
  [DiaChi.DAU]: 8,
  [DiaChi.TUAT]: 9,
  [DiaChi.HOI]: 10,
  [DiaChi.TY]: 11,
  [DiaChi.SUU]: 12,
});

export interface ChungCuPhuChuThoVuongQ20Q31 {
  /** The Q20–31 book month heading is keyed by the same solar-Jie branch. */
  chiThangTheoTiet: DiaChi;
  soThangTrongNguyetBieu: number | null;
  coGhiChuTrongDauThang:
    'CO_GHI_CHU_O_THANG' | 'KHONG_CO_GHI_CHU_O_DAU_THANG' | 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET';
  ghiChuNguon: (typeof BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU)[number] | null;
  saiKhacNguonMauThuong:
    | 'HAN_QUYEN_28_VIET_TAP_II_KHAC_GLYPH_KY_TY'
    | 'KHONG_CO_SAI_KHAC_DA_BIET'
    | 'KHONG_THE_XET_KHI_GIAO_TIET';
  /** Month-heading visibility is never a positive or negative Q11 day Ji. */
  ketQuaMenhDeQ11ThoVuongDungSuHau: 'CHUA_DU_CHUNG_CU';
  duocPhepGanKyTuTaoDongTho: false;
  duocPhepGanMauThuongQ5: false;
  duocKetLuanNgay: false;
}

export function lapChungCuPhuChuThoVuongQ20Q31(
  chiThangTheoTiet: DiaChi,
  coGiaoTietDoiChiThangTrongNgay: boolean,
): Readonly<ChungCuPhuChuThoVuongQ20Q31> {
  const soThang = THANG_CHI_NGUYET_BIEU_Q20_Q31[chiThangTheoTiet];
  if (!soThang) throw new Error('Q20–31 nguồn thiếu chi tháng theo tiết');
  const note = BON_THANG_CO_GHI_CHU_THO_VUONG_HAU_NGUYET_BIEU.find(
    (x) => x.chiThangTheoTiet === chiThangTheoTiet,
  );
  return {
    chiThangTheoTiet,
    soThangTrongNguyetBieu: coGiaoTietDoiChiThangTrongNgay ? null : soThang,
    coGhiChuTrongDauThang: coGiaoTietDoiChiThangTrongNgay
      ? 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET'
      : note
        ? 'CO_GHI_CHU_O_THANG'
        : 'KHONG_CO_GHI_CHU_O_DAU_THANG',
    ghiChuNguon: coGiaoTietDoiChiThangTrongNgay ? null : (note ?? null),
    saiKhacNguonMauThuong: coGiaoTietDoiChiThangTrongNgay
      ? 'KHONG_THE_XET_KHI_GIAO_TIET'
      : note?.soThang === 9
        ? 'HAN_QUYEN_28_VIET_TAP_II_KHAC_GLYPH_KY_TY'
        : 'KHONG_CO_SAI_KHAC_DA_BIET',
    ketQuaMenhDeQ11ThoVuongDungSuHau: 'CHUA_DU_CHUNG_CU',
    duocPhepGanKyTuTaoDongTho: false,
    duocPhepGanMauThuongQ5: false,
    duocKetLuanNgay: false,
  };
}

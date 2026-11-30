import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { layCauNguonCoPhamViQ11 } from './q11-source-proposition';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

export interface ChungCuPC26TuongVaLo {
  maKhoan: 'Q10:PHO_CHU_26';
  ngayDanSu: string;
  trangVietQ10: 837;
  trangHanQ10: '76b';
  maMucNguonQ11: 'Q11:SECTION_58';
  trangVietQ11: 859;
  trangHanQ11: '22a';
  /** Different original lexical forms: Q10 止註忌 vs Q11 止忌.
   * They restrict ONE subactivity, not a blanket whole-section taboo.
   */
  chiKyBoTuong: {
    cauHanQ10: '土府土符地囊止註忌補垣';
    cauHanQ11: '止忌補垣';
    viecCon: '補垣';
    nguPhapPhamVi: 'CHUA_KHOA_GIOI_HAN_VIEC_CON';
    nguonYeuToKy: readonly ['土府', '土符', '地囊'];
    ketQuaYeuToKy: readonly {
      chuHan: '土府' | '土符' | '地囊';
      ketQua: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    }[];
    duocPhepGhiKy: false;
  };
  khongNenLapLo: {
    cauHanQ10: '亦不註宜塞穴';
    viecCon: '塞穴';
    duocPhepBoChuNen: false;
  };
  nguonMucGop: {
    soNghiGoc: 2;
    soKyGoc: 12;
    /** Q11 §58 last Ji is AFTER earth reign, NOT the Q1 DURING period. */
    thoVuongSau: '土王用事後';
    ketQuaThoVuongSau: 'CHUA_DU_CHUNG_CU';
    maDieuKienThoVuongSau: 'Q11:SECTION_58:AFTER_EARTH_REIGN';
    soKyDocDuoc: number;
    daKhoaVanBanHaiChungBan: true;
  };
  duocKetLuanNgay: false;
}

/** Read Hán source and the one existing source-only Q11 scoped grammar.
 * No new source evaluator, no automatic Yi/Ji annotation for either subactivity.
 */
export function doiChieuPC26BoTuongLapLoTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC26TuongVaLo> {
  const q10 = DIEU_LE_PHO_CHU_Q10[25];
  const sourceQ10 = MUC_NGUON_PHO_CHU_Q10[25];
  const original = layNguyenVanHanMucQ11('Q11:SECTION_58');
  const scopeOriginal = layCauNguonCoPhamViQ11('Q11:SECTION_58');
  if (
    q10?.so !== 26 ||
    q10.ma !== 'Q10:PHO_CHU_26' ||
    q10.trangViet !== 837 ||
    q10.trangHan.length !== 1 ||
    q10.trangHan[0] !== '76b' ||
    q10.nguyenVanHan !== '凡土府土符地囊止註忌補垣亦不註宜塞穴' ||
    sourceQ10?.ma !== q10.ma ||
    sourceQ10.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    sourceQ10.thamChieu.length !== 2 ||
    !sourceQ10.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.BAN_VIET &&
        r.quyen === 10 &&
        r.tap === 1 &&
        r.trang === 837 &&
        r.daXacMinh,
    ) ||
    !sourceQ10.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.HAN_BAN &&
        r.quyen === 10 &&
        r.ghiChu?.includes('WYG_010-76b') &&
        r.daXacMinh,
    ) ||
    original?.tieuDeHan !== '補垣塞穴' ||
    original.trangHanMoDau !== '22a' ||
    original.nenHan !== '宜滿日閉日' ||
    original.kyHan !== '忌月破劫煞災煞月煞月刑月厭四廢九坎土府土符地囊土王用事後止忌補垣' ||
    scopeOriginal.length !== 1 ||
    scopeOriginal[0]?.chuHanNguon !== '止忌補垣' ||
    scopeOriginal[0].phiaVanBanHan !== 'JI' ||
    scopeOriginal[0].dauHieuPhamVi !== '止忌' ||
    scopeOriginal[0].tenViecConHan !== '補垣' ||
    scopeOriginal[0].dieuKien.loai !== 'CHUA_KHOA'
  ) {
    throw new Error('Q10 PC26: mất Hán/Việt hoặc biến phạm vi 補垣 thành việc toàn mục');
  }
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC26: chỉ nhận một bundle Hán–Việt đã khóa nguồn');
  }
  const row = b.q11.theoMuc[57];
  const cert = row?.chungNhanTronMenhDeNguon;
  const scope = row?.menhDeCoPhamVi;
  const last = cert?.cacMenhDeKy.at(-1);
  const three = cert?.cacMenhDeKy.slice(-4, -1);
  if (
    row?.maMucNguon !== 'Q11:SECTION_58' ||
    row.tenHan !== '補垣塞穴' ||
    cert?.maMucNguon !== row.maMucNguon ||
    cert.tenHan !== row.tenHan ||
    cert.trangViet !== 859 ||
    cert.trangHanMoDau !== '22a' ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    cert.cacMenhDeNen.length !== 2 ||
    cert.cacMenhDeNen[0]?.chuHan !== '滿日' ||
    cert.cacMenhDeNen[1]?.chuHan !== '閉日' ||
    cert.soMenhDeKyGoc !== 12 ||
    cert.cacMenhDeKy.length !== 12 ||
    three?.map((x) => x.chuHan).join('') !== '土府土符地囊' ||
    last?.chuHan !== '土王用事後' ||
    last.loai !== 'THO_VUONG' ||
    last.maDieuKienNguon !== 'Q11:SECTION_58:AFTER_EARTH_REIGN' ||
    last.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' ||
    scope?.length !== 1 ||
    scope[0]?.chuHanNguon !== scopeOriginal[0].chuHanNguon ||
    scope[0].maMucNguon !== 'Q11:SECTION_58' ||
    scope[0].tenViecConHan !== '補垣' ||
    scope[0].phiaVanBanHan !== 'JI' ||
    scope[0].dauHieuPhamVi !== '止忌' ||
    scope[0].ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' ||
    scope[0].duocKetLuanNgay !== false
  ) {
    throw new Error(
      'Q10 PC26: giả mệnh đề phạm vi §58, chứng cứ 土府/土符/地囊 hoặc Thổ Vượng SAU',
    );
  }
  return {
    maKhoan: 'Q10:PHO_CHU_26',
    ngayDanSu: b.q10.ngay.ngayDanSu,
    trangVietQ10: 837,
    trangHanQ10: '76b',
    maMucNguonQ11: 'Q11:SECTION_58',
    trangVietQ11: 859,
    trangHanQ11: '22a',
    chiKyBoTuong: {
      cauHanQ10: '土府土符地囊止註忌補垣',
      cauHanQ11: '止忌補垣',
      viecCon: '補垣',
      nguPhapPhamVi: 'CHUA_KHOA_GIOI_HAN_VIEC_CON',
      nguonYeuToKy: ['土府', '土符', '地囊'],
      ketQuaYeuToKy: three.map((x) => ({
        chuHan: x.chuHan as '土府' | '土符' | '地囊',
        ketQua: x.ketQuaDieuKien,
      })),
      duocPhepGhiKy: false,
    },
    khongNenLapLo: {
      cauHanQ10: '亦不註宜塞穴',
      viecCon: '塞穴',
      duocPhepBoChuNen: false,
    },
    nguonMucGop: {
      soNghiGoc: 2,
      soKyGoc: 12,
      thoVuongSau: '土王用事後',
      ketQuaThoVuongSau: 'CHUA_DU_CHUNG_CU',
      maDieuKienThoVuongSau: 'Q11:SECTION_58:AFTER_EARTH_REIGN',
      soKyDocDuoc: cert.cacMenhDeKy.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      daKhoaVanBanHaiChungBan: true,
    },
    duocKetLuanNgay: false,
  };
}

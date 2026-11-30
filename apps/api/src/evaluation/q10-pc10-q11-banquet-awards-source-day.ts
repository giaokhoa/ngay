import { DiaChi } from '../calendar/domain/earthly-branch';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { QUAN_HE_CHAN_NEN_Q10 } from './q10-annotation-priority-proof';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type TrangThaiNguon = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];

/** PC10 has an unambiguous fixed 酉日 Kị in original Q10 and Q11 §16.
 * This is a source witness, not a permission to annotate §15 Yi while
 * other Q10 exception/balancing clauses are unimplemented.
 */
export interface ChungCuPC10YenHoiKhanhThuongTheoNgay {
  maKhoan: 'Q10:PHO_CHU_10';
  trangVietQ10: 835;
  trangHanQ10: '74b';
  maNguonKyYenHoi: 'Q11:SECTION_16';
  maDichKhanhThuong: 'Q11:SECTION_15';
  trangVietQ11: 848;
  chuHanKichHoat: '酉日';
  ketQuaNgayDau: TrangThaiNguon;
  chungNhanNguonKyChinhXac: true;
  tinhTrangPhoChu: 'CHUA_CO_TOAN_BO_ORACLE_Q10';
  duocPhepBoChuNen: false;
  duocKetLuanNgay: false;
}

/** One-day original-source proof with ONE shared calendar kernel. */
export function doiChieuPC10YenHoiKhanhThuongTheoNgay(
  bundle: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC10YenHoiKhanhThuongTheoNgay> {
  const q10 = DIEU_LE_PHO_CHU_Q10[9];
  const reg = MUC_NGUON_PHO_CHU_Q10[9];
  const relation = QUAN_HE_CHAN_NEN_Q10.filter((x) => x.maKhoan === 'Q10:PHO_CHU_10');
  const h15 = layNguyenVanHanMucQ11('Q11:SECTION_15');
  const h16 = layNguyenVanHanMucQ11('Q11:SECTION_16');
  if (
    q10?.so !== 10 ||
    q10.ma !== 'Q10:PHO_CHU_10' ||
    q10.trangViet !== 835 ||
    q10.trangHan.length !== 1 ||
    q10.trangHan[0] !== '74b' ||
    q10.nguyenVanHan !== '凡酉日忌宴㑹亦不註宜慶賜賞賀' ||
    reg?.ma !== q10.ma ||
    reg.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    reg.thamChieu.length !== 2 ||
    !reg.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.BAN_VIET &&
        r.quyen === 10 &&
        r.tap === 1 &&
        r.trang === 835 &&
        r.daXacMinh,
    ) ||
    !reg.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.HAN_BAN &&
        r.quyen === 10 &&
        r.ghiChu?.includes('WYG_010-74b') &&
        r.daXacMinh,
    ) ||
    relation.length !== 1 ||
    relation[0]?.maKyNguon !== 'Q11:SECTION_16' ||
    relation[0]?.maNenBiChan.length !== 1 ||
    relation[0]?.maNenBiChan[0] !== 'Q11:SECTION_15' ||
    relation[0]?.dieuKienNguonHan !== '酉日忌宴㑹' ||
    relation[0]?.canNguCanNgayRieng !== true ||
    h15?.tieuDeHan !== '慶賜賞賀' ||
    h15.trangHanMoDau !== '10a' ||
    !h15.nenHan?.endsWith('開日') ||
    h16?.tieuDeHan !== '宴會(㑹親友同/)' ||
    h16.trangHanMoDau !== '10b' ||
    !h16.kyHan.endsWith('酉日')
  ) {
    throw new Error('Q10 PC10: nguồn hoặc chiều Kị Yến hội → không chú Nên Khánh thưởng bị sai');
  }
  if (
    bundle.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bundle.q11.theoMuc.length !== 73 ||
    bundle.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11'
  ) {
    throw new Error('Q10 PC10: chỉ chấp nhận một bundle nguồn Q10/Q11 cùng ngày');
  }
  const awards = bundle.q11.theoMuc[14];
  const banquet = bundle.q11.theoMuc[15];
  const a = awards?.chungNhanTronMenhDeNguon;
  const b = banquet?.chungNhanTronMenhDeNguon;
  const dau = b?.cacMenhDeKy.at(-1);
  if (
    awards?.maMucNguon !== 'Q11:SECTION_15' ||
    banquet?.maMucNguon !== 'Q11:SECTION_16' ||
    awards.tenHan !== '慶賜賞賀' ||
    banquet.tenHan !== '宴會' ||
    a?.tenHan !== awards.tenHan ||
    b?.tenHan !== banquet.tenHan ||
    a.maMucNguon !== awards.maMucNguon ||
    b.maMucNguon !== banquet.maMucNguon ||
    !a.daKhoaVanBanHaiChungBan ||
    !b.daKhoaVanBanHaiChungBan ||
    a.trangViet !== 848 ||
    b.trangViet !== 848 ||
    a.trangHanMoDau !== '10a' ||
    b.trangHanMoDau !== '10b' ||
    a.cacMenhDeNen.length !== 15 ||
    b.cacMenhDeNen.length !== 18 ||
    a.soMenhDeKyGoc !== 12 ||
    b.soMenhDeKyGoc !== 13 ||
    b.cacMenhDeKy.length !== 13 ||
    dau?.chuHan !== '酉日' ||
    dau.loai !== 'CHI_NGAY' ||
    // 酉日 is fixed by the date's Chi even if a monthly Jie occurs.
    dau.ketQuaDieuKien !==
      (bundle.q10.ngay.chiNgay === DiaChi.DAU ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN') ||
    a.duocKetLuanNgay !== false ||
    b.duocKetLuanNgay !== false
  ) {
    throw new Error('Q10 PC10: chứng cứ Kị 酉日 hoặc chứng nhận nguyên văn Q11 bị giả');
  }
  return {
    maKhoan: 'Q10:PHO_CHU_10',
    trangVietQ10: 835,
    trangHanQ10: '74b',
    maNguonKyYenHoi: 'Q11:SECTION_16',
    maDichKhanhThuong: 'Q11:SECTION_15',
    trangVietQ11: 848,
    chuHanKichHoat: '酉日',
    ketQuaNgayDau: dau.ketQuaDieuKien,
    chungNhanNguonKyChinhXac: true,
    tinhTrangPhoChu: 'CHUA_CO_TOAN_BO_ORACLE_Q10',
    duocPhepBoChuNen: false,
    duocKetLuanNgay: false,
  };
}

import { DiaChi } from '../calendar/domain/earthly-branch';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { QUAN_HE_CHAN_NEN_Q10 } from './q10-annotation-priority-proof';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type KetQuaNguonQ11 = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];

/**
 * The Q10 source has undelimited 天狗寅日, as does Q11 §1.
 * Q4's 天狗 has a *different* month/day table than literal 寅日.
 * A comma, OR or AND here would be an invention; two original
 * independent predicate witnesses can be exposed without authorizing
 * any suppression of Yi on §2/§3.
 */
export interface ChungCuPC07TeTuCauPhucCauTu {
  maKhoan: 'Q10:PHO_CHU_07';
  trangHanQ10: '74a';
  trangVietQ10: 835;
  maNguonKyTeTu: 'Q11:SECTION_01';
  maDichCauPhuc: 'Q11:SECTION_02';
  maDichCauTu: 'Q11:SECTION_03';
  trangVietQ11: 844;
  /** Preserve original token order, not an interpreted AND/OR. */
  chuNguonKy: '天狗寅日';
  dieuKienThienCau: KetQuaNguonQ11;
  dieuKienNgayDan: KetQuaNguonQ11;
  nguPhapKetHop: 'CHUA_KHOA_TO_HOP_THIEN_CAU_VA_NGAY_DAN';
  duocPhepBoChuNen: false;
  duocKetLuanNgay: false;
}

/** Cross-book source-only projection of ONE existing Q10/Q11 date kernel. */
export function doiChieuPC07TeTuCauPhucCauTuTheoNgay(
  bundle: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC07TeTuCauPhucCauTu> {
  const clause = DIEU_LE_PHO_CHU_Q10[6];
  const sourceRecord = MUC_NGUON_PHO_CHU_Q10[6];
  const relation = QUAN_HE_CHAN_NEN_Q10.filter((r) => r.maKhoan === 'Q10:PHO_CHU_07');
  const hanQ11 = layNguyenVanHanMucQ11('Q11:SECTION_01');
  if (
    clause?.so !== 7 ||
    clause.ma !== 'Q10:PHO_CHU_07' ||
    clause.trangViet !== 835 ||
    clause.trangHan.length !== 1 ||
    clause.trangHan[0] !== '74a' ||
    clause.nguyenVanHan !== '凡天狗寅日忌祭祀不註宜求福祈嗣' ||
    sourceRecord?.ma !== clause.ma ||
    sourceRecord.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    sourceRecord.thamChieu.length !== 2 ||
    !sourceRecord.thamChieu.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.BAN_VIET &&
        ref.quyen === 10 &&
        ref.tap === 1 &&
        ref.trang === 835 &&
        ref.daXacMinh,
    ) ||
    !sourceRecord.thamChieu.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.HAN_BAN &&
        ref.quyen === 10 &&
        ref.ghiChu?.includes('WYG_010-74a') &&
        ref.daXacMinh,
    ) ||
    relation.length !== 1 ||
    relation[0]?.maKyNguon !== 'Q11:SECTION_01' ||
    relation[0]?.maNenBiChan.length !== 2 ||
    relation[0]?.maNenBiChan[0] !== 'Q11:SECTION_02' ||
    relation[0]?.maNenBiChan[1] !== 'Q11:SECTION_03' ||
    relation[0]?.dieuKienNguonHan !== '天狗寅日忌祭祀' ||
    relation[0]?.canNguCanNgayRieng !== true ||
    hanQ11?.kyHan !== '忌天狗寅日' ||
    hanQ11.trangHanMoDau !== '6a'
  ) {
    throw new Error('Q10 PC07: nguồn Q10/Q11 hoặc chiều Tế tự → Cầu phúc/Cầu tự không còn khớp');
  }

  if (
    bundle.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bundle.q11.theoMuc.length !== 73 ||
    bundle.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11'
  ) {
    throw new Error('Q10 PC07: chỉ đọc kernel nguồn Q10/Q11 cùng ngày và một lượt tính yếu tố');
  }
  const [ritual, blessing, child] = bundle.q11.theoMuc;
  const r = ritual?.chungNhanTronMenhDeNguon;
  const b = blessing?.chungNhanTronMenhDeNguon;
  const c = child?.chungNhanTronMenhDeNguon;
  const thienCau = r?.cacMenhDeKy[0];
  const dan = r?.cacMenhDeKy[1];
  if (
    ritual?.maMucNguon !== 'Q11:SECTION_01' ||
    blessing?.maMucNguon !== 'Q11:SECTION_02' ||
    child?.maMucNguon !== 'Q11:SECTION_03' ||
    ritual.tenHan !== '祭祀' ||
    blessing.tenHan !== '祈福' ||
    child.tenHan !== '求嗣' ||
    r?.tenHan !== ritual.tenHan ||
    b?.tenHan !== blessing.tenHan ||
    c?.tenHan !== child.tenHan ||
    r.maMucNguon !== ritual.maMucNguon ||
    b.maMucNguon !== blessing.maMucNguon ||
    c.maMucNguon !== child.maMucNguon ||
    !r.daKhoaVanBanHaiChungBan ||
    !b.daKhoaVanBanHaiChungBan ||
    !c.daKhoaVanBanHaiChungBan ||
    r.trangViet !== 844 ||
    b.trangViet !== 844 ||
    c.trangViet !== 844 ||
    r.trangHanMoDau !== '6a' ||
    b.trangHanMoDau !== '6a' ||
    c.trangHanMoDau !== '6b' ||
    r.soMenhDeKyGoc !== 2 ||
    b.soMenhDeKyGoc !== 14 ||
    c.soMenhDeKyGoc !== 14 ||
    b.cacMenhDeKy.length !== 15 ||
    c.cacMenhDeKy.length !== 14 ||
    r.cacMenhDeKy.length !== 2 ||
    thienCau?.chuHan !== '天狗' ||
    dan?.chuHan !== '寅日' ||
    thienCau.loai !== 'YEU_TO' ||
    dan.loai !== 'CHI_NGAY' ||
    b.cacMenhDeKy[14]?.loai !== 'CHUA_KHOA' ||
    b.cacMenhDeKy[14]?.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' ||
    c.cacMenhDeKy.some((x) => x.loai === 'CHUA_KHOA') ||
    r.duocKetLuanNgay !== false ||
    b.duocKetLuanNgay !== false ||
    c.duocKetLuanNgay !== false ||
    // Independently compare the two clause statuses to the SAME Q10
    // date kernel. Q4's verified 天狗 is 申-month 戌-day only; the separate
    // literal 寅日 remains readable on every civil date, including Jie.
    thienCau.ketQuaDieuKien !==
      (bundle.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0
        ? 'CHUA_DU_CHUNG_CU'
        : bundle.q10.ngay.chiThangTaiGiuaNgay === DiaChi.THAN &&
            bundle.q10.ngay.chiNgay === DiaChi.TUAT
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN') ||
    dan.ketQuaDieuKien !==
      (bundle.q10.ngay.chiNgay === DiaChi.DAN ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN')
  ) {
    throw new Error('Q10 PC07: thiếu chứng nhận nguyên tố Q11 hoặc bị giả hai điều kiện 天狗/寅日');
  }
  return {
    maKhoan: 'Q10:PHO_CHU_07',
    trangHanQ10: '74a',
    trangVietQ10: 835,
    maNguonKyTeTu: 'Q11:SECTION_01',
    maDichCauPhuc: 'Q11:SECTION_02',
    maDichCauTu: 'Q11:SECTION_03',
    trangVietQ11: 844,
    chuNguonKy: '天狗寅日',
    dieuKienThienCau: thienCau.ketQuaDieuKien,
    dieuKienNgayDan: dan.ketQuaDieuKien,
    nguPhapKetHop: 'CHUA_KHOA_TO_HOP_THIEN_CAU_VA_NGAY_DAN',
    duocPhepBoChuNen: false,
    duocKetLuanNgay: false,
  };
}

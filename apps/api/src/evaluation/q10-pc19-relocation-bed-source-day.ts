import { DiaChi } from '../calendar/domain/earthly-branch';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { LoaiNguon } from '../sources/source-reference';
import { LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11 } from './q10-q11-source-link-graph';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

export interface ChungCuPC19DiChuyenAnGiuong {
  maKhoan: 'Q10:PHO_CHU_19';
  ngayDanSu: string;
  trangVietQ10: 836;
  trangHanQ10: '75b';
  idDiChuyen: 'Q11:SECTION_29';
  idAnGiuong: 'Q11:SECTION_31';
  /** Exactly two directions, NOT a new third activity from 移徙同. */
  haiChieu: readonly [
    readonly ['Q11:SECTION_29', 'Q11:SECTION_31'],
    readonly ['Q11:SECTION_31', 'Q11:SECTION_29'],
  ];
  chungCuDiChuyen: {
    trangVietQ11: 852;
    trangHanQ11: '14b';
    soNghi: 14;
    soKy: 15;
    coHaiYeuToDichMaThienMaRieng: true;
    soKyDocDuoc: number;
  };
  chungCuAnGiuong: {
    trangVietQ11: 852;
    trangHanQ11: '15a';
    soNghi: 1;
    soKy: 14;
    ngayThanKyNguon: '申日';
    ketQuaNgayThan: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN';
    soKyDocDuoc: number;
  };
  canBangCatHung: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
  ducVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY';
  duocPhepBoChuKy: false;
  duocKetLuanNgay: false;
}

/** Two directed edges, but NEVER a bidirectional good-day verdict. */
export function doiChieuPC19DiChuyenAnGiuongTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC19DiChuyenAnGiuong> {
  const clause = DIEU_LE_PHO_CHU_Q10[18];
  const record = MUC_NGUON_PHO_CHU_Q10[18];
  const edges = LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.filter(
    (x) => x.maKhoanQ10 === 'Q10:PHO_CHU_19',
  );
  if (
    clause?.so !== 19 ||
    clause.ma !== 'Q10:PHO_CHU_19' ||
    clause.trangViet !== 836 ||
    clause.trangHan.length !== 1 ||
    clause.trangHan[0] !== '75b' ||
    clause.nguyenVanHan !==
      '凡吉凶相抵不註忌般移亦不註忌安牀不註忌安牀亦不註忌般移如遇徳猶忌之日則仍註忌' ||
    record?.ma !== clause.ma ||
    record.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    record.thamChieu.length !== 2 ||
    !record.thamChieu.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.BAN_VIET &&
        ref.quyen === 10 &&
        ref.tap === 1 &&
        ref.trang === 836 &&
        ref.daXacMinh,
    ) ||
    !record.thamChieu.some(
      (ref) =>
        ref.loaiNguon === LoaiNguon.HAN_BAN &&
        ref.quyen === 10 &&
        ref.ghiChu?.includes('WYG_010-75b') &&
        ref.daXacMinh,
    ) ||
    edges.length !== 2 ||
    edges[0]?.maDungSuNguon !== 'Q11:SECTION_29' ||
    edges[0].maDungSuDich !== 'Q11:SECTION_31' ||
    edges[1]?.maDungSuNguon !== 'Q11:SECTION_31' ||
    edges[1].maDungSuDich !== 'Q11:SECTION_29' ||
    edges.some(
      (x) =>
        x.dieuKien !== 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY' ||
        x.phep !== 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN' ||
        x.ngoaiLe !== 'GAP_DUC_VAN_KY_THI_GIU_KY' ||
        x.choPhepRuntime !== false,
    )
  ) {
    throw new Error('Q10 PC19 thiếu nguyên văn/2 hướng Q11 hoặc ngoại lệ Đức vẫn Kị');
  }
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC19 chỉ đọc một bundle Q10/Q11 đã khóa nguồn');
  }
  const move = b.q11.theoMuc[28];
  const bed = b.q11.theoMuc[30];
  const m = move?.chungNhanTronMenhDeNguon;
  const a = bed?.chungNhanTronMenhDeNguon;
  const last = a?.cacMenhDeKy.at(-1);
  if (
    move?.maMucNguon !== 'Q11:SECTION_29' ||
    move.tenHan !== '般移' ||
    bed?.maMucNguon !== 'Q11:SECTION_31' ||
    bed.tenHan !== '安牀' ||
    m?.maMucNguon !== move.maMucNguon ||
    a?.maMucNguon !== bed.maMucNguon ||
    m.tenHan !== move.tenHan ||
    a.tenHan !== bed.tenHan ||
    !m.daKhoaVanBanHaiChungBan ||
    !a.daKhoaVanBanHaiChungBan ||
    m.trangViet !== 852 ||
    a.trangViet !== 852 ||
    m.trangHanMoDau !== '14b' ||
    a.trangHanMoDau !== '15a' ||
    m.cacMenhDeNen.length !== 14 ||
    m.soMenhDeKyGoc !== 15 ||
    m.cacMenhDeKy.length !== 15 ||
    a.cacMenhDeNen.length !== 1 ||
    a.cacMenhDeNen[0]?.chuHan !== '危日' ||
    a.soMenhDeKyGoc !== 14 ||
    a.cacMenhDeKy.length !== 14 ||
    !m.cacMenhDeNen.some((x) => x.chuHan === '驛馬') ||
    !m.cacMenhDeNen.some((x) => x.chuHan === '天馬') ||
    m.cacMenhDeKy.at(-1)?.chuHan !== '往亡' ||
    last?.chuHan !== '申日' ||
    last.loai !== 'CHI_NGAY' ||
    last.ketQuaDieuKien !==
      (b.q10.ngay.chiNgay === DiaChi.THAN ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN') ||
    m.duocKetLuanNgay !== false ||
    a.duocKetLuanNgay !== false
  ) {
    throw new Error('Q10 PC19 chứng thư nguồn Q11 §29/§31 sai hoặc bị giả ngày Thân');
  }
  return {
    maKhoan: 'Q10:PHO_CHU_19',
    ngayDanSu: b.q10.ngay.ngayDanSu,
    trangVietQ10: 836,
    trangHanQ10: '75b',
    idDiChuyen: 'Q11:SECTION_29',
    idAnGiuong: 'Q11:SECTION_31',
    haiChieu: [
      ['Q11:SECTION_29', 'Q11:SECTION_31'],
      ['Q11:SECTION_31', 'Q11:SECTION_29'],
    ],
    chungCuDiChuyen: {
      trangVietQ11: 852,
      trangHanQ11: '14b',
      soNghi: 14,
      soKy: 15,
      coHaiYeuToDichMaThienMaRieng: true,
      soKyDocDuoc: m.cacMenhDeKy.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
    },
    chungCuAnGiuong: {
      trangVietQ11: 852,
      trangHanQ11: '15a',
      soNghi: 1,
      soKy: 14,
      ngayThanKyNguon: '申日',
      ketQuaNgayThan: last.ketQuaDieuKien,
      soKyDocDuoc: a.cacMenhDeKy.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
    },
    canBangCatHung: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
    ducVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
    duocPhepBoChuKy: false,
    duocKetLuanNgay: false,
  };
}

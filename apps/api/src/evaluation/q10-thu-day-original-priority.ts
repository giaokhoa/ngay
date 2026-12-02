import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Q10 收日: Hán WYG_010-34b..36a; Vietnamese I printed p794–796.
 * Source prioritization is month-specific and PRECEDES generic
 * six-grade weighing. These are ORIGINAL Q11 Ji clauses, not final Ji.
 */
export type KetQuaNhanToChuDaoThuQ10 =
  | 'NHAN_TO_Q11_KHOP_KY_GOC'
  | 'NHAN_TO_Q11_KHONG_KHOP'
  | 'CHUA_DU_CHUNG_CU_Q11'
  | 'NGUYEN_MUC_Q11_KHONG_CO_NHAN_TO_KY_NAY'
  | 'KHONG_DU_DIEU_KIEN_XET_NHAN_TO';

export interface ChungCuNgayThuChuDaoQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-34b..36a';
  trangViet: readonly [794, 795, 796];
  trangHan: readonly ['34b', '35a', '35b', '36a'];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThai:
    | 'KHONG_PHAI_NGAY_THU'
    | 'THU_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY'
    | 'THU_THEO_KIEP_SAT'
    | 'THU_THEO_NGUYET_HINH'
    | 'THU_CO_DAI_THOI_CON_DUC_NGOAI_LE'
    | 'THU_THIN_MUI_CAN_DUC_NGOAI_LE';
  nhanToChuDao: '劫煞' | '月刑' | '大時' | null;
  ketQuaNhanToTheoViec: KetQuaNhanToChuDaoThuQ10;
  /** Original Q11 occurrence, including UNKNOWN, never inferred from its absence. */
  soLanNhanToTrongKyGocQ11: number;
  /** Dedicated Thu source precedence, not a computed final six-grade class. */
  daXacDinhHangSauDang: false;
  daKhoaNgoaiLeDuc: false;
  duocPhepGhiNenKy: false;
  duocKetLuanNgay: false;
}

const SOURCE = {
  shaQ10: '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
  shaQ11: 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
  thuKiep: '寅申巳亥月值刼煞從刼煞論',
  thuHinh: '夘月又值月刑從月刑論',
  thuHinhSuuTuat: '丑戌月無他吉而值月刑',
  thuDaiThoi: '子午夘酉月值大時',
  thuThinMui: '辰未月與德合併止忌安撫',
} as const;

function doiChieuNguon(): void {
  if (
    HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10)?.sha256 !== SOURCE.shaQ10 ||
    HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11)?.sha256 !== SOURCE.shaQ11 ||
    !SOURCE.thuKiep.includes('刼煞') ||
    !SOURCE.thuHinh.includes('月刑') ||
    !SOURCE.thuHinhSuuTuat.includes('丑戌') ||
    !SOURCE.thuDaiThoi.includes('大時') ||
    !SOURCE.thuThinMui.includes('與德合併')
  )
    throw new Error('Q10 ngày Thu: không đủ bản gốc Hán/Vietnamese');
}

/**
 * Check ONE day/use through the SAME single-factor-pass Q10/Q11 source.
 * Q10 explicitly follows one named factor in ten month branches, but
 * even a matched factor is NOT blanket Ji/permission to suppress Yi.
 */
export function doiChieuNgayThuChuDaoQ10TheoViec(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
  maMucNguonQ11: string,
): ReadOnlyChungCuThuQ10 {
  doiChieuNguon();
  const month = b.q10.ngay.chiThangTaiGiuaNgay;
  const tru = b.q10.ngay.trucTaiGiuaNgay;
  const hasJie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  const source = b.q11.theoMuc.find((x) => x.maMucNguon === maMucNguonQ11);
  const cert = source?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(maMucNguonQ11);
  if (
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(maMucNguonQ11) ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !source ||
    !cert ||
    !original ||
    cert.maMucNguon !== maMucNguonQ11 ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.chuHanKy !== original.kyHan ||
    cert.duocKetLuanNgay !== false
  )
    throw new Error('Q10 ngày Thu: Q11 sai mục gốc/nguồn hoặc ngày khác');

  let status: ChungCuNgayThuChuDaoQ10['trangThai'] = 'KHONG_PHAI_NGAY_THU';
  let factor: ChungCuNgayThuChuDaoQ10['nhanToChuDao'] = null;
  let code: MaYeuTo | null = null;
  if (hasJie) status = 'THU_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY';
  else if (tru === ThapNhiTruc.THU) {
    if ([DiaChi.DAN, DiaChi.THAN, DiaChi.TI, DiaChi.HOI].includes(month)) {
      status = 'THU_THEO_KIEP_SAT';
      factor = '劫煞';
      code = MaYeuTo.KIEP_SAT;
    } else if ([DiaChi.MAO, DiaChi.SUU, DiaChi.TUAT].includes(month)) {
      status = 'THU_THEO_NGUYET_HINH';
      factor = '月刑';
      code = MaYeuTo.NGUYET_HINH;
    } else if ([DiaChi.TY, DiaChi.NGO, DiaChi.DAU].includes(month)) {
      status = 'THU_CO_DAI_THOI_CON_DUC_NGOAI_LE';
      factor = '大時';
      code = MaYeuTo.DAI_THOI;
    } else if ([DiaChi.THIN, DiaChi.MUI].includes(month)) {
      status = 'THU_THIN_MUI_CAN_DUC_NGOAI_LE';
    } else throw new Error('Q10 ngày Thu: thiếu tháng tiết trong 12 tháng');
  }
  const rows = factor === null ? [] : cert.cacMenhDeKy.filter((x) => x.chuHan === factor);
  if (
    rows.length > 1 ||
    rows.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== code ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 ngày Thu: Q11 tráo nhân tố Kị gốc');
  const result: KetQuaNhanToChuDaoThuQ10 = !factor
    ? 'KHONG_DU_DIEU_KIEN_XET_NHAN_TO'
    : !rows.length
      ? 'NGUYEN_MUC_Q11_KHONG_CO_NHAN_TO_KY_NAY'
      : rows[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
        ? 'NHAN_TO_Q11_KHOP_KY_GOC'
        : rows[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
          ? 'NHAN_TO_Q11_KHONG_KHOP'
          : 'CHUA_DU_CHUNG_CU_Q11';
  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    muiGio: b.q10.ngay.muiGio,
    maMucNguonQ11,
    maNguon: 'Q10:WYG_010-34b..36a',
    trangViet: [794, 795, 796],
    trangHan: ['34b', '35a', '35b', '36a'],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: tru,
    trangThai: status,
    nhanToChuDao: factor,
    ketQuaNhanToTheoViec: result,
    soLanNhanToTrongKyGocQ11: rows.length,
    daXacDinhHangSauDang: false,
    daKhoaNgoaiLeDuc: false,
    duocPhepGhiNenKy: false,
    duocKetLuanNgay: false,
  };
}
export type ReadOnlyChungCuThuQ10 = Readonly<ChungCuNgayThuChuDaoQ10>;

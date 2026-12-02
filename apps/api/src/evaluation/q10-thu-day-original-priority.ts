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
  /** Q10 Thu months Tý/Ngọ expect 月德合; Dậu expects 月德.
   * Source Q5 factor truth is independently certified through Q11 §9.
   */
  ducNguonQ5: null | Readonly<{
    chuHanQ11: '月徳合' | '月徳';
    trangVietQ5: 400 | 395;
    maYeuToQ5: MaYeuTo.NGUYET_DUC_HOP | MaYeuTo.NGUYET_DUC;
    ketQuaMenhDeQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    nhanDinhQ10:
      | 'DA_KHOA_GAP_DUC_CHO_QUY_TAC_THU_KHONG_DONG_CHU_NEN_KY'
      | 'KHONG_GAP_DUC_NGUON_THEO_NGAY_THU'
      | 'CHUA_KHOA_DUC_THEO_NGAY_THU';
    /** Even with confirmed Đức, cannot resolve WHICH Yi/Ji for an activity. */
    duocPhepGhiNenKy: false;
  }>;
  /** Q10 says 凡所忌者則不註宜所宜者亦不註忌 when the named virtue matches.
   * This activates the *rule*, never decides an original Q11 activity.
   */
  duocKichHoatQuyTacThuKhongDongChuNenKy: boolean;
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
  thuDuc: '子午月與月德合併酉月與月德併凡所忌者則不註宜所宜者亦不註忌',
} as const;

function doiChieuNguon(): void {
  if (
    HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10)?.sha256 !== SOURCE.shaQ10 ||
    HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11)?.sha256 !== SOURCE.shaQ11 ||
    !SOURCE.thuKiep.includes('刼煞') ||
    !SOURCE.thuHinh.includes('月刑') ||
    !SOURCE.thuHinhSuuTuat.includes('丑戌') ||
    !SOURCE.thuDaiThoi.includes('大時') ||
    !SOURCE.thuThinMui.includes('與德合併') ||
    !SOURCE.thuDuc.includes('凡所忌者則不註宜所宜者亦不註忌')
  )
    throw new Error('Q10 ngày Thu: không đủ bản gốc Hán/Vietnamese');
}

/**
 * Check ONE day/use through the SAME single-factor-pass Q10/Q11 source.
 * Q10 explicitly follows one named factor in ten month branches, but
 * even a matched factor is NOT blanket Ji/permission to suppress Yi.
 */
export function doiChieuNgayThuChuDaoQ10TheoViec(
  b: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      'q10' | 'q11' | 'bonYeuToNguonQ5ChoPC31' | 'phamVi' | 'soLanTinhYeuToNgay'
    >
  >,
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
  // Q10 source-specific virtue of Thu + 大時: only the three branches
  // 子, 午, 酉. Mão has 月刑 priority, so no borrowed DaiThoi virtue.
  const virtueCode: MaYeuTo.NGUYET_DUC_HOP | MaYeuTo.NGUYET_DUC | null =
    !hasJie && tru === ThapNhiTruc.THU
      ? [DiaChi.TY, DiaChi.NGO].includes(month)
        ? MaYeuTo.NGUYET_DUC_HOP
        : month === DiaChi.DAU
          ? MaYeuTo.NGUYET_DUC
          : null
      : null;
  let virtue: ChungCuNgayThuChuDaoQ10['ducNguonQ5'] = null;
  if (virtueCode !== null) {
    const han: '月徳合' | '月徳' = virtueCode === MaYeuTo.NGUYET_DUC_HOP ? '月徳合' : '月徳';
    // §9's original Yi factor is a SHARED Q5 calendar predicate,
    // not a borrowed per-activity Ji. Q5 source presence is locked.
    const q5 = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
    const factors = q5?.cacMenhDeNen.filter((x) => x.chuHan === han);
    if (
      !q5 ||
      !q5.daKhoaVanBanHaiChungBan ||
      q5.maMucNguon !== 'Q11:SECTION_09' ||
      typeof q5.chuHanNen !== 'string' ||
      !q5.chuHanNen.includes('月徳') ||
      !q5.chuHanNen.includes('月徳合') ||
      factors?.length !== 1 ||
      factors[0]?.loai !== 'YEU_TO' ||
      factors[0].maYeuTo !== virtueCode ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
        factors[0].ketQuaDieuKien,
      )
    )
      throw new Error('Q10 ngày Thu: không có phép chứng Q5 Nguyệt Đức/Hợp riêng đúng tháng');

    // 月徳合 is ALSO independently certified by Q5 original table in
    // PC31 source; agreement is required before claiming the Q10 rule.
    if (virtueCode === MaYeuTo.NGUYET_DUC_HOP) {
      const sourceQ5 = b.bonYeuToNguonQ5ChoPC31;
      const selected = sourceQ5.cacYeuTo.filter((x) => x.ma === MaYeuTo.NGUYET_DUC_HOP);
      if (
        sourceQ5.chiThangTheoTiet !== month ||
        selected.length !== 1 ||
        selected[0]!.ketQuaDieuKien !== factors[0].ketQuaDieuKien ||
        selected[0]!.tenGoc !== '月德合' ||
        selected[0]!.trangVietQ5 !== 400
      )
        throw new Error('Q10 ngày Thu: hai chứng thư Q5 月德合 trái nhau');
    }
    const ket = factors[0].ketQuaDieuKien;
    virtue = {
      chuHanQ11: han,
      trangVietQ5: virtueCode === MaYeuTo.NGUYET_DUC_HOP ? 400 : 395,
      maYeuToQ5: virtueCode,
      ketQuaMenhDeQ5: ket,
      nhanDinhQ10:
        ket === 'KHOP_DIEU_KIEN'
          ? 'DA_KHOA_GAP_DUC_CHO_QUY_TAC_THU_KHONG_DONG_CHU_NEN_KY'
          : ket === 'KHONG_KHOP_DIEU_KIEN'
            ? 'KHONG_GAP_DUC_NGUON_THEO_NGAY_THU'
            : 'CHUA_KHOA_DUC_THEO_NGAY_THU',
      duocPhepGhiNenKy: false,
    };
  }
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
    ducNguonQ5: virtue,
    duocKichHoatQuyTacThuKhongDongChuNenKy: virtue?.ketQuaMenhDeQ5 === 'KHOP_DIEU_KIEN',
    daXacDinhHangSauDang: false,
    daKhoaNgoaiLeDuc: false,
    duocPhepGhiNenKy: false,
    duocKetLuanNgay: false,
  };
}
export type ReadOnlyChungCuThuQ10 = Readonly<ChungCuNgayThuChuDaoQ10>;

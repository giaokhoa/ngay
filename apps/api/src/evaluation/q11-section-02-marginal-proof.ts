import { phanTichNgayDanSu, type NgayDanSu } from '../calendar/civil-date';
import { layMuoNgayUngVienVoLocGocQ5Q9 } from './q11-q5-q9-vo-loc-candidate-negative';
import { layBangThuongSocQ9GhimNguon } from './q11-q6-q9-shangshuo-original-source';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * A2 / issue #441 — source-proof attachment ONLY. No production evaluator,
 * generic Q10 gate, shared bundle change, calendar recomputation or Ji/Yi.
 *
 * §2's parenthesis is ONE open-ended Q10 cross-reference; its individual
 * source operands must NEVER be treated as the truth value of the clause.
 */
export const PHU_CHU_CAU_PHUC_Q11_GOC = '(又忌禄空上朔等日/見鋪註條例餘倣此)' as const;

export const CAC_LOAI_NGOAI_LE_VO_LOC_Q10 = Object.freeze([
  'THIEN_DUC_NGUYET_DUC',
  'DIEN_THUC_NAM_THANG',
  'THAI_DUONG_THEO_TRUNG_KHI',
  'TUE_DUC_HOP_NGUYET_DUC_HOP',
  'THIEN_DUC_HOP_TUE_DUC',
  'TAM_BANG_THIEN_CAN',
  'QUY_HOI_CAN_CHI_CU_TAN',
] as const);

export type LoaiNgoaiLeVoLocQ10 = (typeof CAC_LOAI_NGOAI_LE_VO_LOC_Q10)[number];
export type LyDoChuaKhoaA2 =
  | 'Q5_Q10_CHUA_CHUNG_NGU_CANH_DIEN_THUC_NGOAI_LE'
  | 'Q6_Q9_THIEU_MOC_DOI_CAN_NAM_THANG_1_2'
  | 'Q11_CHU_DANG_NGAY_CHUA_CO_TAP_DONG_KIN'
  | 'Q10_NHOM_NGAY_CO_PHAM_VI_CONG_VIEC_KHAC_NHAU'
  | 'Q10_PC01_PC04_PC06_CHUA_CO_ORACLE_CAN_NEN_KY'
  | 'Q10_PC12_CHUA_CO_ORACLE_CAN_BANG_CAU_PHUC_CAU_TU';

export interface ChungCuPhuChuCauPhucA2 {
  readonly ngayDanSu: NgayDanSu;
  readonly muiGio: string;
  readonly maMucNguon: 'Q11:SECTION_02';
  readonly chuHanToanCau: typeof PHU_CHU_CAU_PHUC_Q11_GOC;
  readonly cauTruc: Readonly<{
    toanHangVoLoc: '禄空';
    toanHangThuongSoc: '上朔';
    phanDuChuaDong: '等日';
    chiDanQ10: '見鋪註條例餘倣此';
    dayLaMotPhuChu: true;
  }>;
  readonly vanBan: Readonly<{
    vietQ5: 'T1_Q5_IN455_456_PDF462_463';
    vietQ6: 'T1_Q6_IN556_557_PDF563_564';
    vietQ10: 'T1_Q10_IN825_828_835_837_PDF832_835_842_844';
    vietQ11: 'T1_Q11_IN844_PDF851';
    hanQ5: 'WYG_005-54b..55b';
    hanQ6: 'WYG_006-70b..71a';
    hanQ9: 'WYG_009-33a..33b';
    hanQ10VoLoc: 'WYG_010-67a..68b';
    hanQ10NgayKhac: 'WYG_010-69a..69b';
    hanQ10PhoChu: 'WYG_010-73b..74b';
    hanQ11: 'WYG_011-6a..6b';
  }>;
  readonly voLoc: Readonly<{
    trangThaiToanHang: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    duocQuyetDinhNgoaiLe: false;
    cacLoaiNgoaiLeCanChungMinh: readonly LoaiNgoaiLeVoLocQ10[];
    /** Q10 states that 癸亥 remains 無祿 even when other fill-ins appear. */
    quyHoiCanChiCuTan: boolean;
  }>;
  readonly thuongSoc: Readonly<{
    trangThaiToanHang: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    /** An annual-stem comparison is not a §2 Ji verdict. */
    coCanNamNguonDuocChungMinh: boolean;
    namThangMotHaiChuaQuyetMoc: boolean;
  }>;
  /** Cross-section BOUNDARY only: 5 original 鋪註條例 clauses linked
   * to the §2 usage and exception flow; no per-day balance is authorized.
   */
  readonly dieuKhoanPhoChuLienQuan: readonly Readonly<{
    maKhoan: string;
    trangViet: number;
    trangHan: string;
    chuHanNguon: string;
    ketQuaTheoNgay: 'CHUA_DU_CHUNG_CU';
  }>[];
  readonly nhomLienQuanQ10: readonly ['無禄日', '上朔', '四離', '四絶', '晦日'];
  /** The five named groups are NOT a closed interpretation of 等日. */
  readonly daKhoaHetPhamViDangNgay: false;
  readonly lyDoChuaKhoa: readonly LyDoChuaKhoaA2[];
  readonly trangThaiToanPhuChu: 'CHUA_DU_CHUNG_CU';
  readonly duocPhepPhoChu: false;
  readonly duocKetLuanNgay: false;
}

/** Read one EXISTING same-day source bundle; attach an independent, strictly
 * non-admissible §2 witness. A false operand does not short-circuit 等日.
 */
export function lapChungCuPhuChuCauPhucA2(
  bundle: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      | 'q10'
      | 'q11'
      | 'voLocUngVienQ5Q9'
      | 'thuongSocQ6Q9'
      | 'quanHeCauPhucCauTuPC12'
      | 'soLanTinhYeuToNgay'
    >
  >,
): Readonly<ChungCuPhuChuCauPhucA2> {
  const ngay = bundle.q10.ngay.ngayDanSu;
  const muiGio = bundle.q10.ngay.muiGio;
  const { nam, thang } = phanTichNgayDanSu(ngay);
  const voLoc = bundle.voLocUngVienQ5Q9;
  const thuongSoc = bundle.thuongSocQ6Q9;
  const pc12 = bundle.quanHeCauPhucCauTuPC12;
  const q11 = bundle.q11.theoMuc[1];
  const chuyen = q11?.chungNhanTronMenhDeNguon;
  const loiChu = chuyen?.cacMenhDeKy[14];
  const han = layNguyenVanHanMucQ11('Q11:SECTION_02');
  const pc12Nguon = DIEU_LE_PHO_CHU_Q10[11];
  const cacDieuKhoan = ([1, 4, 5, 6, 12] as const).map((so) => DIEU_LE_PHO_CHU_Q10[so - 1]);
  const chuanKhoan = [
    '凡鋪註萬年書通書先依用事次第察其所宜忌之日於某日下註宜某事某日下註忌某事次按宜忌較量其吉凶之輕重以定去取',
    '凡吉足勝凶從宜不從忌者如遇徳猶忌之事則仍註忌',
    '凡吉凶相抵不註宜亦不註忌者如遇徳猶忌之事則仍註忌',
    '凡徳合赦願月恩四相時徳等日不註忌進人口安牀經絡醖釀開市立劵交易納財開倉庫出貨財如遇徳猶忌及從忌不從宜之日則仍註忌',
    '凡吉凶相抵不註忌祈福亦不註忌求嗣',
  ] as const;
  if (
    cacDieuKhoan.some(
      (c, i) =>
        !c ||
        c.so !== [1, 4, 5, 6, 12][i] ||
        c.nguyenVanHan !== chuanKhoan[i] ||
        c.trangViet !== ([835, 835, 835, 835, 836] as const)[i],
    )
  ) {
    throw new Error('A2: Q10 PC01/04-06/12 đã khác nguyên thư dẫn chéo §2');
  }

  if (
    !muiGio?.trim() ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    voLoc.ngayDanSu !== ngay ||
    voLoc.muiGio !== muiGio ||
    voLoc.maNguon !== 'Q5_Q9_VO_LOC_10_CAN_CHI_CAN_THIET' ||
    voLoc.chuHanQ11PhuChu !== '禄空' ||
    voLoc.phuChuGocQ11Muc02 !== 'CHUA_DU_CHUNG_CU' ||
    voLoc.ngoaiLeDienThucTheoNamThang !== 'CHUA_DU_CHUNG_CU' ||
    voLoc.duocKetLuanNgay !== false ||
    voLoc.duocPhepPhoChu !== false ||
    thuongSoc.ngayDanSu !== ngay ||
    thuongSoc.muiGio !== muiGio ||
    thuongSoc.maNguon !== 'Q6_Q9_THUONG_SOC_YEAR_DAY' ||
    thuongSoc.chuHan !== '上朔' ||
    thuongSoc.phuChuGocQ11Muc02 !== 'CHUA_DU_CHUNG_CU' ||
    thuongSoc.duocPhepPhoChu !== false ||
    thuongSoc.duocKetLuanNgay !== false ||
    voLoc.canChiNgay.can !== thuongSoc.canChiNgay.can ||
    voLoc.canChiNgay.chi !== thuongSoc.canChiNgay.chi ||
    pc12.ngayDanSu !== ngay ||
    pc12.voLocNguon !== voLoc ||
    pc12.thuongSocNguon !== thuongSoc ||
    pc12.maKhoan !== 'Q10:PHO_CHU_12' ||
    pc12.tinhTrangCanBang !== 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10' ||
    pc12.duocPhepPhoChu !== false ||
    pc12.duocKetLuanNgay !== false ||
    pc12Nguon?.nguyenVanHan !== '凡吉凶相抵不註忌祈福亦不註忌求嗣' ||
    q11?.maMucNguon !== 'Q11:SECTION_02' ||
    q11.tenHan !== '祈福' ||
    !chuyen?.daKhoaVanBanHaiChungBan ||
    chuyen.cacMenhDeNen.length !== 16 ||
    chuyen.soMenhDeKyGoc !== 14 ||
    chuyen.cacMenhDeKy.length !== 15 ||
    loiChu?.loai !== 'CHUA_KHOA' ||
    loiChu.maDieuKienNguon !== 'Q11:SECTION_02:PHU_CHU_Q10_CHUA_KHOA' ||
    loiChu.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU' ||
    chuyen.duocKetLuanNgay !== false ||
    han?.kyHan?.includes(PHU_CHU_CAU_PHUC_Q11_GOC) !== true
  ) {
    throw new Error('A2 Q11 §2: cần đúng một bundle nguyên thư UNKNOWN cùng ngày, chưa phô chú');
  }

  // Recheck each named operand against the original fixed Q5/Q9 tables.
  // These are NECESSARY-only checks, NOT a new Q10 or §2 predicate.
  const coUngVienQ5 = layMuoNgayUngVienVoLocGocQ5Q9().some(
    (pair) => pair.can === voLoc.canChiNgay.can && pair.chi === voLoc.canChiNgay.chi,
  );
  const expectedVoLoc =
    nam >= 1900 && nam <= 2100 && !coUngVienQ5 ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU';
  const q9 = layBangThuongSocQ9GhimNguon();
  const coCanNamQ9 = Object.values(q9).some(
    (pair) => pair.can === voLoc.canChiNgay.can && pair.chi === voLoc.canChiNgay.chi,
  );
  const boLocMoiCanNam = thuongSoc.phuDinhNgoaiMuoiCanNam;
  const expectedBatKeNam = coCanNamQ9 ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN';
  const nguonChuaQuyetNam = nam < 1900 || nam > 2100 || thang <= 2;
  const ngayCanNam = thuongSoc.canNamTheoLapXuan === null ? null : q9[thuongSoc.canNamTheoLapXuan];
  const expectedThuongSoc = nguonChuaQuyetNam
    ? 'CHUA_DU_CHUNG_CU'
    : ngayCanNam?.can === thuongSoc.canChiNgay.can && ngayCanNam?.chi === thuongSoc.canChiNgay.chi
      ? 'KHOP_DIEU_KIEN'
      : 'KHONG_KHOP_DIEU_KIEN';
  if (
    voLoc.ketQuaDieuKien !== expectedVoLoc ||
    boLocMoiCanNam.ketQuaCanChiCanThiet !== expectedBatKeNam ||
    boLocMoiCanNam.canChiNgay.can !== voLoc.canChiNgay.can ||
    boLocMoiCanNam.canChiNgay.chi !== voLoc.canChiNgay.chi ||
    thuongSoc.ketQuaDieuKien !== expectedThuongSoc ||
    (nguonChuaQuyetNam && thuongSoc.canNamTheoLapXuan !== null) ||
    (!nguonChuaQuyetNam && thuongSoc.canNamTheoLapXuan === null) ||
    (ngayCanNam !== null &&
      (thuongSoc.canChiThuongSocTuBangQ9?.can !== ngayCanNam.can ||
        thuongSoc.canChiThuongSocTuBangQ9?.chi !== ngayCanNam.chi)) ||
    (ngayCanNam === null && thuongSoc.canChiThuongSocTuBangQ9 !== null)
  ) {
    throw new Error('A2 Q5/Q9: toán hạng nguồn bị tráo hoặc nâng kết luận không có oracle');
  }

  // Q5 "candidate" and Q6 "year-day" may be individually negative or
  // positive. Neither is an exhaustive proof of (又忌...等日).
  const doiCanNam = thang <= 2;
  const blockers: LyDoChuaKhoaA2[] = [
    'Q5_Q10_CHUA_CHUNG_NGU_CANH_DIEN_THUC_NGOAI_LE',
    ...(doiCanNam ? (['Q6_Q9_THIEU_MOC_DOI_CAN_NAM_THANG_1_2'] as const) : []),
    'Q11_CHU_DANG_NGAY_CHUA_CO_TAP_DONG_KIN',
    'Q10_NHOM_NGAY_CO_PHAM_VI_CONG_VIEC_KHAC_NHAU',
    'Q10_PC01_PC04_PC06_CHUA_CO_ORACLE_CAN_NEN_KY',
    'Q10_PC12_CHUA_CO_ORACLE_CAN_BANG_CAU_PHUC_CAU_TU',
  ];
  return Object.freeze({
    ngayDanSu: ngay,
    muiGio,
    maMucNguon: 'Q11:SECTION_02',
    chuHanToanCau: PHU_CHU_CAU_PHUC_Q11_GOC,
    cauTruc: Object.freeze({
      toanHangVoLoc: '禄空',
      toanHangThuongSoc: '上朔',
      phanDuChuaDong: '等日',
      chiDanQ10: '見鋪註條例餘倣此',
      dayLaMotPhuChu: true,
    }),
    vanBan: Object.freeze({
      vietQ5: 'T1_Q5_IN455_456_PDF462_463',
      vietQ6: 'T1_Q6_IN556_557_PDF563_564',
      vietQ10: 'T1_Q10_IN825_828_835_837_PDF832_835_842_844',
      vietQ11: 'T1_Q11_IN844_PDF851',
      hanQ5: 'WYG_005-54b..55b',
      hanQ6: 'WYG_006-70b..71a',
      hanQ9: 'WYG_009-33a..33b',
      hanQ10VoLoc: 'WYG_010-67a..68b',
      hanQ10NgayKhac: 'WYG_010-69a..69b',
      hanQ10PhoChu: 'WYG_010-73b..74b',
      hanQ11: 'WYG_011-6a..6b',
    }),
    voLoc: Object.freeze({
      trangThaiToanHang: voLoc.ketQuaDieuKien,
      duocQuyetDinhNgoaiLe: false,
      cacLoaiNgoaiLeCanChungMinh: CAC_LOAI_NGOAI_LE_VO_LOC_Q10,
      quyHoiCanChiCuTan:
        voLoc.canChiNgay.can === ThienCan.QUY && voLoc.canChiNgay.chi === DiaChi.HOI,
    }),
    thuongSoc: Object.freeze({
      trangThaiToanHang: thuongSoc.ketQuaDieuKien,
      coCanNamNguonDuocChungMinh: !doiCanNam && thuongSoc.canNamTheoLapXuan !== null,
      namThangMotHaiChuaQuyetMoc: doiCanNam,
    }),
    dieuKhoanPhoChuLienQuan: Object.freeze(
      cacDieuKhoan.map((c) =>
        Object.freeze({
          maKhoan: c!.ma,
          trangViet: c!.trangViet,
          trangHan: c!.trangHan.join('..'),
          chuHanNguon: c!.nguyenVanHan,
          ketQuaTheoNgay: 'CHUA_DU_CHUNG_CU' as const,
        }),
      ),
    ),
    nhomLienQuanQ10: Object.freeze(['無禄日', '上朔', '四離', '四絶', '晦日'] as const),
    daKhoaHetPhamViDangNgay: false,
    lyDoChuaKhoa: Object.freeze(blockers),
    trangThaiToanPhuChu: 'CHUA_DU_CHUNG_CU',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  });
}

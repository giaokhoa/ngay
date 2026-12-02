import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { tinhMuaTheoChiThang } from '../calendar/season';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { tinhCanChiNgay } from '../calendar/sexagenary-day';
import { DINH_NGHIA_TU_PHE } from '../factors/q5-wedding-blocker-definitions';
import { DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6 } from '../factors/q6-wedding-blocker-definitions';
import { MaYeuTo } from '../factors/domain/factor-code';
import {
  tinhThangAmTuSocDongChi,
  type LichThangAmNguon,
  type ThangAmDuongLich,
} from '../calendar/lunar-month';
import {
  CAP_NGAY_PC31_BAN_VIET,
  DIEU_LE_PHO_CHU_Q10,
  MUC_NGUON_PHO_CHU_Q10,
} from '../sources/hiep-ky-q10-pho-chu';
import { NGAY_TUE_BAC_TRUC_TRAN_Q4 } from './q4-yem-special-days';

/**
 * These are source candidates, NOT calendar annotations. Q4 WYG_010-48b
 * uses the SOLAR-TERM month branch; PC31 WYG_010-77a explicitly names
 * numerical months. The existing lunar-day API has no lunar month number
 * or leap-month witness in the Q10 bundle. A separate optional modern
 * astronomical month source now exists but MUST NOT be equated with
 * the original-book month/exception grammar.
 */
const CAP_PC31 = [
  { han: '二月甲戌', thangHan: 2, can: ThienCan.GIAP, chi: DiaChi.TUAT },
  { han: '四月丙申', thangHan: 4, can: ThienCan.BINH, chi: DiaChi.THAN },
  { han: '六月甲子', thangHan: 6, can: ThienCan.GIAP, chi: DiaChi.TY },
  { han: '七月戊申', thangHan: 7, can: ThienCan.MAU, chi: DiaChi.THAN },
  { han: '八月庚辰', thangHan: 8, can: ThienCan.CANH, chi: DiaChi.THIN },
  { han: '九月辛夘', thangHan: 9, can: ThienCan.TAN, chi: DiaChi.MAO },
  { han: '十月甲子', thangHan: 10, can: ThienCan.GIAP, chi: DiaChi.TY },
  { han: '十二月甲子', thangHan: 12, can: ThienCan.GIAP, chi: DiaChi.TY },
] as const;

export interface UngVienNgayPC29PC31 {
  ngayDanSu: NgayDanSu;
  canChiNgay: Readonly<{ can: ThienCan; chi: DiaChi }>;
  pc29: {
    /** Q6 大時/天吏 are two independently placed PREMISES of the original
     * Q10 wording. A calendar hit does NOT prove the '不以死敗論者' exception
     * condition or a final post-balancing activity verdict.
     */
    haiTienDeTaiGiuaNgay: readonly ('天吏' | '大時')[];
    nguonTienDeQ6: 'Q6:WYG_006-20b,24b';
    ketQuaTienDeCaNgay: 'CHUA_DU_CHUNG_CU' | 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN';
    /** Source co-occurrence only, NOT adjudication of Q10 PC29 死敗. */
    coGiaoTienDeVaNgoaiLeTaiGiuaNgay: boolean;
    ketQuaGiaoHaiTapCaNgay: 'CHUA_DU_CHUNG_CU' | 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN';
    /** Q5 四廢 season×CanChi and Q4 歲薄/逐陣 month×CanChi, at local NOON only. */
    baNgoaiLeTaiGiuaNgay: readonly ('四廢' | '嵗薄' | '逐陣')[];
    nguonTuPheQ5: 'Q5:WYG_005-42a';
    nguonTueBacTrucTranQ4: 'Q4:WYG_010-48b';
    /** This is only the source membership of the THREE exceptional dates.
     * Even KHOP is NOT Q10 PC29's final 死敗 classification or an activity Ji.
     */
    ketQuaNgoaiLeCaNgay: 'CHUA_DU_CHUNG_CU' | 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN';
    tinhTrang: 'CHUA_DU_ORACLE_TU_BAI_BA_NGOAI_LE';
    duocThayDoiPhanLoai: false;
  };
  pc30: {
    /** These identifiers are Q4 source tuples, NOT Q10 final Ji overrides. */
    trungBangQ4TaiGiuaNgay: readonly string[];
    nguonBang: 'Q4:WYG_010-48b';
    /** Q10 same-volume WYG_010-48b records TWO special exceptions
     * 四月丙午/六月戊午 亦不從德願所宜. These are SOURCE DAY POSITIONS,
     * NOT permission to cancel any actually annotated post-Q10 Yi.
     */
    haiNgayKhongTheoDucNguyenTaiGiuaNgay: readonly ('四月丙午' | '六月戊午')[];
    nguonHaiNgayKhongTheoDucNguyen: 'Q10:WYG_010-48b';
    ketQuaHaiNgayKhongTheoDucNguyenCaNgay:
      'CHUA_DU_CHUNG_CU' | 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN';
    tinhTrangPhepDucNguyen: 'CHUA_CO_ORACLE_NEN_SAU_CAN_Q10';
    duocLoaiNenDucNguyen: false;
    /** PC30 Hán says 月厭 but Việt printed p837/PDF844 says Nguyệt kiến. */
    doiChieuKyHan: '月厭';
    doiChieuKyViet: 'Nguyệt kiến';
    saiKhacId: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM';
    tinhTrangDanhXungKy: 'CHUA_PHAN_XU_SAI_KHAC_VIET_HAN_PC30';
    tinhTrang: 'CHUA_KHOA_PHEP_CAN_KY_NGUYET_YEM';
    giaoTietKhongDuKetLuanCaNgay: boolean;
    duocXoaKy: false;
  };
  pc31: {
    /** Matching DAY Can-Chi only, not a matching LUNAR month/day pair. */
    cacCapChiTrungCanChiNgay: readonly string[];
    /** Verified Vietnamese p837 has SEVEN rows, omitting Hán 七月戊申. */
    cacCapChiTrungCanChiNgayTrongCaHaiBan: readonly string[];
    /** A day NOT among the six distinct Hán source CanChi cannot satisfy
     * the eight month/day tuples, regardless of month/leap ambiguity.
     * A day IN the set stays UNKNOWN: its MONTH and 德合赦願 are unproved.
     * This is a NECESSARY negative for PC31 alone, never a Ji verdict.
     */
    ketQuaCanChiCanThietHan: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    /** Separate printed Vietnamese SEVEN-pair list omits 七月戊申.
     * In particular 戊申 is source-UNKNOWN for Hán, source-negative for
     * the printed seven pairs, NOT an agreed exception/reconciliation.
     */
    ketQuaCanChiCanThietViet: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    nguonCanChiHan: 'Q10:WYG_010-77a';
    nguonCanChiViet: 'T1_Q10_IN837_PDF844';
    phamViLoaiTru: 'CHI_LOAI_TRU_CAN_CHI_NGOAI_DANH_SACH_PC31_KHONG_PHAI_PHEP_CAN_HOAC_PHO_CHU';
    saiKhacVietHan: 'VIET_7_CAP_THIEU_THANG_BAY_MAU_THAN_HAN_8_CAP';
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
  // The same pinned Hán Q10 WYG_010-48b has exactly TWO source rows
  // 四月丙午 and 六月戊午 with 亦不從德願所宜. Fail closed if the
  // already-verified Q4 table is later expanded/reinterpreted silently.
  const haiDucNguyenQ4 = NGAY_TUE_BAC_TRUC_TRAN_Q4.filter((row) => row.boNen === 'DUC_NGUYEN');
  if (
    haiDucNguyenQ4.length !== 2 ||
    haiDucNguyenQ4[0]?.suffix !== 'TUE_BAC_4_BINH_NGO' ||
    haiDucNguyenQ4[0].chiThang !== DiaChi.TI ||
    haiDucNguyenQ4[0].canNgay !== ThienCan.BINH ||
    haiDucNguyenQ4[0].chiNgay !== DiaChi.NGO ||
    haiDucNguyenQ4[1]?.suffix !== 'TRUC_TRAN_6_MAU_NGO' ||
    haiDucNguyenQ4[1].chiThang !== DiaChi.MUI ||
    haiDucNguyenQ4[1].canNgay !== ThienCan.MAU ||
    haiDucNguyenQ4[1].chiNgay !== DiaChi.NGO
  )
    throw new Error('Q10 PC30: sai hai ngày Đức/Nguyện Q10 WYG_010-48b');
  const haiNgayKhongTheoDucNguyenTaiGiuaNgay = dongBangQ4.flatMap(
    (row): ('四月丙午' | '六月戊午')[] => {
      if (row.boNen !== 'DUC_NGUYEN') return [];
      if (row.suffix === 'TUE_BAC_4_BINH_NGO') return ['四月丙午'];
      if (row.suffix === 'TRUC_TRAN_6_MAU_NGO') return ['六月戊午'];
      throw new Error('Q10 PC30: ngày Đức/Nguyện ngoài hai cặp Hán nguyên thư');
    },
  );
  const ketQuaHaiNgayKhongTheoDucNguyenCaNgay = coGiaoTietDoiThang
    ? ('CHUA_DU_CHUNG_CU' as const)
    : haiNgayKhongTheoDucNguyenTaiGiuaNgay.length > 0
      ? ('KHOP_DIEU_KIEN' as const)
      : ('KHONG_KHOP_DIEU_KIEN' as const);
  // Original Q6 WYG_006-20b 大時 and 24b 天吏: two different 4-仲
  // month cycles. Compare their SOURCE branch positions directly from
  // the already-oracled Q6 definitions; no second factor pass.
  const haiTienDeTaiGiuaNgay: ('天吏' | '大時')[] = [];
  for (const [ma, han] of [
    [MaYeuTo.THIEN_LAI, '天吏'],
    [MaYeuTo.DAI_THOI, '大時'],
  ] as const) {
    const q6 = DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6.filter((x) => x.ma === ma);
    if (q6.length !== 1 || q6[0]!.chiNgayTheoChiThang[chiThangTheoTietTaiGiuaNgay]?.length !== 1)
      throw new Error('Q10 PC29: thiếu bảng Q6 天吏/大時 độc lập');
    if (q6[0]!.chiNgayTheoChiThang[chiThangTheoTietTaiGiuaNgay]?.[0] === canChiNgay.chi)
      haiTienDeTaiGiuaNgay.push(han);
  }
  // Q10 PC29 WYG_010-76b names THREE exceptions to the 天吏/大時
  // death/defeat discussion: 四廢 (Q5) and 歲薄/逐陣 (Q4). Reuse the
  // original source arrays, not an additional factor pass or Q10 evaluator.
  const mua = tinhMuaTheoChiThang(chiThangTheoTietTaiGiuaNgay);
  const tuPheQ5 = DINH_NGHIA_TU_PHE.tapCanChiNgayTheoMua[mua].some(
    (item) => item.can === canChiNgay.can && item.chi === canChiNgay.chi,
  );
  const tenQ4 = dongBangQ4.map((item): '嵗薄' | '逐陣' => {
    if (item.suffix.startsWith('TUE_BAC_')) return '嵗薄';
    if (item.suffix.startsWith('TRUC_TRAN_')) return '逐陣';
    throw new Error('Q10 PC29: ngày Q4 không phải Tuế Bạc/Trục Trận đã đối chiếu');
  });
  const baNgoaiLeTaiGiuaNgay: ('四廢' | '嵗薄' | '逐陣')[] = [
    ...(tuPheQ5 ? (['四廢'] as const) : []),
    ...tenQ4,
  ];
  // Month-changing Jie may split the source seasons/tables within one
  // civil day. Never promote a midday match or miss to whole-day truth.
  const ketQuaNgoaiLeCaNgay = coGiaoTietDoiThang
    ? ('CHUA_DU_CHUNG_CU' as const)
    : baNgoaiLeTaiGiuaNgay.length
      ? ('KHOP_DIEU_KIEN' as const)
      : ('KHONG_KHOP_DIEU_KIEN' as const);
  const coGiaoTienDeVaNgoaiLeTaiGiuaNgay =
    haiTienDeTaiGiuaNgay.length > 0 && baNgoaiLeTaiGiuaNgay.length > 0;
  const ketQuaTienDeCaNgay = coGiaoTietDoiThang
    ? ('CHUA_DU_CHUNG_CU' as const)
    : haiTienDeTaiGiuaNgay.length
      ? ('KHOP_DIEU_KIEN' as const)
      : ('KHONG_KHOP_DIEU_KIEN' as const);
  const ketQuaGiaoHaiTapCaNgay = coGiaoTietDoiThang
    ? ('CHUA_DU_CHUNG_CU' as const)
    : coGiaoTienDeVaNgoaiLeTaiGiuaNgay
      ? ('KHOP_DIEU_KIEN' as const)
      : ('KHONG_KHOP_DIEU_KIEN' as const);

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
    pc29: {
      haiTienDeTaiGiuaNgay,
      nguonTienDeQ6: 'Q6:WYG_006-20b,24b',
      ketQuaTienDeCaNgay,
      coGiaoTienDeVaNgoaiLeTaiGiuaNgay,
      ketQuaGiaoHaiTapCaNgay,
      baNgoaiLeTaiGiuaNgay,
      nguonTuPheQ5: 'Q5:WYG_005-42a',
      nguonTueBacTrucTranQ4: 'Q4:WYG_010-48b',
      ketQuaNgoaiLeCaNgay,
      tinhTrang: 'CHUA_DU_ORACLE_TU_BAI_BA_NGOAI_LE',
      duocThayDoiPhanLoai: false,
    },
    pc30: {
      trungBangQ4TaiGiuaNgay: dongBangQ4.map((item) => item.suffix),
      nguonBang: 'Q4:WYG_010-48b',
      haiNgayKhongTheoDucNguyenTaiGiuaNgay,
      nguonHaiNgayKhongTheoDucNguyen: 'Q10:WYG_010-48b',
      ketQuaHaiNgayKhongTheoDucNguyenCaNgay,
      tinhTrangPhepDucNguyen: 'CHUA_CO_ORACLE_NEN_SAU_CAN_Q10',
      duocLoaiNenDucNguyen: false,
      doiChieuKyHan: '月厭',
      doiChieuKyViet: 'Nguyệt kiến',
      saiKhacId: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
      tinhTrangDanhXungKy: 'CHUA_PHAN_XU_SAI_KHAC_VIET_HAN_PC30',
      tinhTrang: 'CHUA_KHOA_PHEP_CAN_KY_NGUYET_YEM',
      giaoTietKhongDuKetLuanCaNgay: coGiaoTietDoiThang,
      duocXoaKy: false,
    },
    pc31: {
      cacCapChiTrungCanChiNgay,
      cacCapChiTrungCanChiNgayTrongCaHaiBan: cacCapChiTrungCanChiNgay.filter((han) =>
        CAP_NGAY_PC31_BAN_VIET.some((v) => v.doiChieuHan === han),
      ),
      ketQuaCanChiCanThietHan: cacCapChiTrungCanChiNgay.length
        ? 'CHUA_DU_CHUNG_CU'
        : 'KHONG_KHOP_DIEU_KIEN',
      ketQuaCanChiCanThietViet: cacCapChiTrungCanChiNgay.some((han) =>
        CAP_NGAY_PC31_BAN_VIET.some((v) => v.doiChieuHan === han),
      )
        ? 'CHUA_DU_CHUNG_CU'
        : 'KHONG_KHOP_DIEU_KIEN',
      nguonCanChiHan: 'Q10:WYG_010-77a',
      nguonCanChiViet: 'T1_Q10_IN837_PDF844',
      phamViLoaiTru: 'CHI_LOAI_TRU_CAN_CHI_NGOAI_DANH_SACH_PC31_KHONG_PHAI_PHEP_CAN_HOAC_PHO_CHU',
      saiKhacVietHan: 'VIET_7_CAP_THIEU_THANG_BAY_MAU_THAN_HAN_8_CAP',
      vanTuNguyenBan: '九月辛夘',
      thangAm: 'CHUA_CO_CHUNG_CU_THANG_AM_VA_THANG_NHUAN',
      ducHopXaNguyen: 'CHUA_CO_ORACLE_DONG_HOI',
      duocBoTatCaKy: false,
    },
    phamVi: 'UNG_VIEN_NGUON_Q10_PC29_31_CHUA_PHAN_QUYET',
    duocKetLuanNgay: false,
  };
}

/** OPTIONAL source-day candidate projection: original Hán PC31 MONTH words
 * compared to a modern, external-QA lunisolar month calculation. This does
 * NOT prove the Qing book uses exactly that lunisolar month convention.
 * Even a non-leap matching month AND matching day CanChi are insufficient:
 * 徳合與赦願所㑹之辰 and full Q10 balancing remain unsolved.
 * Never merge this reference fact into Q11 source Yi/Ji or a date verdict.
 */
export interface UngVienThangAmThienVanPC31 {
  phamVi: 'PC31_THANG_AM_HIEN_DAI_CHI_LA_UNG_VIEN_KHONG_PHO_CHU';
  maKhoan: 'Q10:PHO_CHU_31';
  ngayDanSu: NgayDanSu;
  canChiNgay: Readonly<{ can: ThienCan; chi: DiaChi }>;
  thangAmHienDai: Readonly<ThangAmDuongLich>;
  cacCapTrungCanChiNgay: readonly string[];
  /** Filtered by modern HKO-compatible NON-LEAP month ordinal only, not Q10 book-approved Yi/Ji. */
  cacCapTrungUngVienThangHienDai: readonly string[];
  /** Only textual pairs present in BOTH independently read editions. */
  cacCapTrungUngVienThangHienDaiTrongCaHaiBan: readonly string[];
  saiKhacVietHan: 'VIET_7_CAP_THIEU_THANG_BAY_MAU_THAN_HAN_8_CAP';
  coTheXetPhepThangLichHienDai: boolean;
  tinhTrangThangNguonQ10: 'CHUA_CHUNG_NHAN_THANG_GOC_Q10_DAC_BIET_THANG_NHUAN';
  tinhTrangDucHopXaNguyen: 'CHUA_CO_ORACLE_DONG_HOI';
  duocXacNhanKhopQuyTacPC31: false;
  duocBoTatCaKy: false;
  duocKetLuanNgay: false;
}

function kiemTraNguonPC31KhongTuMo(): void {
  const original = '二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子';
  const han = original + '徳合與赦願所㑹之辰諸事不忌';
  const clause = DIEU_LE_PHO_CHU_Q10[30];
  const witness = MUC_NGUON_PHO_CHU_Q10[30];
  if (
    CAP_PC31.length !== 8 ||
    CAP_PC31.map((p) => p.han).join('') !== original ||
    CAP_PC31.map((p) => p.thangHan).join(',') !== '2,4,6,7,8,9,10,12' ||
    clause?.ma !== 'Q10:PHO_CHU_31' ||
    clause.trangHan.join(',') !== '77a' ||
    clause.trangViet !== 837 ||
    clause.nguyenVanHan !== han ||
    witness?.ma !== clause.ma ||
    witness.trangThai !== 'BI_CHAN_NGUON' ||
    witness.saiKhacIds?.[0] !== 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN' ||
    CAP_NGAY_PC31_BAN_VIET.length !== 7 ||
    CAP_NGAY_PC31_BAN_VIET.some((x) => x.soThang === 7)
  )
    throw new Error(
      'Q10 PC31: tám cặp tháng CanChi hoặc điều kiện Đức/Xá/Nguyện không khớp nguyên thư',
    );
}

export function doiChieuPC31UngVienThangAmThienVan(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: LichThangAmNguon,
): Readonly<UngVienThangAmThienVanPC31> {
  kiemTraNguonPC31KhongTuMo();
  const canChiNgay = tinhCanChiNgay(ngayDanSu);
  const thangAmHienDai = tinhThangAmTuSocDongChi(ngayDanSu, muiGio, lich);
  if (
    thangAmHienDai.ngayDanSu !== ngayDanSu ||
    thangAmHienDai.duocXacNhanThangGocQ10PC31 !== false ||
    thangAmHienDai.duocKetLuanNgay !== false
  )
    throw new Error('Q10 PC31: chứng cứ thiên văn bị mạo danh quy tắc nguyên thư');
  const dayMatches = CAP_PC31.filter((x) => x.can === canChiNgay.can && x.chi === canChiNgay.chi);
  const monthCandidates =
    thangAmHienDai.laThangNhuan === false && thangAmHienDai.thang !== null
      ? dayMatches.filter((x) => x.thangHan === thangAmHienDai.thang).map((x) => x.han)
      : [];
  return {
    phamVi: 'PC31_THANG_AM_HIEN_DAI_CHI_LA_UNG_VIEN_KHONG_PHO_CHU',
    maKhoan: 'Q10:PHO_CHU_31',
    ngayDanSu,
    canChiNgay,
    thangAmHienDai,
    cacCapTrungCanChiNgay: dayMatches.map((x) => x.han),
    cacCapTrungUngVienThangHienDai: monthCandidates,
    cacCapTrungUngVienThangHienDaiTrongCaHaiBan: monthCandidates.filter((han) =>
      CAP_NGAY_PC31_BAN_VIET.some((v) => v.doiChieuHan === han),
    ),
    saiKhacVietHan: 'VIET_7_CAP_THIEU_THANG_BAY_MAU_THAN_HAN_8_CAP',
    coTheXetPhepThangLichHienDai:
      thangAmHienDai.thang !== null && thangAmHienDai.laThangNhuan === false,
    tinhTrangThangNguonQ10: 'CHUA_CHUNG_NHAN_THANG_GOC_Q10_DAC_BIET_THANG_NHUAN',
    tinhTrangDucHopXaNguyen: 'CHUA_CO_ORACLE_DONG_HOI',
    duocXacNhanKhopQuyTacPC31: false,
    duocBoTatCaKy: false,
    duocKetLuanNgay: false,
  };
}

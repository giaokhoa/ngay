import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { doiChieuQuanNhatKhongDaoQ5 } from '../factors/q5-official-day-source';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { doiChieuUngVienNguonPC29PC31TheoNgay } from './q10-pc29-pc31-source-candidates';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/** Q10 大時(大敗)(咸池) WYG_010-52a..53b, Viet T1 pp811–812.
 * 寅申巳亥月值除日官日辰戌月值執日六合止忌安撫邊境選將訓兵出師餘皆不忌
 * 丑未月值執日六害與二德併亦止忌安撫邊境選將訓兵出師餘皆不忌
 * Q11 raw 大時 and 咸池 are two work-specific source names for ONE Q5/Q6 factor.
 * Only these original Ji clauses may be waived, NEVER other source Ji.
 */
export interface NgoaiLeDaiThoiHamTriQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-52a..53b';
  trangViet: readonly [811, 812];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  chuHanKyNguon: '大時' | '咸池' | null;
  maYeuToKyNguon: MaYeuTo.DAI_THOI | null;
  ketQuaQuanNhatQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaLucHopQ4Q11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaLucHaiQ4Q11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thienDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  nguyetDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coMotTrongHaiDucQ5Khop: boolean;
  trangThaiNguon:
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'TRU_NGAY_QUAN_NHAT_BON_THANG_MANH'
    | 'CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT'
    | 'CHAP_NGAY_LUC_HAI_SUU_MUI_GAP_HAI_DUC'
    | 'CHAP_NGAY_LUC_HAI_SUU_MUI_KHONG_DUC'
    | 'THU_NGAY_TY_NGO_MAO_DAU_KHONG_DUOC_BO_KY'
    | 'KHONG_THUOC_NHOM_GIAM_KY_THEO_Q10';
  /** Q10 鋪註條例 #29 WYG_010-76b overrides 大時 source Ji exemption
   * on 四廢/嵗薄/逐陣, not the whole-day six-grade oracle.
   */
  maNgoaiLePhoChu29Q10: 'Q10:PHO_CHU_29';
  baNgoaiLeTuBaiQ5Q4: readonly ('四廢' | '嵗薄' | '逐陣')[];
  ketQuaNguonNgayPC29: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  duocBoDaiThoiKhiGapPC29: false;
  ketQuaKyGocQ11:
    'KHONG_CO_LA_KY_DAI_THOI' | 'DONG_YEU_TO_KY_KHOP' | 'KY_KHONG_KHOP' | 'KY_CHUA_KHOA';
  phepDieuChinh: 'KHONG_DU_DIEU_KIEN_BO_KY' | 'GIU_KY_QUAN_SU' | 'BO_RIENG_DAI_THOI_HAM_TRI';
  duocBoRiengKyDaiThoiHamTriQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const STATUS = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'] as const;
const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22']);
export function apDungDaiThoiHamTriNguonQ10(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
  id: string,
): Readonly<NgoaiLeDaiThoiHamTriQ10> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10),
    q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const section = b.q11.theoMuc.find((x) => x.maMucNguon === id);
  const cert = section?.chungNhanTronMenhDeNguon,
    original = layNguyenVanHanMucQ11(id);
  const q27 = b.q11.theoMuc[26]?.chungNhanTronMenhDeNguon;
  const q9 = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
  if (
    q10?.sha256 !== '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5' ||
    q11?.sha256 !== 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be' ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(id) ||
    !section ||
    !cert ||
    !original ||
    !q27 ||
    !q9 ||
    cert.maMucNguon !== id ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    q27.maMucNguon !== 'Q11:SECTION_27' ||
    !q27.daKhoaVanBanHaiChungBan ||
    q9.maMucNguon !== 'Q11:SECTION_09' ||
    !q9.daKhoaVanBanHaiChungBan ||
    q27.duocKetLuanNgay !== false ||
    q9.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Đại Thời: thiếu chứng thư Q10/Q11/Q5 nguồn gốc');

  const day = b.q10.ngay,
    month = day.chiThangTaiGiuaNgay,
    truc = day.trucTaiGiuaNgay;
  const changing = day.tietKhiDoiChiThangTrongNgay.length > 0;
  const quan = doiChieuQuanNhatKhongDaoQ5(month, day.chiNgay, !changing).ketQuaDieuKien;
  const factor = (
    rows: readonly { chuHan: string; loai: string; maYeuTo?: MaYeuTo; ketQuaDieuKien: string }[],
    han: string,
    code: MaYeuTo,
  ) => {
    const matched = rows.filter((x) => x.chuHan === han);
    if (
      matched.length !== 1 ||
      matched[0]!.loai !== 'YEU_TO' ||
      matched[0]!.maYeuTo !== code ||
      !STATUS.includes(matched[0]!.ketQuaDieuKien as (typeof STATUS)[number])
    )
      throw new Error('Q10 Đại Thời: Q11 §27/§9 chứng thư Hán nguồn bị sai');
    return matched[0]!.ketQuaDieuKien as (typeof STATUS)[number];
  };
  const hop = factor(q27.cacMenhDeNen, '六合', MaYeuTo.LUC_HOP);
  const hai = factor(q27.cacMenhDeKy, '月害', MaYeuTo.NGUYET_HAI);
  const thien = factor(q9.cacMenhDeNen, '天徳', MaYeuTo.THIEN_DUC);
  const nguyet = factor(q9.cacMenhDeNen, '月徳', MaYeuTo.NGUYET_DUC);
  const virtue = thien === 'KHOP_DIEU_KIEN' || nguyet === 'KHOP_DIEU_KIEN';
  const meng =
    !changing &&
    ['DAN', 'THAN', 'TI', 'HOI'].includes(month) &&
    truc === ThapNhiTruc.TRU &&
    quan === 'KHOP_DIEU_KIEN';
  const hopDay =
    !changing &&
    [DiaChi.THIN, DiaChi.TUAT].includes(month) &&
    truc === ThapNhiTruc.CHAP &&
    hop === 'KHOP_DIEU_KIEN';
  const haiDay =
    !changing &&
    [DiaChi.SUU, DiaChi.MUI].includes(month) &&
    truc === ThapNhiTruc.CHAP &&
    hai === 'KHOP_DIEU_KIEN';
  // Original Q10 PC29 WYG_010-76b: if Q5 四廢 or Q4 嵗薄/逐陣
  // occurs, even an otherwise exempt 大時 is STILL considered dead/defeated.
  // Source fact membership only; final whole-day rank remains UNKNOWN.
  const pc29 = doiChieuUngVienNguonPC29PC31TheoNgay(
    day.ngayDanSu,
    month,
    day.chiNgay,
    changing,
  ).pc29;
  const pc29Blocks = pc29.ketQuaNgoaiLeCaNgay !== 'KHONG_KHOP_DIEU_KIEN';
  const eligible = (meng || hopDay || (haiDay && virtue)) && !pc29Blocks;
  const sectionJi = cert.cacMenhDeKy.filter((x) => x.chuHan === '大時' || x.chuHan === '咸池');
  if (
    sectionJi.length > 1 ||
    sectionJi.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== MaYeuTo.DAI_THOI ||
        !STATUS.includes(x.ketQuaDieuKien as (typeof STATUS)[number]),
    )
  )
    throw new Error('Q10 Đại Thời: nguồn Q11 大時/咸池 bị đánh tráo');
  const raw = sectionJi[0];
  if (
    !changing &&
    raw?.ketQuaDieuKien === 'KHOP_DIEU_KIEN' &&
    !pc29.haiTienDeTaiGiuaNgay.includes('大時')
  )
    throw new Error('Q10 PC29: chứng thư 大時 Q11 trái Q6 cùng ngày');
  const tuPhe = q9?.cacMenhDeKy.filter((x) => x.chuHan === '四廢') ?? [];
  if (tuPhe.length !== 1 || tuPhe[0]!.loai !== 'YEU_TO' || tuPhe[0]!.maYeuTo !== MaYeuTo.TU_PHE)
    throw new Error('Q10 PC29: thiếu lá 四廢 chứng thư Q11 §9');
  if (
    !changing &&
    (tuPhe[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') !== pc29.baNgoaiLeTaiGiuaNgay.includes('四廢')
  )
    throw new Error('Q10 PC29: Q5 四廢 và Q11 §9 không khớp');

  if (raw && !original.kyHan.includes(raw.chuHan))
    throw new Error('Q10 Đại Thời: chữ Kị Q11 không ở nguyên thư đúng việc');
  const status: NgoaiLeDaiThoiHamTriQ10['ketQuaKyGocQ11'] = !raw
    ? 'KHONG_CO_LA_KY_DAI_THOI'
    : raw.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
      ? 'DONG_YEU_TO_KY_KHOP'
      : raw.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
        ? 'KY_KHONG_KHOP'
        : 'KY_CHUA_KHOA';
  const group: NgoaiLeDaiThoiHamTriQ10['trangThaiNguon'] = changing
    ? 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    : meng
      ? 'TRU_NGAY_QUAN_NHAT_BON_THANG_MANH'
      : hopDay
        ? 'CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT'
        : haiDay && virtue
          ? 'CHAP_NGAY_LUC_HAI_SUU_MUI_GAP_HAI_DUC'
          : haiDay
            ? 'CHAP_NGAY_LUC_HAI_SUU_MUI_KHONG_DUC'
            : [DiaChi.TY, DiaChi.NGO, DiaChi.MAO, DiaChi.DAU].includes(month) &&
                truc === ThapNhiTruc.THU
              ? 'THU_NGAY_TY_NGO_MAO_DAU_KHONG_DUOC_BO_KY'
              : 'KHONG_THUOC_NHOM_GIAM_KY_THEO_Q10';
  const matched = eligible && status === 'DONG_YEU_TO_KY_KHOP';
  const waived = matched && !KEEP.has(id);
  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-52a..53b',
    trangViet: [811, 812],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: truc,
    chuHanKyNguon: (raw?.chuHan as '大時' | '咸池' | undefined) ?? null,
    maYeuToKyNguon: raw ? MaYeuTo.DAI_THOI : null,
    ketQuaQuanNhatQ5: quan,
    ketQuaLucHopQ4Q11: hop,
    ketQuaLucHaiQ4Q11: hai,
    thienDucQ5: thien,
    nguyetDucQ5: nguyet,
    coMotTrongHaiDucQ5Khop: virtue,
    trangThaiNguon: group,
    maNgoaiLePhoChu29Q10: 'Q10:PHO_CHU_29',
    baNgoaiLeTuBaiQ5Q4: pc29.baNgoaiLeTaiGiuaNgay,
    ketQuaNguonNgayPC29: pc29.ketQuaNgoaiLeCaNgay,
    duocBoDaiThoiKhiGapPC29: false,
    ketQuaKyGocQ11: status,
    phepDieuChinh: !matched
      ? 'KHONG_DU_DIEU_KIEN_BO_KY'
      : KEEP.has(id)
        ? 'GIU_KY_QUAN_SU'
        : 'BO_RIENG_DAI_THOI_HAM_TRI',
    duocBoRiengKyDaiThoiHamTriQ11: waived,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

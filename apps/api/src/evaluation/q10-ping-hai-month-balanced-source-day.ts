import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * This is NOT the complete original-book 吉凶 balance. It implements ONE
 * explicitly qualified Q10 平日(死神) branch (亥月), NOT a generic six-grade
 * heuristic. Original T1 printed pp791–793/PDF798–800 and Hán Q10
 * WYG_010-31a..33b explicitly preserve military and medical taboos.
 *
 * Only the 平日/死神 source contribution is considered. Every unrelated
 * Q11 Ji and other Q10 specialized Ji remains intact and UNDECIDED.
 */
const ORIGINAL = {
  q10sha: '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
  q11sha: 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
  section: '平日(死神/)',
  headingLine: '寅申巳亥月值相日亥月又值時德六合止忌安撫',
  medicalLine: '師求醫療病餘皆不忌',
  explanation: '亥月值相日又值時德六合即不與德願併其吉已足勝凶',
  residual: '故止忌軍事療病餘皆不忌',
} as const;

const RESIDUAL = new Set([
  'Q11:SECTION_20', // 安撫邊境
  'Q11:SECTION_21', // 選將訓兵
  'Q11:SECTION_22', // 出師
  'Q11:SECTION_36', // 求醫療病, NOT 療目 or 針刺
]);

const ORIGINAL_JI_FACTORS = ['平日', '死神'] as const;
type Ju = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';

export type PhepCanBinhThangHoiQ10 =
  | 'KHONG_PHAI_BINH_NHAT'
  | 'CHUA_DU_CHUNG_CU_GIAO_TIET'
  | 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC'
  | 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG';

export type KetQuaTheoViecBinhThangHoiQ10 =
  | 'KY_BINH_TU_THAN_NGUON_DA_MIEN_RIENG'
  | 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG'
  | 'KHONG_CO_KY_BINH_TU_THAN_DANG_KHOP'
  | 'CHUA_KHOA_TOAN_NGAY_HOAC_NHANH_KHAC';

export interface VetBinhThangHoiQ10 {
  maMucNguon: string;
  tenHan: string;
  /** The original Q11 Ji lexeme, not an inferred heading/translated target. */
  maNhanToKy: '平日' | '死神';
  ketQuaNguonQ11: Ju;
  ketQuaTheoNguonQ10: KetQuaTheoViecBinhThangHoiQ10;
  /** True only for a matched original Q11 Ji whose Q10 Hợi/Bình EXCEPTION is attested. */
  daGiaiRiengKyCuaNhanTo: boolean;
  /** Both original book and its exceptions preserve these four activities. */
  laViecKyConLai: boolean;
  trangHan: 'WYG_010-32a..33b';
  trangViet: 'T1:791–793/PDF798–800';
  duocPhepKetLuanCaNgay: false;
  duocPhepGhiNenKy: false;
}

export interface ChungCuBinhThangHoiQ10 {
  ngayDanSu: string;
  chiThangTheoTiet: DiaChi;
  trucTheoNgay: ThapNhiTruc;
  phepCan: PhepCanBinhThangHoiQ10;
  soMenhDeNguonCoKyBinhTuThan: number;
  soKyNhanToDuocGiaiRieng: number;
  soKyNhanToVanGiu: number;
  /** Only original Q11 sections with 平日 or 死神 in the Ji clause. */
  cacMenhDeKy: readonly VetBinhThangHoiQ10[];
  phamVi: 'Q10_BINH_TU_THAN_HOI_THANG_CAN_KY_RIENG_KHONG_KET_LUAN_NGAY';
  duocPhepKetLuanCaNgay: false;
  duocPhepGhiNenKy: false;
}

function kiemNguon(): void {
  const q10 = HAN_CORPUS_MANIFEST.find((r) => r.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((r) => r.quyen === 11);
  if (
    q10?.sha256 !== ORIGINAL.q10sha ||
    q11?.sha256 !== ORIGINAL.q11sha ||
    ORIGINAL.section !== '平日(死神/)' ||
    ORIGINAL.headingLine !== '寅申巳亥月值相日亥月又值時德六合止忌安撫' ||
    ORIGINAL.medicalLine !== '師求醫療病餘皆不忌' ||
    ORIGINAL.explanation !== '亥月值相日又值時德六合即不與德願併其吉已足勝凶' ||
    ORIGINAL.residual !== '故止忌軍事療病餘皆不忌' ||
    RESIDUAL.size !== 4
  )
    throw new Error('Q10 平日 tháng Hợi mất chứng thư gốc Hán/Việt và phạm vi giữ Kị');
}

/**
 * Proof must come from the SAME Q10/Q11 day-source bundle as the normal
 * selection readiness gate. No fresh factor pass, no invented grade,
 * no reliance on "absence of raw Ji" as a positive recommendation.
 */
export function doiChieuBinhThangHoiQ10(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
): Readonly<ChungCuBinhThangHoiQ10> {
  kiemNguon();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  )
    throw new Error('Q10 Bình Hợi: không có đúng một bundle nguồn 73 mục');

  const day = b.q10.ngay;
  const uncertain = day.tietKhiDoiChiThangTrongNgay.length > 0;
  const ping = day.trucTaiGiuaNgay === ThapNhiTruc.BINH;
  const haiPing = !uncertain && ping && day.chiThangTaiGiuaNgay === DiaChi.HOI;
  const phepCan: PhepCanBinhThangHoiQ10 = uncertain
    ? 'CHUA_DU_CHUNG_CU_GIAO_TIET'
    : !ping
      ? 'KHONG_PHAI_BINH_NHAT'
      : haiPing
        ? 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG'
        : 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC';

  const cacMenhDeKy: VetBinhThangHoiQ10[] = [];
  for (let i = 0; i < 73; i++) {
    const id = 'Q11:SECTION_' + String(i + 1).padStart(2, '0');
    const row = b.q11.theoMuc[i];
    const cert = row?.chungNhanTronMenhDeNguon;
    const text = layNguyenVanHanMucQ11(id);
    if (
      !row ||
      row.maMucNguon !== id ||
      !cert ||
      cert.maMucNguon !== id ||
      !text ||
      cert.chuHanKy !== text.kyHan ||
      cert.tenHan !== row.tenHan ||
      cert.daKhoaVanBanHaiChungBan !== true ||
      cert.duocKetLuanNgay !== false
    )
      throw new Error('Q10 Bình Hợi: Q11 nguyên mục không khớp chứng thư: ' + id);
    for (const name of ORIGINAL_JI_FACTORS) {
      const exists = cert.cacMenhDeKy.filter((item) => item.chuHan === name);
      if (exists.length > 1)
        throw new Error('Q10 Bình Hợi: trùng nhân tố Kị Q11 ' + name + ' ' + id);
      if (!exists.length) continue;
      const item = exists[0]!;
      // A missing original Ji text cannot be manufactured by a Q10 inference.
      if (
        !text.kyHan.includes(name) ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
          item.ketQuaDieuKien,
        )
      )
        throw new Error('Q10 Bình Hợi: nhân tố Kị không có trong nguyên văn Q11: ' + id);
      // On a stable Hợi/Ping day, original Q11 平日/死神 must
      // be independently TRUE; never use unproved factor positivity.
      if (haiPing && item.ketQuaDieuKien !== 'KHOP_DIEU_KIEN') {
        throw new Error('Q10 Bình Hợi: Q11 chưa chứng được ngày Bình/Tử Thần cùng vị trí ' + id);
      }
      const stillJi = RESIDUAL.has(id);
      const lifted = haiPing && !stillJi;
      const ketQuaTheoNguonQ10: KetQuaTheoViecBinhThangHoiQ10 =
        uncertain || (ping && !haiPing)
          ? 'CHUA_KHOA_TOAN_NGAY_HOAC_NHANH_KHAC'
          : item.ketQuaDieuKien !== 'KHOP_DIEU_KIEN'
            ? 'KHONG_CO_KY_BINH_TU_THAN_DANG_KHOP'
            : stillJi
              ? 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG'
              : 'KY_BINH_TU_THAN_NGUON_DA_MIEN_RIENG';
      cacMenhDeKy.push({
        maMucNguon: id,
        tenHan: row.tenHan,
        maNhanToKy: name,
        ketQuaNguonQ11: item.ketQuaDieuKien,
        ketQuaTheoNguonQ10,
        daGiaiRiengKyCuaNhanTo: lifted,
        laViecKyConLai: stillJi,
        trangHan: 'WYG_010-32a..33b',
        trangViet: 'T1:791–793/PDF798–800',
        duocPhepKetLuanCaNgay: false,
        duocPhepGhiNenKy: false,
      });
    }
  }
  return {
    ngayDanSu: day.ngayDanSu,
    chiThangTheoTiet: day.chiThangTaiGiuaNgay,
    trucTheoNgay: day.trucTaiGiuaNgay,
    phepCan,
    soMenhDeNguonCoKyBinhTuThan: cacMenhDeKy.length,
    soKyNhanToDuocGiaiRieng: cacMenhDeKy.filter((r) => r.daGiaiRiengKyCuaNhanTo).length,
    soKyNhanToVanGiu: cacMenhDeKy.filter(
      (r) => haiPing && r.ketQuaNguonQ11 === 'KHOP_DIEU_KIEN' && r.laViecKyConLai,
    ).length,
    cacMenhDeKy,
    phamVi: 'Q10_BINH_TU_THAN_HOI_THANG_CAN_KY_RIENG_KHONG_KET_LUAN_NGAY',
    duocPhepKetLuanCaNgay: false,
    duocPhepGhiNenKy: false,
  };
}

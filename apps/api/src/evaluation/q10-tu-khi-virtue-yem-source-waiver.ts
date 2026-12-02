import { DiaChi } from '../calendar/domain/earthly-branch';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Q10 死氣 WYG_010-55a..56a, Vietnamese T1 p814 / PDF821:
 * 與天德月德天德合月德合併(天赦天願不得與死氣併)
 * 止忌安撫邊境選將訓兵出師求醫療病餘不忌
 * 辰戌月值月厭雖與德合併猶忌.
 *
 * Removes ONLY the original Q11 死氣 Ji leaf, not 月厭, 往亡 or
 * any other Ji; army/medical retain it regardless of four Đức.
 */
export interface NgoaiLeTuKhiBonDucNguyetYemQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-55a..56a';
  trangViet: readonly [814];
  chiThangTheoTiet: DiaChi;
  ducQ5: readonly {
    chuHanQ11: '天徳' | '月徳' | '天徳合' | '月徳合';
    maYeuToQ5:
      MaYeuTo.THIEN_DUC | MaYeuTo.NGUYET_DUC | MaYeuTo.THIEN_DUC_HOP | MaYeuTo.NGUYET_DUC_HOP;
    ketQuaNguon: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  }[];
  coBonDucNguonKhop: boolean;
  ketQuaNguyetYemQ11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  trangThaiNgoaiLe:
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY'
    | 'THIN_TUAT_CHUA_KHOA_NGUYET_YEM'
    | 'KHONG_PHAM_NGUYET_YEM_THEO_Q10';
  ketQuaKyTuKhiQ11:
    'MUC_KHONG_CO_KY_TU_KHI' | 'TU_KHI_KHOP_GOC' | 'TU_KHI_KHONG_KHOP' | 'TU_KHI_CHUA_KHOA';
  phepDieuChinh:
    | 'KHONG_DU_CAN_CU_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'GIU_KY_NGUYET_YEM_DU_CO_DUC'
    | 'CHUA_KHOA_PHAM_VI_VIEC_CON'
    | 'BO_RIENG_KY_TU_KHI';
  duocBoRiengKyTuKhiQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const DE = [
  ['天徳', MaYeuTo.THIEN_DUC],
  ['月徳', MaYeuTo.NGUYET_DUC],
  ['天徳合', MaYeuTo.THIEN_DUC_HOP],
  ['月徳合', MaYeuTo.NGUYET_DUC_HOP],
] as const;
const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
const ALL_USES = new Set([
  'Q11:SECTION_20',
  'Q11:SECTION_21',
  'Q11:SECTION_22',
  'Q11:SECTION_32',
  'Q11:SECTION_36',
  'Q11:SECTION_55',
  'Q11:SECTION_68',
]);
const STATUS = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];

export function apDungTuKhiBonDucNguyetYemQ10(
  b: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      'q10' | 'q11' | 'bonYeuToNguonQ5ChoPC31' | 'phamVi' | 'soLanTinhYeuToNgay'
    >
  >,
  id: string,
): Readonly<NgoaiLeTuKhiBonDucNguyetYemQ10> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10),
    q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const section = b.q11.theoMuc.find((x) => x.maMucNguon === id);
  const cert = section?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(id);
  const virtues = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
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
    !virtues ||
    cert.maMucNguon !== id ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    virtues.maMucNguon !== 'Q11:SECTION_09' ||
    !virtues.daKhoaVanBanHaiChungBan ||
    virtues.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Tử Khí: sai nguyên thư Hán Q10/Q11 hoặc chứng thư một ngày');

  const month = b.q10.ngay.chiThangTaiGiuaNgay;
  const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  const proof = DE.map(([han, code]) => {
    const rows = virtues.cacMenhDeNen.filter((x) => x.chuHan === han);
    if (
      rows.length !== 1 ||
      rows[0]!.loai !== 'YEU_TO' ||
      rows[0]!.maYeuTo !== code ||
      !STATUS.includes(rows[0]!.ketQuaDieuKien)
    )
      throw new Error('Q10 Tử Khí: thiếu chứng thư một trong bốn Đức Q5');
    if (code === MaYeuTo.THIEN_DUC_HOP || code === MaYeuTo.NGUYET_DUC_HOP) {
      const check = b.bonYeuToNguonQ5ChoPC31.cacYeuTo.filter((x) => x.ma === code);
      if (
        check.length !== 1 ||
        check[0]!.ketQuaDieuKien !== rows[0]!.ketQuaDieuKien ||
        b.bonYeuToNguonQ5ChoPC31.chiThangTheoTiet !== month
      )
        throw new Error('Q10 Tử Khí: Đức Hợp Q5 và Q11 §9 không trùng chứng nguồn');
    }
    return { chuHanQ11: han, maYeuToQ5: code, ketQuaNguon: rows[0]!.ketQuaDieuKien };
  });
  const hasVirtue = proof.some((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN');
  // Explicit Q10 辰戌月值月厭: independently read Q11 §9 raw 月厭.
  // NEVER infer from absence in the selected activity's own Ji list.
  const yan = virtues.cacMenhDeKy.filter((x) => x.chuHan === '月厭');
  if (
    yan.length !== 1 ||
    yan[0]!.loai !== 'YEU_TO' ||
    yan[0]!.maYeuTo !== MaYeuTo.NGUYET_YEM ||
    !STATUS.includes(yan[0]!.ketQuaDieuKien)
  )
    throw new Error('Q10 Tử Khí: thiếu chứng thư 月厭 Q11 §9');
  const yanStatus = yan[0]!.ketQuaDieuKien;
  const thintu = month === DiaChi.THIN || month === DiaChi.TUAT;
  const blocked = thintu && yanStatus === 'KHOP_DIEU_KIEN';
  const unknown = thintu && yanStatus === 'CHUA_DU_CHUNG_CU';
  const monthStatus: NgoaiLeTuKhiBonDucNguyetYemQ10['trangThaiNgoaiLe'] = changing
    ? 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    : blocked
      ? 'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY'
      : unknown
        ? 'THIN_TUAT_CHUA_KHOA_NGUYET_YEM'
        : 'KHONG_PHAM_NGUYET_YEM_THEO_Q10';

  const raw = cert.cacMenhDeKy.filter((x) => x.chuHan === '死氣');
  if (
    raw.length > 1 ||
    raw.some(
      (x) =>
        x.loai !== 'YEU_TO' || x.maYeuTo !== MaYeuTo.TU_KHI || !STATUS.includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Tử Khí: lá Kị 死氣 Q11 không đúng mã Hán');
  if (!ALL_USES.has(id) && raw.length)
    throw new Error('Q10 Tử Khí: Q11 xuất hiện Kị 死氣 ở việc ngoài 7 nhóm gốc');
  const sourceStatus: NgoaiLeTuKhiBonDucNguyetYemQ10['ketQuaKyTuKhiQ11'] = !raw.length
    ? 'MUC_KHONG_CO_KY_TU_KHI'
    : raw[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
      ? 'TU_KHI_KHOP_GOC'
      : raw[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
        ? 'TU_KHI_KHONG_KHOP'
        : 'TU_KHI_CHUA_KHOA';
  const eligible = !changing && hasVirtue && sourceStatus === 'TU_KHI_KHOP_GOC';
  const restricted = Boolean(section.menhDeCoPhamVi?.length);
  const result: NgoaiLeTuKhiBonDucNguyetYemQ10['phepDieuChinh'] = !eligible
    ? 'KHONG_DU_CAN_CU_BO_KY'
    : blocked
      ? 'GIU_KY_NGUYET_YEM_DU_CO_DUC'
      : unknown
        ? 'KHONG_DU_CAN_CU_BO_KY'
        : KEEP.has(id)
          ? 'GIU_KY_QUAN_SU_Y_TE'
          : restricted
            ? 'CHUA_KHOA_PHAM_VI_VIEC_CON'
            : 'BO_RIENG_KY_TU_KHI';
  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    muiGio: b.q10.ngay.muiGio,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-55a..56a',
    trangViet: [814],
    chiThangTheoTiet: month,
    ducQ5: proof,
    coBonDucNguonKhop: hasVirtue,
    ketQuaNguyetYemQ11: yanStatus,
    trangThaiNgoaiLe: monthStatus,
    ketQuaKyTuKhiQ11: sourceStatus,
    phepDieuChinh: result,
    duocBoRiengKyTuKhiQ11: result === 'BO_RIENG_KY_TU_KHI',
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

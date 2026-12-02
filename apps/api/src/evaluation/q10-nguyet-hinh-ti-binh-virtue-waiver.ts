import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/** Original Q10 月刑 WYG_010-43b..44b, Viet T1 802–803:
 * 巳月值平日相日六合與月德天德合天願併止忌安撫邊境
 * 選將訓兵出師求醫療病餘皆不忌.
 * Waives only the 月刑 Ji source clause; not 平日 or other Ji.
 */
export interface NgoaiLeNguyetHinhTiBinhQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-43b..44b';
  trangViet: readonly [802, 803];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThaiNgay:
    'KHONG_PHAI_BINH_THANG_TI' | 'GIAO_TIET_CHUA_KHOA_CA_NGAY' | 'BINH_THANG_TI_TUONG_NHAT_LUC_HOP';
  nguyetDucQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thienDucHopQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  thienNguyenQ5: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  coDucNguyenKhop: boolean;
  ketQuaKyNguyetHinhQ11:
    | 'KHONG_CO_KY_NGUYET_HINH'
    | 'NGUYET_HINH_KHOP_GOC'
    | 'NGUYET_HINH_KHONG_KHOP'
    | 'NGUYET_HINH_CHUA_KHOA';
  phepDieuChinh:
    | 'KHONG_DU_CAN_CU_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'CHUA_KHOA_VIEC_CON'
    | 'BO_RIENG_KY_NGUYET_HINH';
  duocBoRiengKyNguyetHinhQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}
const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
const SHA_Q10 = '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5';
const SHA_Q11 = 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be';
const VALID = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'] as const;

export function apDungNguyetHinhTiBinhDucNguyenQ10(
  b: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      'q10' | 'q11' | 'bonYeuToNguonQ5ChoPC31' | 'phamVi' | 'soLanTinhYeuToNgay'
    >
  >,
  id: string,
): Readonly<NgoaiLeNguyetHinhTiBinhQ10> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const section = b.q11.theoMuc.find((x) => x.maMucNguon === id);
  const cert = section?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(id);
  const virtue = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
  if (
    q10?.sha256 !== SHA_Q10 ||
    q11?.sha256 !== SHA_Q11 ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(id) ||
    !section ||
    !cert ||
    !original ||
    !virtue ||
    cert.maMucNguon !== id ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    virtue.maMucNguon !== 'Q11:SECTION_09' ||
    !virtue.daKhoaVanBanHaiChungBan ||
    virtue.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Nguyệt Hình: sai nguồn Q10/Q11/Q5 hoặc ngày/việc');

  const day = b.q10.ngay,
    month = day.chiThangTaiGiuaNgay,
    truc = day.trucTaiGiuaNgay;
  const changing = day.tietKhiDoiChiThangTrongNgay.length > 0;
  const applicable = !changing && month === DiaChi.TI && truc === ThapNhiTruc.BINH;
  const fact = (han: string, code: MaYeuTo) => {
    const rows = virtue.cacMenhDeNen.filter((x) => x.chuHan === han);
    if (
      rows.length !== 1 ||
      rows[0]!.loai !== 'YEU_TO' ||
      rows[0]!.maYeuTo !== code ||
      !VALID.includes(rows[0]!.ketQuaDieuKien as (typeof VALID)[number])
    )
      throw new Error('Q10 Nguyệt Hình: thiếu chứng thư Đức/Nguyện Q5 gốc');
    return rows[0]!.ketQuaDieuKien;
  };
  const yue = fact('月徳', MaYeuTo.NGUYET_DUC);
  const deHe = fact('天徳合', MaYeuTo.THIEN_DUC_HOP);
  const wish = fact('天願', MaYeuTo.THIEN_NGUYEN);
  const source = b.bonYeuToNguonQ5ChoPC31;
  for (const [code, status, name] of [
    [MaYeuTo.THIEN_DUC_HOP, deHe, '天德合'],
    [MaYeuTo.THIEN_NGUYEN, wish, '天願'],
  ] as const) {
    const witness = source.cacYeuTo.filter((x) => x.ma === code);
    if (
      source.chiThangTheoTiet !== month ||
      witness.length !== 1 ||
      witness[0]!.ketQuaDieuKien !== status ||
      witness[0]!.tenGoc !== name
    )
      throw new Error('Q10 Nguyệt Hình: chứng thư Đức/Nguyện Q5 trái nhau');
  }
  const has = yue === 'KHOP_DIEU_KIEN' || deHe === 'KHOP_DIEU_KIEN' || wish === 'KHOP_DIEU_KIEN';
  const raw = cert.cacMenhDeKy.filter((x) => x.chuHan === '月刑');
  if (
    raw.length > 1 ||
    raw.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== MaYeuTo.NGUYET_HINH ||
        !VALID.includes(x.ketQuaDieuKien as (typeof VALID)[number]),
    )
  )
    throw new Error('Q10 Nguyệt Hình: sai lá Kị 月刑 Q11 gốc');
  const ji: NgoaiLeNguyetHinhTiBinhQ10['ketQuaKyNguyetHinhQ11'] = !raw.length
    ? 'KHONG_CO_KY_NGUYET_HINH'
    : raw[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
      ? 'NGUYET_HINH_KHOP_GOC'
      : raw[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
        ? 'NGUYET_HINH_KHONG_KHOP'
        : 'NGUYET_HINH_CHUA_KHOA';
  const applies = applicable && has && ji === 'NGUYET_HINH_KHOP_GOC';
  const subuse = Boolean(section.menhDeCoPhamVi?.length);
  const result: NgoaiLeNguyetHinhTiBinhQ10['phepDieuChinh'] = !applies
    ? 'KHONG_DU_CAN_CU_BO_KY'
    : KEEP.has(id)
      ? 'GIU_KY_QUAN_SU_Y_TE'
      : subuse
        ? 'CHUA_KHOA_VIEC_CON'
        : 'BO_RIENG_KY_NGUYET_HINH';
  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-43b..44b',
    trangViet: [802, 803],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: truc,
    trangThaiNgay: changing
      ? 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
      : applicable
        ? 'BINH_THANG_TI_TUONG_NHAT_LUC_HOP'
        : 'KHONG_PHAI_BINH_THANG_TI',
    nguyetDucQ5: yue,
    thienDucHopQ5: deHe,
    thienNguyenQ5: wish,
    coDucNguyenKhop: has,
    ketQuaKyNguyetHinhQ11: ji,
    phepDieuChinh: result,
    duocBoRiengKyNguyetHinhQ11: result === 'BO_RIENG_KY_NGUYET_HINH',
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

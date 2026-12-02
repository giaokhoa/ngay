import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/** Q10 災煞 WYG_010-40b..41b, Vietnamese T1 printed pp800–801.
 * Applies only to the ORIGINAL Q11 災煞 Ji leaf; other Ji remain.
 * Four Q5 virtues are independently certified by Q11 §9, using the
 * SAME one-pass day snapshot, and HOP witnesses cross-check Q5 PC31.
 */
export interface NgoaiLeTaiSatDucQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-40b..41b';
  trangViet: readonly [800, 801];
  chiThangTheoTiet: DiaChi;
  trucTaiGiuaNgay: ThapNhiTruc;
  trangThaiNgay:
    | 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG'
    | 'GIAO_TIET_CHUA_KHOA_THANG_TRON_NGAY'
    | 'KHAI_THANG_DAN_THAN_TI_HOI'
    | 'MAN_THANG_THIN_TUAT_SUU_MUI';
  ducNguonQ5: readonly {
    chuHanQ11: '天徳' | '月徳' | '天徳合' | '月徳合';
    maYeuToQ5:
      MaYeuTo.THIEN_DUC | MaYeuTo.NGUYET_DUC | MaYeuTo.THIEN_DUC_HOP | MaYeuTo.NGUYET_DUC_HOP;
    ketQuaNguon: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  }[];
  coDucKhopNguonTrongNgay: boolean;
  ketQuaKyTaiSatQ11:
    'KHONG_CO_LA_KY_TAI_SAT' | 'TAI_SAT_KHOP_GOC' | 'TAI_SAT_KHONG_KHOP' | 'TAI_SAT_CHUA_KHOA';
  phepDieuChinh:
    | 'KHONG_DU_CAN_CU_DE_BO_KY'
    | 'GIU_KY_QUAN_SU_Y_TE'
    | 'CHUA_KHOA_PHAM_VI_VIEC_CON'
    | 'BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC';
  duocBoRiengKyTaiSatQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const DUC = [
  ['天徳', MaYeuTo.THIEN_DUC],
  ['月徳', MaYeuTo.NGUYET_DUC],
  ['天徳合', MaYeuTo.THIEN_DUC_HOP],
  ['月徳合', MaYeuTo.NGUYET_DUC_HOP],
] as const;
const KEEP = new Set(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36']);
const ALLOW_KHAI: readonly DiaChi[] = [DiaChi.DAN, DiaChi.THAN, DiaChi.TI, DiaChi.HOI];
const ALLOW_MAN: readonly DiaChi[] = [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI];

export function dieuChinhTaiSatGapDucQ10TheoViec(
  b: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      'q10' | 'q11' | 'bonYeuToNguonQ5ChoPC31' | 'phamVi' | 'soLanTinhYeuToNgay'
    >
  >,
  maMucNguonQ11: string,
): Readonly<NgoaiLeTaiSatDucQ10> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const row = b.q11.theoMuc.find((x) => x.maMucNguon === maMucNguonQ11);
  const cert = row?.chungNhanTronMenhDeNguon;
  const original = layNguyenVanHanMucQ11(maMucNguonQ11);
  const virtCert = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
  if (
    q10?.sha256 !== '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5' ||
    q11?.sha256 !== 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be' ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.theoMuc.length !== 73 ||
    !/^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.test(maMucNguonQ11) ||
    !row ||
    !cert ||
    !original ||
    !virtCert ||
    cert.maMucNguon !== maMucNguonQ11 ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    virtCert.maMucNguon !== 'Q11:SECTION_09' ||
    !virtCert.daKhoaVanBanHaiChungBan ||
    virtCert.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Tai Sát: thiếu chứng thư Q11 gốc hoặc nguồn Hán đã ghim');

  const month = b.q10.ngay.chiThangTaiGiuaNgay,
    officer = b.q10.ngay.trucTaiGiuaNgay;
  const jie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  const khai = !jie && officer === ThapNhiTruc.KHAI && ALLOW_KHAI.includes(month);
  const man = !jie && officer === ThapNhiTruc.MAN && ALLOW_MAN.includes(month);
  const applicable = khai || man;

  const virtues = DUC.map(([han, code]) => {
    const found = virtCert.cacMenhDeNen.filter((x) => x.chuHan === han);
    if (
      found.length !== 1 ||
      found[0]!.loai !== 'YEU_TO' ||
      found[0]!.maYeuTo !== code ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
        found[0]!.ketQuaDieuKien,
      )
    )
      throw new Error('Q10 Tai Sát: một trong tứ Đức Q5 không khớp mệnh đề gốc Q11 §9');
    if (code === MaYeuTo.THIEN_DUC_HOP || code === MaYeuTo.NGUYET_DUC_HOP) {
      const second = b.bonYeuToNguonQ5ChoPC31.cacYeuTo.filter((x) => x.ma === code);
      if (
        second.length !== 1 ||
        second[0]!.ketQuaDieuKien !== found[0]!.ketQuaDieuKien ||
        b.bonYeuToNguonQ5ChoPC31.chiThangTheoTiet !== month
      )
        throw new Error('Q10 Tai Sát: tứ Đức Q5/Hợp không thống nhất hai chứng bản');
    }
    return { chuHanQ11: han, maYeuToQ5: code, ketQuaNguon: found[0]!.ketQuaDieuKien };
  });
  const matchedVirtue = virtues.some((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN');

  const tai = cert.cacMenhDeKy.filter((x) => x.chuHan === '災煞');
  if (
    tai.length > 1 ||
    tai.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== MaYeuTo.TAI_SAT ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Tai Sát: lá Kị 災煞 không đúng nguồn Q11');
  const sourceStatus: NgoaiLeTaiSatDucQ10['ketQuaKyTaiSatQ11'] = !tai.length
    ? 'KHONG_CO_LA_KY_TAI_SAT'
    : tai[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
      ? 'TAI_SAT_KHOP_GOC'
      : tai[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
        ? 'TAI_SAT_KHONG_KHOP'
        : 'TAI_SAT_CHUA_KHOA';
  const isJi = applicable && matchedVirtue && sourceStatus === 'TAI_SAT_KHOP_GOC';
  const restricted = Boolean(row.menhDeCoPhamVi?.length);
  const outcome: NgoaiLeTaiSatDucQ10['phepDieuChinh'] = !isJi
    ? 'KHONG_DU_CAN_CU_DE_BO_KY'
    : KEEP.has(maMucNguonQ11)
      ? 'GIU_KY_QUAN_SU_Y_TE'
      : restricted
        ? 'CHUA_KHOA_PHAM_VI_VIEC_CON'
        : 'BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC';

  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    muiGio: b.q10.ngay.muiGio,
    maMucNguonQ11,
    maNguon: 'Q10:WYG_010-40b..41b',
    trangViet: [800, 801],
    chiThangTheoTiet: month,
    trucTaiGiuaNgay: officer,
    trangThaiNgay: jie
      ? 'GIAO_TIET_CHUA_KHOA_THANG_TRON_NGAY'
      : khai
        ? 'KHAI_THANG_DAN_THAN_TI_HOI'
        : man
          ? 'MAN_THANG_THIN_TUAT_SUU_MUI'
          : 'KHONG_THUOC_KHAI_HAY_MAN_THEO_THANG',
    ducNguonQ5: virtues,
    coDucKhopNguonTrongNgay: matchedVirtue,
    ketQuaKyTaiSatQ11: sourceStatus,
    phepDieuChinh: outcome,
    duocBoRiengKyTaiSatQ11: outcome === 'BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC',
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

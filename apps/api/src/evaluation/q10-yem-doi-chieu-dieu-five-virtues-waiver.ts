import { DiaChi } from '../calendar/domain/earthly-branch';
import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Original Q10 WYG_010-51b..52a / Viet T1 p811:
 * 厭對忌嫁娶; 又為招摇忌取魚乘船渡水;
 * 與天德月德天德合月德合天赦併則不忌;
 * 天願不得與厭對併; 子午月與月破併則尤忌.
 *
 * Waives exactly one ORIGINAL Q11 Ji source leaf per specified use.
 * 厭對 §27 and 招搖 §§66/67 are distinct names and Q11 Ji clauses
 * even though they share Q4 monthly POSITION. No other Ji is removed.
 */
const USE = {
  'Q11:SECTION_27': { han: '厭對', code: MaYeuTo.YEM_DOI },
  'Q11:SECTION_66': { han: '招搖', code: MaYeuTo.CHIEU_DIEU },
  'Q11:SECTION_67': { han: '招搖', code: MaYeuTo.CHIEU_DIEU },
} as const;
const VIRTUES = [
  ['天徳', MaYeuTo.THIEN_DUC],
  ['月徳', MaYeuTo.NGUYET_DUC],
  ['天徳合', MaYeuTo.THIEN_DUC_HOP],
  ['月徳合', MaYeuTo.NGUYET_DUC_HOP],
  ['天赦', MaYeuTo.THIEN_XA],
] as const;
const CHECK = new Map([
  [MaYeuTo.THIEN_DUC_HOP, '天德合'],
  [MaYeuTo.NGUYET_DUC_HOP, '月德合'],
  [MaYeuTo.THIEN_XA, '天赦'],
]);
type Status = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
const IS_STATUS = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'];
export interface NgoaiLeYemDoiChieuDieuQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-51b..52a';
  trangViet: readonly [811];
  chiThangTheoTiet: DiaChi;
  chuHanKyNguon: '厭對' | '招搖' | null;
  maYeuToKyNguon: MaYeuTo.YEM_DOI | MaYeuTo.CHIEU_DIEU | null;
  ducNguonQ5: readonly {
    chuHanQ11: '天徳' | '月徳' | '天徳合' | '月徳合' | '天赦';
    maYeuToQ5:
      | MaYeuTo.THIEN_DUC
      | MaYeuTo.NGUYET_DUC
      | MaYeuTo.THIEN_DUC_HOP
      | MaYeuTo.NGUYET_DUC_HOP
      | MaYeuTo.THIEN_XA;
    ketQuaNguon: Status;
  }[];
  ketQuaThienNguyenQ5: Status;
  coDucHoacXaNguonKhop: boolean;
  ketQuaKyNguyetPhaQ11: Status;
  trangThaiGioiHan:
    | 'KHONG_PHAI_BA_VIEC_NGUON'
    | 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
    | 'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY'
    | 'PHAM_NGUYET_PHA_THEO_Q11_VAN_KY'
    | 'CHUA_KHOA_NGUYET_PHA'
    | 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY';
  ketQuaLaKyQ11: 'KHONG_CO_LA_KY_NAY' | 'KY_GOC_KHOP' | 'KY_GOC_KHONG_KHOP' | 'KY_GOC_CHUA_KHOA';
  phepDieuChinh:
    'KHONG_DU_CAN_CU_BO_KY' | 'GIU_KY_DO_NGUYET_PHA' | 'BO_RIENG_YEM_DOI_HOAC_CHIEU_DIEU';
  duocBoRiengKyYemDoiChieuDieuQ11: boolean;
  duocPhepBoKyKhac: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function apDungYemDoiChieuDieuGapDucXaQ10(
  b: Readonly<
    Pick<
      BoChungCuQ10Q11TheoNgay,
      'q10' | 'q11' | 'bonYeuToNguonQ5ChoPC31' | 'phamVi' | 'soLanTinhYeuToNgay'
    >
  >,
  id: string,
): Readonly<NgoaiLeYemDoiChieuDieuQ10> {
  const q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10),
    q11 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11);
  const section = b.q11.theoMuc.find((x) => x.maMucNguon === id);
  const cert = section?.chungNhanTronMenhDeNguon,
    original = layNguyenVanHanMucQ11(id);
  const virtues = b.q11.theoMuc[8]?.chungNhanTronMenhDeNguon;
  const marriage = b.q11.theoMuc[26]?.chungNhanTronMenhDeNguon;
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
    !marriage ||
    cert.maMucNguon !== id ||
    cert.chuHanKy !== original.kyHan ||
    !cert.daKhoaVanBanHaiChungBan ||
    cert.duocKetLuanNgay !== false ||
    virtues.maMucNguon !== 'Q11:SECTION_09' ||
    !virtues.daKhoaVanBanHaiChungBan ||
    virtues.duocKetLuanNgay !== false ||
    marriage.maMucNguon !== 'Q11:SECTION_27' ||
    !marriage.daKhoaVanBanHaiChungBan ||
    marriage.duocKetLuanNgay !== false
  )
    throw new Error('Q10 Yếm Đối: sai chứng thư Q10/Q11/Q5 hoặc ngày/việc');

  const month = b.q10.ngay.chiThangTaiGiuaNgay;
  const jie = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  const expected = USE[id as keyof typeof USE] ?? null;
  if (
    expected &&
    (!original.kyHan.includes(expected.han) ||
      !cert.cacMenhDeKy.some((x) => x.chuHan === expected.han))
  )
    throw new Error('Q10 Yếm Đối: tên Kị Q11 không có trong nguyên thư đúng việc');

  const proof = VIRTUES.map(([han, code]) => {
    const source = virtues.cacMenhDeNen.filter((x) => x.chuHan === han);
    if (
      source.length !== 1 ||
      source[0]!.loai !== 'YEU_TO' ||
      source[0]!.maYeuTo !== code ||
      !IS_STATUS.includes(source[0]!.ketQuaDieuKien)
    )
      throw new Error('Q10 Yếm Đối: năm Đức/Xá Q5 không đúng chứng thư Q11 §9');
    if (CHECK.has(code)) {
      const q5 = b.bonYeuToNguonQ5ChoPC31.cacYeuTo.filter((x) => x.ma === code);
      if (
        q5.length !== 1 ||
        q5[0]!.tenGoc !== CHECK.get(code) ||
        q5[0]!.ketQuaDieuKien !== source[0]!.ketQuaDieuKien ||
        b.bonYeuToNguonQ5ChoPC31.chiThangTheoTiet !== month
      )
        throw new Error('Q10 Yếm Đối: Đức Hợp/Thiên Xá Q5 trái chứng thư Q11 §9');
    }
    return { chuHanQ11: han, maYeuToQ5: code, ketQuaNguon: source[0]!.ketQuaDieuKien };
  });
  const tyNguyen = virtues.cacMenhDeNen.filter((x) => x.chuHan === '天願');
  if (
    tyNguyen.length !== 1 ||
    tyNguyen[0]!.loai !== 'YEU_TO' ||
    tyNguyen[0]!.maYeuTo !== MaYeuTo.THIEN_NGUYEN ||
    !IS_STATUS.includes(tyNguyen[0]!.ketQuaDieuKien)
  )
    throw new Error('Q10 Yếm Đối: Thiên Nguyện Q5 bị mạo danh (nguyên thư cấm thay Đức/Xá)');
  const matching = proof.some((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN');

  const moonBreak = marriage.cacMenhDeKy.filter((x) => x.chuHan === '月破');
  if (
    moonBreak.length !== 1 ||
    moonBreak[0]!.loai !== 'YEU_TO' ||
    moonBreak[0]!.maYeuTo !== MaYeuTo.NGUYET_PHA ||
    !IS_STATUS.includes(moonBreak[0]!.ketQuaDieuKien)
  )
    throw new Error('Q10 Yếm Đối: Q11 §27 thiếu nguồn Nguyệt Phá gốc');
  const moonStatus = moonBreak[0]!.ketQuaDieuKien;
  const ji = expected ? cert.cacMenhDeKy.filter((x) => x.chuHan === expected.han) : [];
  if (
    ji.length > 1 ||
    ji.some(
      (x) =>
        x.loai !== 'YEU_TO' ||
        x.maYeuTo !== expected?.code ||
        !IS_STATUS.includes(x.ketQuaDieuKien),
    )
  )
    throw new Error('Q10 Yếm Đối: lá Kị nguyên thư sai mã Chiêu Dao/Yếm Đối');
  const jiStatus: NgoaiLeYemDoiChieuDieuQ10['ketQuaLaKyQ11'] = !ji.length
    ? 'KHONG_CO_LA_KY_NAY'
    : ji[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
      ? 'KY_GOC_KHOP'
      : ji[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
        ? 'KY_GOC_KHONG_KHOP'
        : 'KY_GOC_CHUA_KHOA';

  //  子午月與月破併則尤忌: protect against an erroneous De/Xa waiver
  //  on those months, independently check §27 月破 from the SAME Q11 snapshot.
  const tyNgo = [DiaChi.TY, DiaChi.NGO].includes(month);
  const status: NgoaiLeYemDoiChieuDieuQ10['trangThaiGioiHan'] = !expected
    ? 'KHONG_PHAI_BA_VIEC_NGUON'
    : jie
      ? 'GIAO_TIET_CHUA_KHOA_CA_NGAY'
      : tyNgo
        ? 'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY'
        : moonStatus === 'KHOP_DIEU_KIEN'
          ? 'PHAM_NGUYET_PHA_THEO_Q11_VAN_KY'
          : moonStatus === 'CHUA_DU_CHUNG_CU'
            ? 'CHUA_KHOA_NGUYET_PHA'
            : 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY';
  const waive =
    jiStatus === 'KY_GOC_KHOP' && matching && status === 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY';
  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    muiGio: b.q10.ngay.muiGio,
    maMucNguonQ11: id,
    maNguon: 'Q10:WYG_010-51b..52a',
    trangViet: [811],
    chiThangTheoTiet: month,
    chuHanKyNguon: expected?.han ?? null,
    maYeuToKyNguon: expected?.code ?? null,
    ducNguonQ5: proof,
    ketQuaThienNguyenQ5: tyNguyen[0]!.ketQuaDieuKien,
    coDucHoacXaNguonKhop: matching,
    ketQuaKyNguyetPhaQ11: moonStatus,
    trangThaiGioiHan: status,
    ketQuaLaKyQ11: jiStatus,
    phepDieuChinh: waive
      ? 'BO_RIENG_YEM_DOI_HOAC_CHIEU_DIEU'
      : status === 'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY' ||
          status === 'PHAM_NGUYET_PHA_THEO_Q11_VAN_KY'
        ? 'GIU_KY_DO_NGUYET_PHA'
        : 'KHONG_DU_CAN_CU_BO_KY',
    duocBoRiengKyYemDoiChieuDieuQ11: waive,
    duocPhepBoKyKhac: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

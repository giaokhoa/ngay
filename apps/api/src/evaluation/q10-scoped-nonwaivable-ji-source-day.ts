import { NGUON_BINH_CAM_Q6_Q10 } from '../factors/q6-binh-cam-q10-nonwaivable-military-ji';
import { NGUON_DAI_SAT_Q6_Q10 } from '../factors/q6-dai-sat-q10-original-military-ji';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type KetQua = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];
type NhanTo = '兵禁' | '大煞' | '血忌';
type TrangThaiNguon =
  | 'KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC'
  | 'KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT'
  | 'CHUA_DU_CHUNG_CU_TRON_NGAY';

export interface VetKyGiuNguyenTheoViecQ10 {
  maMucNguon: string;
  tenHan: string;
  nhanToKy: NhanTo;
  ketQuaMenhDeQ11: KetQua;
  ketQuaKiemChungQ10: TrangThaiNguon;
  /** Q10 page is original taboo chapter, not PC04/05 source paragraph. */
  folioQ10: '62b' | '63a';
  trangVietQ10: 821 | 822;
  chuHanQ10: string;
  /** The exception cannot be cancelled simply by 德合; scope is per use. */
  ngoaiLe: 'DUC_HOP_XA_NGUYEN_VAN_KY' | 'DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_DONG_HOI';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export interface ChungCuKyKhongHoaGiaiQ10TheoNgay {
  ngayDanSu: string;
  phamVi: 'Q10_NHAN_TO_KY_CHUYEN_BIET_GAP_DUC_VAN_GIU_CHUA_CAN_CAT_HUNG';
  /** Six military factor×activity pairs plus acupuncture/Huyết Kị. */
  bonNhomViecVaBayDieuKien: readonly VetKyGiuNguyenTheoViecQ10[];
  soDieuKienKhop: number;
  soDieuKienKhongKhop: number;
  soDieuKienChuaDuNguon: number;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

/**
 * Direct Q10 source witnesses:
 * 兵禁 WYG_010-62b / T1 in821/PDF828
 * 大煞 WYG_010-63a / T1 in821/PDF828
 * 血忌 WYG_010-63a / T1 in822/PDF829
 *
 * These clauses are NON-WAIVABLE specialized taboos. This is NOT an
 * algorithm for 吉勝凶, nor permission to declare a day unsuitable overall.
 */
const KY_GIU_THEO_NGUON = [
  {
    factor: '兵禁',
    folio: '62b',
    viet: 821,
    han: '兵禁忌安撫邊境選將訓兵出師與德合赦願併猶忌',
    ngoaiLe: 'DUC_HOP_XA_NGUYEN_VAN_KY',
    sections: [20, 21, 22],
  },
  {
    factor: '大煞',
    folio: '63a',
    viet: 821,
    han: '大煞忌安撫邊境選將訓兵出師與德合併猶忌(赦願不得/與大煞併)',
    ngoaiLe: 'DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_DONG_HOI',
    sections: [20, 21, 22],
  },
  {
    factor: '血忌',
    folio: '63a',
    viet: 822,
    han: '血忌忌針刺與德合赦願併猶忌',
    ngoaiLe: 'DUC_HOP_XA_NGUYEN_VAN_KY',
    sections: [38],
  },
] as const satisfies readonly {
  factor: NhanTo;
  folio: VetKyGiuNguyenTheoViecQ10['folioQ10'];
  viet: VetKyGiuNguyenTheoViecQ10['trangVietQ10'];
  han: string;
  ngoaiLe: VetKyGiuNguyenTheoViecQ10['ngoaiLe'];
  sections: readonly number[];
}[];

function kiemNguonKyGiu(): void {
  const q10 = HAN_CORPUS_MANIFEST.find((source) => source.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((source) => source.quyen === 11);
  if (
    !q10 ||
    !q11 ||
    q10.sha256 !== '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5' ||
    q11.sha256 !== 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be' ||
    NGUON_BINH_CAM_Q6_Q10.hanQ10.khongHoaGiai !== '與德合赦願併猶忌' ||
    NGUON_BINH_CAM_Q6_Q10.hanQ10.loaiKy !== '兵禁忌安撫邊境選將訓兵出師' ||
    NGUON_DAI_SAT_Q6_Q10.hanQ10.gapDucHop !== '與德合併猶忌' ||
    NGUON_DAI_SAT_Q6_Q10.hanQ10.khongTheDongHoiXaNguyen !== '(赦願不得/與大煞併)' ||
    NGUON_DAI_SAT_Q6_Q10.hanQ10.phamVi !== '大煞忌安撫邊境選將訓兵出師' ||
    KY_GIU_THEO_NGUON.length !== 3 ||
    KY_GIU_THEO_NGUON.map((x) => x.sections.length).join(',') !== '3,3,1' ||
    KY_GIU_THEO_NGUON[2].han !== '血忌忌針刺與德合赦願併猶忌'
  )
    throw new Error('Q10: mất nguồn Hán gốc cho các Kị chuyên biệt vẫn giữ khi gặp Đức');
}

/**
 * Reads the SAME 73-section Q11 original day certificates already built
 * by the shared source kernel. Does not run the day factors again.
 * A positive source taboo factor may be PROVED while the complete original
 * day's 宜/忌 publication stays absolutely blocked by PC01–31.
 */
export function lapChungCuKyKhongHoaGiaiQ10TheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
): Readonly<ChungCuKyKhongHoaGiaiQ10TheoNgay> {
  kiemNguonKyGiu();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  )
    throw new Error('Q10: Kị chuyên biệt chỉ nhận bundle nguồn một lượt tính yếu tố');

  const rows: VetKyGiuNguyenTheoViecQ10[] = [];
  for (const group of KY_GIU_THEO_NGUON)
    for (const section of group.sections) {
      const id = 'Q11:SECTION_' + String(section).padStart(2, '0');
      const entry = b.q11.theoMuc[section - 1];
      const cert = entry?.chungNhanTronMenhDeNguon;
      const text = layNguyenVanHanMucQ11(id);
      const matching = cert?.cacMenhDeKy.filter((item) => item.chuHan === group.factor);
      if (
        !entry ||
        entry.maMucNguon !== id ||
        !cert ||
        cert.maMucNguon !== id ||
        cert.tenHan !== entry.tenHan ||
        cert.daKhoaVanBanHaiChungBan !== true ||
        cert.duocKetLuanNgay !== false ||
        cert.trangHanMoDau !== text?.trangHanMoDau ||
        cert.chuHanKy !== text.kyHan ||
        !text.kyHan.includes(group.factor) ||
        !matching ||
        matching.length !== 1 ||
        matching[0]?.loai !== 'CHUA_KHOA' ||
        matching[0].maDieuKienNguon !==
          (section === 38 ? 'Q11:SECTION_38:血忌' : 'Q11:MILITARY:' + group.factor) ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
          matching[0].ketQuaDieuKien,
        )
      )
        throw new Error('Q10: Kị chuyên biệt mất chứng thư Q11 từng việc/mệnh đề nguyên bản');
      const condition = matching[0].ketQuaDieuKien;
      rows.push({
        maMucNguon: id,
        tenHan: entry.tenHan,
        nhanToKy: group.factor,
        ketQuaMenhDeQ11: condition,
        ketQuaKiemChungQ10:
          condition === 'KHOP_DIEU_KIEN'
            ? 'KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC'
            : condition === 'KHONG_KHOP_DIEU_KIEN'
              ? 'KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT'
              : 'CHUA_DU_CHUNG_CU_TRON_NGAY',
        folioQ10: group.folio,
        trangVietQ10: group.viet,
        chuHanQ10: group.han,
        ngoaiLe: group.ngoaiLe,
        duocPhepPhoChu: false,
        duocKetLuanNgay: false,
      });
    }
  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    phamVi: 'Q10_NHAN_TO_KY_CHUYEN_BIET_GAP_DUC_VAN_GIU_CHUA_CAN_CAT_HUNG',
    bonNhomViecVaBayDieuKien: rows,
    soDieuKienKhop: rows.filter((x) => x.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN').length,
    soDieuKienKhongKhop: rows.filter((x) => x.ketQuaMenhDeQ11 === 'KHONG_KHOP_DIEU_KIEN').length,
    soDieuKienChuaDuNguon: rows.filter((x) => x.ketQuaMenhDeQ11 === 'CHUA_DU_CHUNG_CU').length,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

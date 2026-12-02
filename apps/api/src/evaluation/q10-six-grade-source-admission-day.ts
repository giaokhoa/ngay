import { doiChieuBeNhatNguonQ10TheoViec } from './q10-be-day-original-priority';
import { doiChieuManNhatQ10TheoViec } from './q10-man-day-original-priority';
import { lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay } from './q10-other-nonwaivable-ji-source-day';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Q10 WYG_010-33b..34a / Viet T1 p793-794: before the author divides
 * the remaining days into six grades, the ORIGINAL text EXCLUDES
 * 建破等日 and 專忌之日. The source-book (WYG_010-62b..63a / Viet
 * p821-822) verifies separate military and acupuncture 專忌 which remain
 * taboo even in the presence of 德合赦願.
 *
 * This is an EXECUTED prerequisite for the six-grade route ON A REAL
 * DAY AND ORIGINAL Q11 USE. It cannot assign one of the six grades:
 * other 等日, unknown per-use exceptions, and all grade/德 operands
 * remain unresolved. A hit prohibits bypassing the dedicated taboo
 * by using the generic six-grade scale. It never rates or rejects a day.
 */
export interface LoaiTruSauDangNguonQ10TheoViec {
  maNguon: 'Q10:WYG_010-33b..34a+62a..64a';
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  lyDoLoTrinhSauDangBiChan: readonly (
    'NGAY_KIEN_PHA_NGOAI_SAU_DANG' | 'KY_CHUYEN_BIET_GAP_DUC_VAN_KY'
  )[];
  /** Specific original Q10 source factors, never a blanket Ji for this day. */
  nhanToKyChuyenBietTrungNgay: readonly (
    '兵禁' | '大煞' | '血忌' | '歸忌' | '土符' | '地囊' | '往亡' | '天狗' | '血支'
  )[];
  /** Section §58 explicitly scopes the source Ji to 補垣 only.
   * NEVER classify the whole §58 heading or 塞穴 as a special Ji.
   */
  chuyenKyChiViecCon: readonly Readonly<{ nhanToKy: '土符' | '地囊'; viecConHan: '補垣' }>[];
  trangThai: 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG' | 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG';
  /** Not a positive proof of eligibility, even if no exclusion matches. */
  duocPhepDungSauDang: false;
  duocPhepBoKyChuyenBiet: false;
  duocKetLuanNgay: false;
}

type Input = Pick<
  BoChungCuQ10Q11TheoNgay,
  | 'phamVi'
  | 'soLanTinhYeuToNgay'
  | 'q10'
  | 'q11'
  | 'nguonSauKhoanConLaiQ10'
  | 'kyChuyenBietKhongHoaGiaiQ10'
  | 'kyChuyenBietBoSungQ10'
>;

const FACTOR_SECTION = [
  ['兵禁', 'Q11:SECTION_20'],
  ['兵禁', 'Q11:SECTION_21'],
  ['兵禁', 'Q11:SECTION_22'],
  ['大煞', 'Q11:SECTION_20'],
  ['大煞', 'Q11:SECTION_21'],
  ['大煞', 'Q11:SECTION_22'],
  ['血忌', 'Q11:SECTION_38'],
] as const;

export function xetLoaiTruSauDangQ10TheoViec(
  b: Readonly<Input>,
  maMucNguonQ11: string,
): Readonly<LoaiTruSauDangNguonQ10TheoViec> {
  const matches = /^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.exec(maMucNguonQ11);
  const index = matches ? Number(matches[1]) - 1 : -1;
  const section = b.q11.theoMuc[index];
  const day = b.q10.ngay;
  const ledger = b.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon;
  const exclusion = b.nguonSauKhoanConLaiQ10.pc01.loaiTruSauDangKienPha;
  const specialized = b.kyChuyenBietKhongHoaGiaiQ10;
  if (
    !section ||
    section.maMucNguon !== maMucNguonQ11 ||
    !section.chungNhanTronMenhDeNguon ||
    section.chungNhanTronMenhDeNguon.duocKetLuanNgay !== false ||
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    ledger.maNguon !== 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a' ||
    ledger.ngoaiPhamViNguonHan !== '除建破等日條例簡易及專忌之日無庸分别' ||
    ledger.cauNguonNghiepVu.length !== 6 ||
    ledger.duocPhepPhoChu !== false ||
    ledger.duocKetLuanNgay !== false ||
    exclusion.nguonQ10 !== 'WYG_010-33b..34a' ||
    exclusion.nguonQ4 !== 'Q4:建除十二神' ||
    exclusion.trucTaiGiuaNgay !== day.trucTaiGiuaNgay ||
    exclusion.coGiaoTietDoiChiThang !== day.tietKhiDoiChiThangTrongNgay.length > 0 ||
    exclusion.ketQuaLoaiTru !==
      (day.tietKhiDoiChiThangTrongNgay.length === 0 &&
      (day.trucTaiGiuaNgay === ThapNhiTruc.KIEN || day.trucTaiGiuaNgay === ThapNhiTruc.PHA)
        ? 'DA_CHUNG_MINH_NGOAI_SAU_DANG_DO_KIEN_PHA'
        : 'CHUA_DU_CHUNG_CU') ||
    specialized.ngayDanSu !== day.ngayDanSu ||
    specialized.phamVi !== 'Q10_NHAN_TO_KY_CHUYEN_BIET_GAP_DUC_VAN_GIU_CHUA_CAN_CAT_HUNG' ||
    specialized.bonNhomViecVaBayDieuKien.length !== 7 ||
    specialized.bonNhomViecVaBayDieuKien.some(
      (row, i) =>
        row.maMucNguon !== FACTOR_SECTION[i]?.[1] ||
        row.nhanToKy !== FACTOR_SECTION[i]?.[0] ||
        row.duocKetLuanNgay !== false ||
        row.duocPhepPhoChu !== false ||
        row.ketQuaKiemChungQ10 !==
          (row.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN'
            ? 'KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC'
            : row.ketQuaMenhDeQ11 === 'KHONG_KHOP_DIEU_KIEN'
              ? 'KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT'
              : 'CHUA_DU_CHUNG_CU_TRON_NGAY'),
    )
  )
    throw new Error('Q10 sáu đẳng: không có chứng thư Kiến/Phá/Chuyên Kị cùng nguồn, đúng việc');

  const extraProof = lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay(b);
  if (JSON.stringify(b.kyChuyenBietBoSungQ10) !== JSON.stringify(extraProof)) {
    throw new Error('Q10 sáu đẳng: giả Chuyên Kị nguồn Quy Kị/Thổ Phù/Địa Nang');
  }
  const boSung = extraProof.cacChuyenKyTheoViec.filter(
    (r) => r.maMucNguonQ11 === maMucNguonQ11 && r.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN',
  );
  const boSungTheoViec = boSung.filter((r) => r.viecConHan === null);
  const boSungChiViecCon = boSung.filter((r) => r.viecConHan === '補垣');
  if (boSungChiViecCon.length && maMucNguonQ11 !== 'Q11:SECTION_58') {
    throw new Error('Q10 sáu đẳng: giả Chuyên Kị vá tường sang việc khác');
  }
  // Q10 滿日 WYG_010-36b: 申月又為天狗忌祭祀與德合併猶忌.
  // The original Q11 §1 and the independent Q4 TianGou 申月戌日
  // certificate must BOTH agree; no borrowed taboo for other Q11 uses.
  const fullDay = doiChieuManNhatQ10TheoViec(b, maMucNguonQ11);
  const teTuThienCau = fullDay.kyTeTuThienCauGapDucVanKy;
  if (
    teTuThienCau &&
    (maMucNguonQ11 !== 'Q11:SECTION_01' ||
      fullDay.chungCuThienCauQ11 !== 'KHOP_KY_GOC' ||
      fullDay.trangThai !== 'MAN_CO_THU_NHAT_GOC_CHUA_KHOA_DU')
  )
    throw new Error('Q10 sáu đẳng: giả Kị Thiên Cẩu tế tự theo Mãn nhật tháng Thân');

  // Q10 閉日(血支/) WYG_010-37b 專忌針刺: Q11 §38
  // must prove the dedicated Ji from Q4 before canceling any generic grade.
  const closedDay = doiChieuBeNhatNguonQ10TheoViec(b, maMucNguonQ11);
  const huyetChi = closedDay.kyHuyetChiChuyenKham;
  if (
    huyetChi &&
    (maMucNguonQ11 !== 'Q11:SECTION_38' || closedDay.chungCuHuyetChiQ11 !== 'KHOP_KY_GOC')
  )
    throw new Error('Q10 sáu đẳng: giả Chuyên Kị 血支 châm cứu của Trực Bế');

  const positive = specialized.bonNhomViecVaBayDieuKien.filter(
    (row) => row.maMucNguon === maMucNguonQ11 && row.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN',
  );
  const reasons: LoaiTruSauDangNguonQ10TheoViec['lyDoLoTrinhSauDangBiChan'][number][] = [];
  if (exclusion.ketQuaLoaiTru === 'DA_CHUNG_MINH_NGOAI_SAU_DANG_DO_KIEN_PHA') {
    reasons.push('NGAY_KIEN_PHA_NGOAI_SAU_DANG');
  }
  if (positive.length > 0 || boSungTheoViec.length > 0 || teTuThienCau || huyetChi)
    reasons.push('KY_CHUYEN_BIET_GAP_DUC_VAN_KY');

  return {
    maNguon: 'Q10:WYG_010-33b..34a+62a..64a',
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    maMucNguonQ11,
    lyDoLoTrinhSauDangBiChan: reasons,
    nhanToKyChuyenBietTrungNgay: [
      ...positive.map((row) => row.nhanToKy),
      ...boSungTheoViec.map((row) => row.nhanToKy),
      ...(teTuThienCau ? (['天狗'] as const) : []),
      ...(huyetChi ? (['血支'] as const) : []),
    ],
    chuyenKyChiViecCon: boSungChiViecCon.map((row) => ({
      nhanToKy: row.nhanToKy as '土符' | '地囊',
      viecConHan: '補垣' as const,
    })),
    trangThai:
      reasons.length > 0
        ? 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG'
        : 'CHUA_DU_CHUNG_CU_DUOC_DUNG_SAU_DANG',
    duocPhepDungSauDang: false,
    duocPhepBoKyChuyenBiet: false,
    duocKetLuanNgay: false,
  };
}

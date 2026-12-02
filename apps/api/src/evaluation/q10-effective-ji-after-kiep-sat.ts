import { MaYeuTo } from '../factors/domain/factor-code';
import type { ChungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import type { NgoaiLeKiepSatThuTheoViecQ10 } from './q10-kiep-sat-thu-source-exception';
import type { NgoaiLeTaiSatDucQ10 } from './q10-tai-sat-virtue-source-waiver';
import type { NgoaiLeNguyetSatDucNguyenQ10 } from './q10-nguyet-sat-nguyet-duc-thien-nguyen-waiver';
import type { NgoaiLeNguyetHinhTiBinhQ10 } from './q10-nguyet-hinh-ti-binh-virtue-waiver';
import type { NgoaiLeNguyetHaiHaiDucQ10 } from './q10-nguyet-hai-hai-duc-source-waiver';
import type { NgoaiLeYemDoiChieuDieuQ10 } from './q10-yem-doi-chieu-dieu-five-virtues-waiver';
import type { NgoaiLeDaiThoiHamTriQ10 } from './q10-dai-thoi-ham-tri-original-ji-waiver';
import type { NgoaiLeTuKhiBonDucNguyetYemQ10 } from './q10-tu-khi-virtue-yem-source-waiver';

/**
 * A REAL source-authorized difference between Q11 RAW matched Ji and
 * the resulting Ji after the original Q10 Kiếp Sát/Thu-day and Tai Sát/Đức provisions.
 *
 * IMPORTANT: "remain" means remain after these specific source-certified Q10 provisions, not final
 * Q10 annotated Ji. Other Q10 waivers, priority and full-day weights
 * are unresolved. Never mutate the Q11 certificate itself.
 */
export interface DongKySauMotNgoaiLeNguonQ10 {
  thuTuMenhDeKyQ11: number;
  chuHan: string;
  loaiNguonQ11: string;
  maYeuToQ11: string | null;
}

export interface BangKyQ11SauMotNgoaiLeKiepSatQ10 {
  ngayDanSu: string;
  muiGio: string;
  maMucNguonQ11: string;
  maNguon: 'Q10:WYG_010-39a..56a+Q11:ORIGINAL_JI';
  soMenhDeKyGocQ11: number;
  cacKyNguonQ11DaKhop: readonly DongKySauMotNgoaiLeNguonQ10[];
  cacKyBoRiengTheoQ10: readonly DongKySauMotNgoaiLeNguonQ10[];
  cacKyConSauRiengNgoaiLeKiepSat: readonly DongKySauMotNgoaiLeNguonQ10[];
  cacKyChuaKhoaNguonQ11: readonly DongKySauMotNgoaiLeNguonQ10[];
  soKyKhopGocQ11: number;
  soKyDaBoRiengTheoQ10: number;
  soKyKhopConSauRiengNgoaiLeKiepSat: number;
  /** Remaining raw Ji leaves have NOT undergone the OTHER Q10 rules. */
  daCanHetNgoaiLeKyQ10: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function lapBangKyQ11SauNgoaiLeKiepSatQ10(
  cert: Readonly<ChungNhanTronMenhDeNguonQ11>,
  evidence: Readonly<NgoaiLeKiepSatThuTheoViecQ10>,
  taiSat?: Readonly<NgoaiLeTaiSatDucQ10>,
  nguyetSat?: Readonly<NgoaiLeNguyetSatDucNguyenQ10>,
  nguyetHinh?: Readonly<NgoaiLeNguyetHinhTiBinhQ10>,
  nguyetHai?: Readonly<NgoaiLeNguyetHaiHaiDucQ10>,
  yemDoi?: Readonly<NgoaiLeYemDoiChieuDieuQ10>,
  daiThoi?: Readonly<NgoaiLeDaiThoiHamTriQ10>,
  tuKhi?: Readonly<NgoaiLeTuKhiBonDucNguyetYemQ10>,
): Readonly<BangKyQ11SauMotNgoaiLeKiepSatQ10> {
  const nguonTuKhiGia =
    tuKhi !== undefined &&
    (tuKhi.maMucNguonQ11 !== evidence.maMucNguonQ11 ||
      tuKhi.ngayDanSu !== evidence.ngayDanSu ||
      tuKhi.muiGio !== evidence.muiGio ||
      tuKhi.maNguon !== 'Q10:WYG_010-55a..56a' ||
      tuKhi.duocPhepBoKyKhac !== false ||
      tuKhi.duocPhepPhoChu !== false ||
      tuKhi.duocKetLuanNgay !== false ||
      (tuKhi.duocBoRiengKyTuKhiQ11 &&
        (tuKhi.phepDieuChinh !== 'BO_RIENG_KY_TU_KHI' ||
          tuKhi.ketQuaKyTuKhiQ11 !== 'TU_KHI_KHOP_GOC' ||
          !tuKhi.coBonDucNguonKhop ||
          tuKhi.trangThaiNgoaiLe !== 'KHONG_PHAM_NGUYET_YEM_THEO_Q10' ||
          ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22', 'Q11:SECTION_36'].includes(
            tuKhi.maMucNguonQ11,
          ))));
  const nguonDaiThoiGia =
    daiThoi !== undefined &&
    (daiThoi.maMucNguonQ11 !== evidence.maMucNguonQ11 ||
      daiThoi.ngayDanSu !== evidence.ngayDanSu ||
      daiThoi.muiGio !== evidence.muiGio ||
      daiThoi.maNguon !== 'Q10:WYG_010-52a..53b' ||
      daiThoi.maNgoaiLePhoChu29Q10 !== 'Q10:PHO_CHU_29' ||
      daiThoi.duocBoDaiThoiKhiGapPC29 !== false ||
      (daiThoi.ketQuaNguonNgayPC29 === 'KHOP_DIEU_KIEN' && !daiThoi.baNgoaiLeTuBaiQ5Q4.length) ||
      (daiThoi.ketQuaNguonNgayPC29 === 'KHONG_KHOP_DIEU_KIEN' &&
        daiThoi.baNgoaiLeTuBaiQ5Q4.length !== 0) ||
      daiThoi.duocPhepBoKyKhac !== false ||
      daiThoi.duocPhepPhoChu !== false ||
      daiThoi.duocKetLuanNgay !== false ||
      (daiThoi.duocBoRiengKyDaiThoiHamTriQ11 &&
        (daiThoi.phepDieuChinh !== 'BO_RIENG_DAI_THOI_HAM_TRI' ||
          daiThoi.ketQuaKyGocQ11 !== 'DONG_YEU_TO_KY_KHOP' ||
          daiThoi.ketQuaNguonNgayPC29 !== 'KHONG_KHOP_DIEU_KIEN' ||
          daiThoi.baNgoaiLeTuBaiQ5Q4.length !== 0 ||
          ![
            'TRU_NGAY_QUAN_NHAT_BON_THANG_MANH',
            'CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT',
            'CHAP_NGAY_LUC_HAI_SUU_MUI_GAP_HAI_DUC',
          ].includes(daiThoi.trangThaiNguon) ||
          (daiThoi.trangThaiNguon === 'TRU_NGAY_QUAN_NHAT_BON_THANG_MANH' &&
            daiThoi.ketQuaQuanNhatQ5 !== 'KHOP_DIEU_KIEN') ||
          (daiThoi.trangThaiNguon === 'CHAP_NGAY_LUC_HOP_THANG_THIN_TUAT' &&
            daiThoi.ketQuaLucHopQ4Q11 !== 'KHOP_DIEU_KIEN') ||
          (daiThoi.trangThaiNguon === 'CHAP_NGAY_LUC_HAI_SUU_MUI_GAP_HAI_DUC' &&
            (daiThoi.ketQuaLucHaiQ4Q11 !== 'KHOP_DIEU_KIEN' || !daiThoi.coMotTrongHaiDucQ5Khop)) ||
          ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'].includes(daiThoi.maMucNguonQ11))));
  const nguonYemDoiGia =
    yemDoi !== undefined &&
    (yemDoi.maMucNguonQ11 !== evidence.maMucNguonQ11 ||
      yemDoi.ngayDanSu !== evidence.ngayDanSu ||
      yemDoi.muiGio !== evidence.muiGio ||
      yemDoi.maNguon !== 'Q10:WYG_010-51b..52a' ||
      yemDoi.duocPhepBoKyKhac !== false ||
      yemDoi.duocPhepPhoChu !== false ||
      yemDoi.duocKetLuanNgay !== false ||
      (yemDoi.duocBoRiengKyYemDoiChieuDieuQ11 &&
        (yemDoi.phepDieuChinh !== 'BO_RIENG_YEM_DOI_HOAC_CHIEU_DIEU' ||
          yemDoi.ketQuaLaKyQ11 !== 'KY_GOC_KHOP' ||
          yemDoi.trangThaiGioiHan !== 'KHONG_PHAM_NGUYET_PHA_TRON_NGAY' ||
          !yemDoi.coDucHoacXaNguonKhop ||
          yemDoi.ketQuaKyNguyetPhaQ11 !== 'KHONG_KHOP_DIEU_KIEN' ||
          (yemDoi.maMucNguonQ11 !== 'Q11:SECTION_27' &&
            yemDoi.maMucNguonQ11 !== 'Q11:SECTION_66' &&
            yemDoi.maMucNguonQ11 !== 'Q11:SECTION_67'))));
  const nguonHaiGia =
    nguyetHai !== undefined &&
    (nguyetHai.maMucNguonQ11 !== evidence.maMucNguonQ11 ||
      nguyetHai.ngayDanSu !== evidence.ngayDanSu ||
      nguyetHai.muiGio !== evidence.muiGio ||
      nguyetHai.maNguon !== 'Q10:WYG_010-45b..46a' ||
      nguyetHai.duocPhepBoKyKhac !== false ||
      nguyetHai.duocPhepPhoChu !== false ||
      nguyetHai.duocKetLuanNgay !== false ||
      (nguyetHai.duocBoRiengKyNguyetHaiQ11 &&
        (nguyetHai.phepDieuChinh !== 'BO_RIENG_KY_NGUYET_HAI' ||
          nguyetHai.ketQuaKyNguyetHaiQ11 !== 'NGUYET_HAI_KHOP_GOC' ||
          nguyetHai.coMotTrongHaiDucKhop !== true ||
          !(
            (nguyetHai.trangThaiNgay === 'MAO_DAU_TRU_THU_NHAT' &&
              nguyetHai.ketQuaThuNhatQ5 === 'KHOP_DIEU_KIEN') ||
            (nguyetHai.trangThaiNgay === 'SUU_MUI_CHAP_DAI_THOI' &&
              nguyetHai.ketQuaDaiThoiQ11 === 'KHOP_DIEU_KIEN')
          ))));

  if (
    cert.maMucNguon !== evidence.maMucNguonQ11 ||
    cert.daKhoaVanBanHaiChungBan !== true ||
    cert.duocKetLuanNgay !== false ||
    cert.soMenhDeKyGoc !== cert.cacMenhDeKy.length ||
    evidence.maNguon !== 'Q10:WYG_010-39a..40a' ||
    evidence.duocPhepBoKyKhac !== false ||
    evidence.duocPhepPhoChu !== false ||
    evidence.duocKetLuanNgay !== false ||
    evidence.duocBoRiengKyKiepSatQ11 !==
      (evidence.phepDieuChinh === 'KHONG_CON_KY_BOI_RIENG_KIEP_SAT_CHO_VIEC_NAY') ||
    evidence.kyKiepSatVanGiuTheoQ10 !==
      (evidence.phepDieuChinh === 'GIU_NGUYEN_KY_KIEP_SAT_CHO_QUAN_SU_Y_TE') ||
    nguonTuKhiGia ||
    nguonDaiThoiGia ||
    nguonYemDoiGia ||
    nguonHaiGia ||
    (nguyetHinh !== undefined &&
      (nguyetHinh.maMucNguonQ11 !== evidence.maMucNguonQ11 ||
        nguyetHinh.ngayDanSu !== evidence.ngayDanSu ||
        nguyetHinh.muiGio !== evidence.muiGio ||
        nguyetHinh.maNguon !== 'Q10:WYG_010-43b..44b' ||
        nguyetHinh.duocPhepBoKyKhac !== false ||
        nguyetHinh.duocPhepPhoChu !== false ||
        nguyetHinh.duocKetLuanNgay !== false ||
        (nguyetHinh.duocBoRiengKyNguyetHinhQ11 &&
          (nguyetHinh.phepDieuChinh !== 'BO_RIENG_KY_NGUYET_HINH' ||
            nguyetHinh.ketQuaKyNguyetHinhQ11 !== 'NGUYET_HINH_KHOP_GOC' ||
            !nguyetHinh.coDucNguyenKhop)))) ||
    (nguyetSat !== undefined &&
      (nguyetSat.maMucNguonQ11 !== evidence.maMucNguonQ11 ||
        nguyetSat.ngayDanSu !== evidence.ngayDanSu ||
        nguyetSat.muiGio !== evidence.muiGio ||
        nguyetSat.maNguon !== 'Q10:WYG_010-41b..42b' ||
        nguyetSat.duocPhepBoKyKhac !== false ||
        nguyetSat.duocPhepPhoChu !== false ||
        nguyetSat.duocKetLuanNgay !== false ||
        (nguyetSat.duocBoRiengKyNguyetSatQ11 &&
          (nguyetSat.phepDieuChinh !== 'BO_RIENG_KY_NGUYET_SAT' ||
            nguyetSat.ketQuaKyNguyetSatQ11 !== 'NGUYET_SAT_KHOP_GOC' ||
            !nguyetSat.coDucHoacNguyenNguonKhop)))) ||
    (taiSat !== undefined &&
      (taiSat.maMucNguonQ11 !== evidence.maMucNguonQ11 ||
        taiSat.ngayDanSu !== evidence.ngayDanSu ||
        taiSat.muiGio !== evidence.muiGio ||
        taiSat.maNguon !== 'Q10:WYG_010-40b..41b' ||
        taiSat.duocPhepBoKyKhac !== false ||
        taiSat.duocPhepPhoChu !== false ||
        taiSat.duocKetLuanNgay !== false ||
        (taiSat.duocBoRiengKyTaiSatQ11 &&
          (taiSat.phepDieuChinh !== 'BO_RIENG_KY_TAI_SAT_CHO_DUNG_VIEC' ||
            taiSat.ketQuaKyTaiSatQ11 !== 'TAI_SAT_KHOP_GOC' ||
            !taiSat.coDucKhopNguonTrongNgay)))) ||
    (evidence.duocBoRiengKyThuNhatQ11 &&
      (evidence.trangThaiNgay !== 'DA_CHUNG_MINH_THU_THANG_DAN_THAN_LUC_HOP' ||
        evidence.ketQuaKyThuNhatNguonQ11 !== 'KY_THU_KHOP_GOC'))
  )
    throw new Error('Q10: không thể giảm lá Kị Q11 nếu chứng thư nguyên gốc/trạng thái giả');

  const typed = cert.cacMenhDeKy.map((r, i) => ({
    thuTuMenhDeKyQ11: i,
    chuHan: r.chuHan,
    loaiNguonQ11: r.loai,
    maYeuToQ11: r.loai === 'YEU_TO' ? r.maYeuTo : null,
    status: r.ketQuaDieuKien,
  }));
  if (
    typed.some(
      (r) => !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(r.status),
    )
  )
    throw new Error('Q10: chứng thư Q11 có mệnh đề Kị giả trạng thái');
  const positive = typed.filter((r) => r.status === 'KHOP_DIEU_KIEN');
  const unresolved = typed.filter((r) => r.status === 'CHUA_DU_CHUNG_CU');
  const matchedKiEp = positive.filter(
    (r) => r.chuHan === '劫煞' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.KIEP_SAT,
  );
  if (evidence.duocBoRiengKyKiepSatQ11) {
    if (matchedKiEp.length !== 1 || evidence.ketQuaKyKiepSatNguonQ11 !== 'KY_KIEP_SAT_KHOP_GOC')
      throw new Error('Q10: không được bỏ Kị Kiếp Sát khi thiếu đúng lá Q11 nguồn');
  }
  const matchedThu = positive.filter(
    (r) => r.chuHan === '收日' && r.loaiNguonQ11 === 'TRUC' && r.maYeuToQ11 === null,
  );
  if (evidence.duocBoRiengKyThuNhatQ11 && matchedThu.length !== 1)
    throw new Error('Q10: không thể bỏ 收日 nếu thiếu lá Kị Trực Thu gốc Q11');
  const matchedTai = positive.filter(
    (r) => r.chuHan === '災煞' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.TAI_SAT,
  );
  if (taiSat?.duocBoRiengKyTaiSatQ11 && matchedTai.length !== 1)
    throw new Error('Q10: không được bỏ 災煞 nếu thiếu đúng lá Kị Tai Sát Q11');
  const matchedNguyet = positive.filter(
    (r) =>
      r.chuHan === '月煞' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.NGUYET_SAT,
  );
  if (nguyetSat?.duocBoRiengKyNguyetSatQ11 && matchedNguyet.length !== 1)
    throw new Error('Q10: không thể bỏ 月煞 khi thiếu lá Kị Nguyệt Sát gốc Q11');
  const matchedHinh = positive.filter(
    (r) =>
      r.chuHan === '月刑' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.NGUYET_HINH,
  );
  if (nguyetHinh?.duocBoRiengKyNguyetHinhQ11 && matchedHinh.length !== 1)
    throw new Error('Q10: không thể bỏ 月刑 khi thiếu đúng lá Kị Nguyệt Hình gốc Q11');
  const matchedHai = positive.filter(
    (r) =>
      r.chuHan === '月害' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.NGUYET_HAI,
  );
  if (nguyetHai?.duocBoRiengKyNguyetHaiQ11 && matchedHai.length !== 1)
    throw new Error('Q10: không thể bỏ 月害 khi thiếu lá Kị Nguyệt Hại gốc Q11');
  const yemDoiMatched = positive.filter(
    (r) =>
      (r.chuHan === '厭對' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.YEM_DOI) ||
      (r.chuHan === '招搖' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.CHIEU_DIEU),
  );
  const matchingYem = yemDoiMatched.filter(
    (r) => r.chuHan === yemDoi?.chuHanKyNguon && r.maYeuToQ11 === yemDoi?.maYeuToKyNguon,
  );
  if (yemDoi?.duocBoRiengKyYemDoiChieuDieuQ11 && matchingYem.length !== 1)
    throw new Error('Q10: không được bỏ 厭對/招搖 nếu thiếu đúng lá Kị nguồn Q11');
  const matchedDaiThoi = positive.filter(
    (r) =>
      (r.chuHan === '大時' || r.chuHan === '咸池') &&
      r.loaiNguonQ11 === 'YEU_TO' &&
      r.maYeuToQ11 === MaYeuTo.DAI_THOI &&
      r.chuHan === daiThoi?.chuHanKyNguon,
  );
  if (daiThoi?.duocBoRiengKyDaiThoiHamTriQ11 && matchedDaiThoi.length !== 1)
    throw new Error('Q10: không thể bỏ 大時/咸池 khi thiếu đúng lá Kị Q11 nguồn');
  const matchedTuKhi = positive.filter(
    (r) => r.chuHan === '死氣' && r.loaiNguonQ11 === 'YEU_TO' && r.maYeuToQ11 === MaYeuTo.TU_KHI,
  );
  if (tuKhi?.duocBoRiengKyTuKhiQ11 && matchedTuKhi.length !== 1)
    throw new Error('Q10: không thể bỏ 死氣 khi thiếu lá Kị Tử Khí gốc Q11');
  const removed = [
    ...(evidence.duocBoRiengKyKiepSatQ11 ? matchedKiEp : []),
    ...(evidence.duocBoRiengKyThuNhatQ11 ? matchedThu : []),
    ...(taiSat?.duocBoRiengKyTaiSatQ11 ? matchedTai : []),
    ...(nguyetSat?.duocBoRiengKyNguyetSatQ11 ? matchedNguyet : []),
    ...(nguyetHinh?.duocBoRiengKyNguyetHinhQ11 ? matchedHinh : []),
    ...(nguyetHai?.duocBoRiengKyNguyetHaiQ11 ? matchedHai : []),
    ...(yemDoi?.duocBoRiengKyYemDoiChieuDieuQ11 ? matchingYem : []),
    ...(daiThoi?.duocBoRiengKyDaiThoiHamTriQ11 ? matchedDaiThoi : []),
    ...(tuKhi?.duocBoRiengKyTuKhiQ11 ? matchedTuKhi : []),
  ].sort((a, b) => a.thuTuMenhDeKyQ11 - b.thuTuMenhDeKyQ11);
  const retained = positive.filter(
    (r) => !removed.some((x) => x.thuTuMenhDeKyQ11 === r.thuTuMenhDeKyQ11),
  );
  const asRows = (rows: typeof typed): DongKySauMotNgoaiLeNguonQ10[] =>
    rows.map((r) => ({
      thuTuMenhDeKyQ11: r.thuTuMenhDeKyQ11,
      chuHan: r.chuHan,
      loaiNguonQ11: r.loaiNguonQ11,
      maYeuToQ11: r.maYeuToQ11,
    }));

  return {
    ngayDanSu: evidence.ngayDanSu,
    muiGio: evidence.muiGio,
    maMucNguonQ11: evidence.maMucNguonQ11,
    maNguon: 'Q10:WYG_010-39a..56a+Q11:ORIGINAL_JI',
    soMenhDeKyGocQ11: cert.soMenhDeKyGoc,
    cacKyNguonQ11DaKhop: asRows(positive),
    cacKyBoRiengTheoQ10: asRows(removed),
    cacKyConSauRiengNgoaiLeKiepSat: asRows(retained),
    cacKyChuaKhoaNguonQ11: asRows(unresolved),
    soKyKhopGocQ11: positive.length,
    soKyDaBoRiengTheoQ10: removed.length,
    soKyKhopConSauRiengNgoaiLeKiepSat: retained.length,
    daCanHetNgoaiLeKyQ10: false,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}

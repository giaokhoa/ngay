import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { DANH_MUC_73_DUNG_SU_Q11, kiemTraDanhMuc73Q11 } from './hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11, LOI_KET_CHUNG_HAN_Q11 } from './hiep-ky-q11-han-clause-ledger';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from './hiep-ky-q10-pho-chu';
import { laySaiKhacNguonHan } from './han-source-discrepancies';
import {
  BANG_60_CAP_TUONG_CHU_Q33,
  BANG_60_TUONG_CHU_VIET_SHA256,
  kiemTraBang60CapQ33,
} from './hiep-ky-q33-60-tuong-chu-pairs';
import {
  MENH_DE_MO_BANG_TUONG_CHU_Q33,
  kiemTraMenhDeMoBangQ33,
} from './hiep-ky-q33-opening-conditions';
import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import {
  MENH_DE_TU_TAO_Q33,
  kiemTraMenhDeTuTaoQ33,
  phanLoaiNguonTuTaoQ33,
} from './hiep-ky-q33-construction-scope';
import { MENH_DE_TU_PHUONG_Q33, kiemTraMenhDeTuPhuongQ33 } from './hiep-ky-q33-direction-source';
import { taoPhienBanKhoNguonHiepKy } from './hiep-ky-source-build-revision';
import { layDauHieuNguPhapHanMucQ11 } from '../evaluation/q11-original-grammar-ledger';
import {
  LOI_DAN_SAU_DANG_Q10_HAN,
  lapChungCuSauDangNguonQ10,
} from '../evaluation/q10-six-grade-original-balance-source';
import {
  HO_SO_36_QUYEN_HIEP_KY,
  NHOM_QUYEN_HIEP_KY,
  PHIEN_BAN_NGUON_HIEP_KY,
  HoSoQuyenHiepKy,
} from './hiep-ky-registry';

/**
 * Public read-only BOOK DATA. No PDF download, executable date rules, DB or personal data.
 * The Q11 original-clauses endpoint returns ONE verified Hán excerpt, never a date verdict.
 * Do not expose knowledge/rules endpoint; the content is the validated book registry.
 */
export interface QuyenCongKhaiHiepKy {
  quyen: number;
  tenPhanHan: string;
  nhomMa: string;
  nhomViet: string;
  nhomHan: string;
  tapViet: 1 | 2;
  trangThaiKiemChung: 'CHUA_IMPLEMENT' | 'ORACLE_MOT_PHAN';
  phamViOracle?: string;
  /** Hán Q14 explicitly uses a fallback, not a fake Kanripo _014.txt. */
  nguonHan: 'KANRIPO_WYG' | 'WIKISOURCE_WYG_FALLBACK';
}

export interface DanhMucSachHiepKy {
  tacPham: '欽定協紀辨方書';
  banChung: 'VIET_TAP_1_2_DOI_CHIEU_HAN_WYG';
  soQuyen: 36;
  soQuyenOracleMotPhan: number;
  soQuyenChuaImplement: number;
  soQuyenOracleDayDu: 0;
  nhom: readonly {
    ma: string;
    tenViet: string;
    tenHan: string;
    tuQuyen: number;
    denQuyen: number;
  }[];
  quyen: readonly QuyenCongKhaiHiepKy[];
  nguonHanKanripoRevision: string;
  nguonHanQ14FallbackRevision: string | undefined;
}

function chuyenQuyen(hoSo: HoSoQuyenHiepKy): QuyenCongKhaiHiepKy {
  return {
    quyen: hoSo.quyen,
    tenPhanHan: hoSo.banHan.tenPhan,
    nhomMa: hoSo.nhom.ma,
    nhomViet: hoSo.nhom.tenViet,
    nhomHan: hoSo.nhom.tenHan,
    tapViet: hoSo.banViet.tap,
    trangThaiKiemChung: hoSo.banHan.trangThai,
    ...(hoSo.banHan.phamViOracle ? { phamViOracle: hoSo.banHan.phamViOracle } : {}),
    nguonHan: hoSo.banHan.nguon,
  };
}

@Controller('book')
export class SachHiepKyController {
  @Get('volumes')
  danhMuc(): DanhMucSachHiepKy {
    const quyen = HO_SO_36_QUYEN_HIEP_KY.map(chuyenQuyen);
    return {
      tacPham: '欽定協紀辨方書',
      banChung: 'VIET_TAP_1_2_DOI_CHIEU_HAN_WYG',
      soQuyen: 36,
      soQuyenOracleMotPhan: quyen.filter((item) => item.trangThaiKiemChung === 'ORACLE_MOT_PHAN')
        .length,
      soQuyenChuaImplement: quyen.filter((item) => item.trangThaiKiemChung === 'CHUA_IMPLEMENT')
        .length,
      soQuyenOracleDayDu: 0,
      nhom: NHOM_QUYEN_HIEP_KY,
      quyen,
      nguonHanKanripoRevision: PHIEN_BAN_NGUON_HIEP_KY.hanKanripoRevision,
      nguonHanQ14FallbackRevision: PHIEN_BAN_NGUON_HIEP_KY.hanQ14FallbackRevision,
    };
  }

  /** Q11 is an index of book sections, never 73 independent date calculators. */
  @Get('volumes/11/sections')
  mucDungSuQ11() {
    const loi = kiemTraDanhMuc73Q11();
    if (loi.length) throw new Error(`Q11 registry không nhất quán: ${loi.join('; ')}`);
    return {
      quyen: 11 as const,
      loai: 'MUC_LUC_NGUON_KHONG_PHAI_RULE_CHON_NGAY' as const,
      soMuc: DANH_MUC_73_DUNG_SU_Q11.length,
      soMucCoVertical: DANH_MUC_73_DUNG_SU_Q11.filter((item) => item.coVerticalHienTai).length,
      soMucChuaCoVertical: DANH_MUC_73_DUNG_SU_Q11.filter((item) => !item.coVerticalHienTai).length,
      muc: DANH_MUC_73_DUNG_SU_Q11,
    };
  }

  /** Original Q10 WYG_010-33b..34a methodological introduction.
   * Read-only SOURCE text, NOT a day grading API and NOT the 31 PC clauses.
   */
  @Get('volumes/10/six-grade-commentary')
  loiDanSauDangQ10() {
    const nguon = lapChungCuSauDangNguonQ10();
    if (
      nguon.cauNguonNghiepVu.length !== 6 ||
      nguon.haiViDuChuyenKyTheoViec.length !== 2 ||
      nguon.duocPhepPhoChu !== false ||
      nguon.duocKetLuanNgay !== false
    ) {
      throw new Error('Q10 sáu đẳng gốc chưa bảo toàn ranh nguồn / kết luận ngày');
    }
    return {
      quyen: 10 as const,
      maNguon: nguon.maNguon,
      trangHan: ['WYG_010-33b', 'WYG_010-34a'] as const,
      nguyenVanHan: LOI_DAN_SAU_DANG_Q10_HAN,
      chungCu: nguon,
      phamVi: 'NGUYEN_VAN_HAN_SAU_DANG_CHUA_DU_ORACLE_NGAY' as const,
      duocPhepPhoChu: false as const,
      duocKetLuanNgay: false as const,
    };
  }

  /** Q10 includes 30 凡 + final exception paragraph, not 31 verified evaluators. */
  @Get('volumes/10/original-clauses')
  nguyenVanHanQ10(@Query('maKhoan') maKhoan?: string) {
    const dieule = DIEU_LE_PHO_CHU_Q10.find((x) => x.ma === maKhoan);
    if (!dieule) throw new BadRequestException('Cần mã nguồn Q10:PHO_CHU_01..31');
    const goc = MUC_NGUON_PHO_CHU_Q10[dieule.so - 1];
    if (!goc || goc.ma !== dieule.ma) throw new Error('Nguồn Phô chú Q10 không khớp registry');
    const thieuBanViet = dieule.banDichViet === 'BI_LUOC_KHOAN';
    const thieuCapPC31 = dieule.so === 31;
    const khacDanhXungPC30 = dieule.so === 30;
    const saiKhacPC30 = khacDanhXungPC30
      ? laySaiKhacNguonHan('Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM')
      : undefined;
    if (
      khacDanhXungPC30 &&
      (!saiKhacPC30 ||
        saiKhacPC30.loai !== 'VIET_HAN_NOI_DUNG' ||
        saiKhacPC30.quyen !== 10 ||
        saiKhacPC30.anchorHan !== 'KR3g0051_WYG_010-77a' ||
        dieule.saiKhacIds?.length !== 1 ||
        dieule.saiKhacIds[0] !== saiKhacPC30.ma ||
        goc.trangThai !== 'BI_CHAN_NGUON' ||
        goc.saiKhacIds?.[0] !== saiKhacPC30.ma ||
        dieule.nguyenVanHan !== '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日' ||
        dieule.trangViet !== 837 ||
        dieule.trangHan.join(',') !== '77a')
    )
      throw new Error('Q10 PC30 mất cổng sai khác Nguyệt kiến (Việt) / 月厭 (Hán)');
    const saiKhacPC31 = thieuCapPC31
      ? laySaiKhacNguonHan('Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN')
      : undefined;
    if (
      thieuCapPC31 &&
      (!saiKhacPC31 ||
        saiKhacPC31.loai !== 'VIET_HAN_NOI_DUNG' ||
        saiKhacPC31.quyen !== 10 ||
        saiKhacPC31.anchorHan !== 'KR3g0051_WYG_010-77a' ||
        dieule.saiKhacIds?.length !== 1 ||
        dieule.saiKhacIds[0] !== saiKhacPC31.ma ||
        goc.trangThai !== 'BI_CHAN_NGUON' ||
        goc.saiKhacIds?.[0] !== saiKhacPC31.ma ||
        dieule.trangViet !== 837 ||
        dieule.trangHan.join(',') !== '77a')
    )
      throw new Error('Q10 PC31 mất cổng sai khác 7 cặp Việt/8 cặp Hán');
    if (thieuBanViet && (dieule.so !== 23 || goc.trangThai !== 'BI_CHAN_NGUON')) {
      throw new Error('Q10 PC23 mất cổng ghi chú sai khác Việt-Hán');
    }
    // Discrepancy REPLAY uses the ONE existing bilingual source registry.
    // Printed p.837/PDF844 is a location of adjacent PC22 and PC24,
    // explicitly NOT a fabricated Vietnamese PC23 quote.
    const discrepancy = thieuBanViet
      ? laySaiKhacNguonHan('Q10_PHO_CHU_PC23_VIET_OMISSION')
      : undefined;
    if (
      thieuBanViet &&
      (dieule.saiKhacIds?.length !== 1 ||
        !discrepancy ||
        dieule.saiKhacIds[0] !== discrepancy.ma ||
        discrepancy.loai !== 'VIET_HAN_NOI_DUNG' ||
        discrepancy.quyen !== 10 ||
        discrepancy.anchorHan !== 'KR3g0051_WYG_010-76a' ||
        dieule.trangHan.join(',') !== '76a' ||
        dieule.trangViet !== 837)
    ) {
      throw new Error('Q10 PC23 không còn chứng bản sai khác xác minh từ Việt-Hán');
    }
    return {
      quyen: 10 as const,
      maKhoan: dieule.ma,
      so: dieule.so,
      trangHan: dieule.trangHan.map((page) => 'WYG_010-' + page),
      nguyenVanHan: dieule.nguyenVanHan,
      trangVietDinhVi: thieuBanViet ? null : dieule.trangViet,
      tinhTrangBanViet: thieuBanViet
        ? ('BI_LUOC_KHOAN_PC23' as const)
        : khacDanhXungPC30
          ? ('KHAC_DANH_XUNG_NGUYET_KIEN_NGUYET_YEM_PC30' as const)
          : thieuCapPC31
            ? ('BI_LUOC_CAP_THANG_BAY_PC31' as const)
            : ('DA_DINH_VI_CHUA_DU_ORACLE' as const),
      // Machine-checkable source discrepancy with NO translated clause.
      // The two pages are lookup anchors only, not a Vietnamese rule ref.
      chiTietSaiKhac: discrepancy
        ? {
            ma: discrepancy.ma,
            loai: discrepancy.loai,
            quyen: discrepancy.quyen,
            anchorHan: discrepancy.anchorHan,
            banViet: 'KHONG_CO_CAU_VIET_TUONG_UNG' as const,
            tapVietKhaoSat: 1 as const,
            trangInVietDaKhaoSat: [836, 837] as const,
            trangPdfVietDaKhaoSat: [843, 844] as const,
            chinhSach: 'KHONG_KICH_HOAT_PC23_KHI_CHUA_CO_ORACLE' as const,
            duocPhepPhoChu: false as const,
            duocKetLuanNgay: false as const,
          }
        : saiKhacPC30
          ? {
              ma: saiKhacPC30.ma,
              loai: saiKhacPC30.loai,
              quyen: 10 as const,
              anchorHan: saiKhacPC30.anchorHan,
              banViet: 'IN_NGUYET_KIEN_KHONG_PHAI_NGUYET_YEM' as const,
              tenKyViet: 'Nguyệt kiến' as const,
              tenKyHan: '月厭' as const,
              tapVietKhaoSat: 1 as const,
              trangInVietDaKhaoSat: [837] as const,
              trangPdfVietDaKhaoSat: [844] as const,
              chinhSach: 'GIU_SAI_KHAC_PC30_KHONG_XOA_KY' as const,
              duocPhepPhoChu: false as const,
              duocKetLuanNgay: false as const,
            }
          : saiKhacPC31
            ? {
                ma: saiKhacPC31.ma,
                loai: saiKhacPC31.loai,
                quyen: 10 as const,
                anchorHan: saiKhacPC31.anchorHan,
                banViet: 'BAY_CAP_THIEU_THANG_BAY_MAU_THAN' as const,
                tapVietKhaoSat: 1 as const,
                trangInVietDaKhaoSat: [837, 838] as const,
                trangPdfVietDaKhaoSat: [844, 845] as const,
                capThieuChinhXac: '七月戊申' as const,
                soCapHan: 8 as const,
                soCapViet: 7 as const,
                chinhSach: 'KHONG_TU_THEM_CAP_VIET_HOAC_TUYEN_BO_PHO_CHU_PC31' as const,
                duocPhepPhoChu: false as const,
                duocKetLuanNgay: false as const,
              }
            : null,
      phamVi: 'NGUYEN_VAN_HAN_Q10_CHUA_ORACLE_PHO_CHU_31_KHOAN' as const,
      duocPhepPhoChu: false as const,
      duocKetLuanNgay: false as const,
    };
  }

  /** Verbatim Hán book text for ONE of 73 headings. No date or rule evaluation. */
  @Get('volumes/11/original-clauses')
  nguyenVanHanQ11(@Query('maMucNguon') maMucNguon?: string) {
    const han = maMucNguon ? layNguyenVanHanMucQ11(maMucNguon) : null;
    if (!han) throw new BadRequestException('Cần mã nguồn Q11:SECTION_01..73');
    const grammar = layDauHieuNguPhapHanMucQ11(han.maMucNguon);
    if (!grammar) throw new Error('Bản ghi cú pháp Hán không khớp mục Q11 gốc');
    return {
      quyen: 11 as const,
      maMucNguon: han.maMucNguon,
      tieuDeHan: han.tieuDeHan,
      trangHanMoDau: 'WYG_011-' + han.trangHanMoDau,
      nenHan: han.nenHan,
      kyHan: han.kyHan,
      dauHieuNguPhapGoc: grammar.dauHieu,
      daKhoaCuPhapToanMuc: false as const,
      ghiChuCuoiQuyenHan: han.nenHan === null ? LOI_KET_CHUNG_HAN_Q11 : null,
      phamVi: 'NGUYEN_VAN_HAN_Q11_KHONG_PHAI_ORACLE_Q10_HAY_DICH_VIET_DAY_DU' as const,
      duocKetLuanNgay: false as const,
      duocPhepPhoChu: false as const,
    };
  }

  /**
   * D1.5 intake. Only classifies which ORIGINAL Q33 construction passages
   * must be read for a spatial context; NEVER chooses a date or direction.
   * POST because inputs describe a repair site, not static public index;
   * caller year of birth, DOB, angle, place and calendar date are NOT read.
   */
  @Post('volumes/33/construction-source-scope')
  @HttpCode(200)
  phanLoaiChungCuTuTaoQ33(@Body() body: unknown) {
    const classified = phanLoaiNguonTuTaoQ33(body);
    if (classified.loai === 'LOI_CAU_TRUC') {
      throw new BadRequestException(
        'Chỉ nhận loai LAM_MOI hoặc SUA_NHA_DANG_O; sửa nhà cần viTriTuSua và boolean nhaHaiPhia. Không nhận ngày/năm sinh.',
      );
    }
    const errors = kiemTraMenhDeTuTaoQ33();
    if (errors.length) throw new Error('Nguồn tu tạo Q33 chưa đạt kiểm toán: ' + errors.join('; '));
    const clauses = classified.maMenhDePhaiDoc.map((id) => {
      const source = MENH_DE_TU_TAO_Q33.find((row) => row.id === id);
      if (!source || source.duocPhepKetLuanNgay !== false) {
        throw new Error('Q33 mất chữ nguồn hoặc gán kết luận ngày không phép: ' + id);
      }
      return source;
    });
    return {
      quyen: 33 as const,
      phamVi: 'CHI_PHAN_LOAI_MENH_DE_TU_TAO_KHONG_CHON_NGAY' as const,
      tinhHuongNguon: classified.loai,
      maMenhDePhaiDoc: classified.maMenhDePhaiDoc,
      soMenhDePhaiDoc: clauses.length,
      menhDeNguonPhaiDoc: clauses,
      thieuNguCanh:
        classified.loai === 'CHUA_KHOA_PHAM_VI_THUC_TE'
          ? (['viTriTuSua'] as const)
          : ([] as readonly string[]),
      canBoSungNguonQ2Q3Q8Q10: true as const,
      duocPhepKetLuanNgay: false as const,
    };
  }

  /**
   * Q33 source catalogue for research ONLY, no user-specific calendar input.
   * Deliberately returns all original printed pairs and four pre-table clauses,
   * so a consumer cannot mistake 'not in the 60-row list' for 'safe'.
   * No year-of-birth, DOB, IP-derived place or personal query in this URL.
   */
  @Get('volumes/33/source-evidence')
  chungCuTuongChuQ33() {
    const errors = [
      ...kiemTraBang60CapQ33(),
      ...kiemTraMenhDeMoBangQ33(),
      ...kiemTraMenhDeTuTaoQ33(),
      ...kiemTraMenhDeTuPhuongQ33(),
    ];
    if (errors.length) {
      throw new Error('Q33 canonical source audit failed: ' + errors.join('; '));
    }
    const han = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 33);
    if (!han || han.sha256 !== 'adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87') {
      throw new Error('Q33 Han witness manifest revision invalid');
    }
    return {
      quyen: 33 as const,
      muc: '論相主' as const,
      tapViet: 2 as const,
      phamVi: 'NGUON_GOC_Q33_CHUA_DU_ORACLE_NGAY' as const,
      soDongBangViet: BANG_60_CAP_TUONG_CHU_Q33.length,
      soDongDaDoiChieuHan: BANG_60_CAP_TUONG_CHU_Q33.filter(
        (row) => row.doiChieuHan && row.thamChieuHan?.daXacMinh,
      ).length,
      soMenhDeTruocBang: MENH_DE_MO_BANG_TUONG_CHU_Q33.length,
      soMenhDeTuTao: MENH_DE_TU_TAO_Q33.length,
      soMenhDeTuTaoDuocPhepKetLuanNgay: 0 as const,
      soMenhDeTuPhuong: MENH_DE_TU_PHUONG_Q33.length,
      soMenhDeTuPhuongDuocPhepKetLuanNgay: 0 as const,
      soDongDuocPhepKetLuanNgay: 0 as const,
      soMenhDeDuocPhepKetLuanNgay: 0 as const,
      fingerprintBangVietSha256: BANG_60_TUONG_CHU_VIET_SHA256,
      nguonHanSha256: han.sha256,
      /** CONTENT revision for source + legacy definitions, not a Q10 day oracle. */
      phienBanKhoNguon: taoPhienBanKhoNguonHiepKy().maPhienBan,
      /** Source is informational only; this is not a Gregorian date verdict. */
      gioiHan: [
        'Nguồn chữ không phải oracle chọn ngày; không xác nhận Nên/Kị toàn ngày',
        'Không thấy cặp trong bảng 60 KHÔNG có nghĩa an toàn: xem mệnh đề trước bảng',
        'Điều kiện Nạp âm về ngày táng không được tự mở sang việc khác',
        'Tu sơn / tu hướng khác khai sơn lập hướng mới; chưa có nguồn không gian đầy đủ để luận ngày',
        'Phương tu phải định Trung cung rồi kiểm năm, tháng, ngày; loại phương không tự cấp phép ngày cát/hung',
      ],
      bang60Cap: BANG_60_CAP_TUONG_CHU_Q33,
      menhDeTruocBang: MENH_DE_MO_BANG_TUONG_CHU_Q33,
      menhDeTuTao: MENH_DE_TU_TAO_Q33,
      menhDeTuPhuong: MENH_DE_TU_PHUONG_Q33,
      duocPhepKetLuanNgay: false as const,
    };
  }

  @Get('volumes/:volume')
  motQuyen(@Param('volume') raw: string): QuyenCongKhaiHiepKy {
    if (!/^(?:[1-9]|[12][0-9]|3[0-6])$/.test(raw)) {
      throw new BadRequestException('Quyển phải là số nguyên 1–36');
    }
    const quyen = HO_SO_36_QUYEN_HIEP_KY.find((item) => item.quyen === Number(raw));
    if (!quyen) throw new BadRequestException('Không có quyển tương ứng');
    return chuyenQuyen(quyen);
  }
}

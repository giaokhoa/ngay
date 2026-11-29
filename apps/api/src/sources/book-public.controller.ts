import { BadRequestException, Controller, Get, Param, Query } from '@nestjs/common';

import { DANH_MUC_73_DUNG_SU_Q11, kiemTraDanhMuc73Q11 } from './hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11, LOI_KET_CHUNG_HAN_Q11 } from './hiep-ky-q11-han-clause-ledger';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from './hiep-ky-q10-pho-chu';
import { layDauHieuNguPhapHanMucQ11 } from '../evaluation/q11-original-grammar-ledger';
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

  /** Q10 includes 30 凡 + final exception paragraph, not 31 verified evaluators. */
  @Get('volumes/10/original-clauses')
  nguyenVanHanQ10(@Query('maKhoan') maKhoan?: string) {
    const dieule = DIEU_LE_PHO_CHU_Q10.find((x) => x.ma === maKhoan);
    if (!dieule) throw new BadRequestException('Cần mã nguồn Q10:PHO_CHU_01..31');
    const goc = MUC_NGUON_PHO_CHU_Q10[dieule.so - 1];
    if (!goc || goc.ma !== dieule.ma) throw new Error('Nguồn Phô chú Q10 không khớp registry');
    const thieuBanViet = dieule.banDichViet === 'BI_LUOC_KHOAN';
    if (thieuBanViet && (dieule.so !== 23 || goc.trangThai !== 'BI_CHAN_NGUON')) {
      throw new Error('Q10 PC23 mất cổng ghi chú sai khác Việt-Hán');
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
        : ('DA_DINH_VI_CHUA_DU_ORACLE' as const),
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

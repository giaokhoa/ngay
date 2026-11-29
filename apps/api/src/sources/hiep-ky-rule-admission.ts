import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import { DANH_MUC_73_DUNG_SU_Q11, kiemTraDanhMuc73Q11 } from './hiep-ky-q11-73-sections';
import {
  HO_SO_MUC_DUNG_SU_LIEN_KET,
  MUC_DUNG_SU_LIEN_KET_Q10_Q11,
  kiemTraLienKetPhoChuCanonical,
} from './hiep-ky-q10-q11-canonical';
import { kiemTraCauTrucHiepKy, traNguonHiepKy } from './hiep-ky-registry';
import { MucNguonHiepKy } from './hiep-ky-section';
import {
  DIEU_LE_PHO_CHU_Q10,
  LIEN_THONG_DUNG_SU_Q10,
  MUC_NGUON_PHO_CHU_Q10,
  kiemTraMaTranPhoChuQ10,
} from './hiep-ky-q10-pho-chu';
import {
  DE_MUC_BIEN_NGUY_Q36,
  MUC_NGUON_BIEN_NGUY_01,
  kiemTraDanhMucBienNguyQ36,
  thamTraMenhDeTheoQ36,
} from './hiep-ky-q36-bien-nguy';

/**
 * Cổng NGHIÊN CỨU TRƯỚC KHI NẠP RULE: không sửa evaluator hiện hành.
 * Người tạo rule không thể coi "đã định vị" hoặc "đã đối chiếu chữ"
 * là đủ bằng chứng đưa một phép Phô chú vào production.
 */
export interface DeXuatQuyTacHiepKy {
  ma: string;
  maMucNguon: string;
  maMenhDe?: string;
  mucDich: 'NGHIEN_CUU' | 'KICH_HOAT';
}

export interface KetQuaThamDinhRule {
  duocKichHoat: boolean;
  lyDoChan: readonly string[];
}

export const CAC_MUC_CO_HO_SO_MAY = [
  ...MUC_NGUON_PHO_CHU_Q10,
  ...HO_SO_MUC_DUNG_SU_LIEN_KET,
  MUC_NGUON_BIEN_NGUY_01,
] as const satisfies readonly MucNguonHiepKy[];

export function thamDinhRuleHiepKy(deXuat: DeXuatQuyTacHiepKy): KetQuaThamDinhRule {
  const loi: string[] = [];

  if (!deXuat.ma.trim()) loi.push('Rule thiếu mã ổn định');
  const muc = CAC_MUC_CO_HO_SO_MAY.find((item) => item.ma === deXuat.maMucNguon);
  if (!muc) loi.push(`Chưa có hồ sơ mục nguồn ${deXuat.maMucNguon}`);

  if (muc?.trangThai === 'BI_CHAN_NGUON') {
    loi.push(`Mục ${muc.ma} đang bị chặn nguồn`);
  }
  if (deXuat.maMenhDe) {
    const ketQuaQ36 = thamTraMenhDeTheoQ36(deXuat.maMenhDe);
    if (ketQuaQ36.trangThai === 'BI_BAC_BO') {
      loi.push(`Mệnh đề bị Q36 bác: ${deXuat.maMenhDe} (${ketQuaQ36.nguon})`);
    }
  }

  if (deXuat.mucDich === 'KICH_HOAT') {
    if (muc?.vaiTro === 'BIEN_NGUY') {
      loi.push('Mục Biện ngụy dùng để phản biện, không thể làm nguồn duy nhất của rule chọn ngày');
    }
    if (muc && (muc.trangThai !== 'DA_TEST_ORACLE' || !muc.maOracleTests?.length)) {
      loi.push(`Mục ${muc.ma} chưa có oracle độc lập cho phép bật quy tắc`);
    }
    for (const nguon of muc?.thamChieu ?? []) {
      const check = traNguonHiepKy(nguon);
      if (!check.hopLe) loi.push(`Nguồn sai cấu trúc: ${check.loi.join('; ')}`);
      else if (!nguon.daXacMinh) loi.push(`Chưa xác minh source ref ở Q${nguon.quyen}`);
    }
  }

  return { duocKichHoat: deXuat.mucDich === 'KICH_HOAT' && loi.length === 0, lyDoChan: loi };
}

/** Chẩn đoán trạng thái, không trả score phần trăm "đã hoàn thành sách". */
export interface BaoCaoCauTrucHiepKy {
  soQuyen: number;
  soQuyenOracleMotPhan: number;
  soQuyenChuaImplement: number;
  soKhoanPhoChuDaDinhVi: number;
  soMucDungSuLienKetQ11: number;
  soMucDungSuNguonQ11: number;
  soLinkLienThongChoRuntime: number;
  soHeadingBienNguyDaDinhVi: number;
  loi: readonly string[];
}

export function lapBaoCaoCauTrucHiepKy(): BaoCaoCauTrucHiepKy {
  return {
    soQuyen: HAN_CORPUS_MANIFEST.length,
    soQuyenOracleMotPhan: HAN_CORPUS_MANIFEST.filter(
      (entry) => entry.trangThai === 'ORACLE_MOT_PHAN',
    ).length,
    soQuyenChuaImplement: HAN_CORPUS_MANIFEST.filter(
      (entry) => entry.trangThai === 'CHUA_IMPLEMENT',
    ).length,
    soKhoanPhoChuDaDinhVi: DIEU_LE_PHO_CHU_Q10.length,
    soMucDungSuLienKetQ11: MUC_DUNG_SU_LIEN_KET_Q10_Q11.length,
    soMucDungSuNguonQ11: DANH_MUC_73_DUNG_SU_Q11.length,
    soLinkLienThongChoRuntime: LIEN_THONG_DUNG_SU_Q10.filter((link) => link.choPhepRuntime).length,
    soHeadingBienNguyDaDinhVi: DE_MUC_BIEN_NGUY_Q36.length,
    loi: [
      ...kiemTraCauTrucHiepKy(),
      ...kiemTraMaTranPhoChuQ10(),
      ...kiemTraLienKetPhoChuCanonical(),
      ...kiemTraDanhMuc73Q11(),
      ...kiemTraDanhMucBienNguyQ36(),
    ],
  };
}

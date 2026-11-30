import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import {
  MENH_DE_MO_BANG_TUONG_CHU_Q33,
  kiemTraMenhDeMoBangQ33,
  traViDuMoBangQ33,
  type MenhDeMoBangQ33,
} from './hiep-ky-q33-opening-conditions';
import {
  BANG_60_CAP_TUONG_CHU_Q33,
  kiemTraBang60CapQ33,
  traCapTuongChuTrongBangQ33,
  type CapBangXungTuongChuQ33,
} from './hiep-ky-q33-60-tuong-chu-pairs';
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
  /** Optional source-table witness. Not enough to admit a day-selection rule. */
  capTuongChuQ33?: { namSinhCanChi: string; canChiDangXet: string };
  /** Q33 relation mentioned BEFORE the 60-row table; always source-only. */
  maMenhDeMoBangQ33?: string;
  mucDich: 'NGHIEN_CUU' | 'KICH_HOAT';
}

export interface KetQuaThamDinhRule {
  duocKichHoat: boolean;
  lyDoChan: readonly string[];
  /** Exact source row only when found; never an approval or Ji verdict. */
  dongNguonTuongChuQ33?: CapBangXungTuongChuQ33;
  /** Verified textual source, never independent Yi/Ji/day evidence. */
  menhDeMoBangQ33?: MenhDeMoBangQ33;
}

export const CAC_MUC_CO_HO_SO_MAY = [
  ...MUC_NGUON_PHO_CHU_Q10,
  ...HO_SO_MUC_DUNG_SU_LIEN_KET,
  MUC_NGUON_BIEN_NGUY_01,
] as const satisfies readonly MucNguonHiepKy[];

export function thamDinhRuleHiepKy(deXuat: DeXuatQuyTacHiepKy): KetQuaThamDinhRule {
  const loi: string[] = [];
  let dongNguonTuongChuQ33: CapBangXungTuongChuQ33 | undefined;
  let menhDeMoBangQ33: MenhDeMoBangQ33 | undefined;

  if (deXuat.maMenhDeMoBangQ33 !== undefined) {
    if (typeof deXuat.maMenhDeMoBangQ33 !== 'string') {
      loi.push('Mã mệnh đề Q33 trước bảng không phải văn bản');
    } else {
      const source = traViDuMoBangQ33(deXuat.maMenhDeMoBangQ33).menhDe;
      if (source === null) {
        loi.push('Mệnh đề Q33 trước bảng chưa có nguồn đã đọc: ' + deXuat.maMenhDeMoBangQ33);
      } else {
        menhDeMoBangQ33 = source;
        if (deXuat.mucDich === 'KICH_HOAT') {
          loi.push(
            'Q33 trước bảng chỉ có mệnh đề chữ Việt–Hán; chưa có oracle Q10/Q11 và ngoại lệ để phán ngày',
          );
        }
      }
    }
  }

  if (deXuat.capTuongChuQ33 !== undefined) {
    const cap: unknown = deXuat.capTuongChuQ33;
    if (
      !cap ||
      typeof cap !== 'object' ||
      Array.isArray(cap) ||
      Object.keys(cap).some((key) => !['namSinhCanChi', 'canChiDangXet'].includes(key)) ||
      typeof (cap as { namSinhCanChi?: unknown }).namSinhCanChi !== 'string' ||
      typeof (cap as { canChiDangXet?: unknown }).canChiDangXet !== 'string'
    ) {
      loi.push('Cặp bản mệnh Q33 không đúng cấu trúc nguồn');
    } else {
      const { namSinhCanChi, canChiDangXet } = cap as {
        namSinhCanChi: string;
        canChiDangXet: string;
      };
      const trace = traCapTuongChuTrongBangQ33(namSinhCanChi, canChiDangXet);
      if (trace.loai === 'CAN_CHI_KHONG_HOP_LE') {
        loi.push('Cặp bản mệnh Q33 không thuộc lục thập hoa giáp');
      } else if (trace.loai === 'KHONG_TIM_THAY_CAP_TRONG_BANG_Q33') {
        loi.push('Cặp tương chủ Q33 không có trong 60 dòng đã đọc; không tự suy từ Can Chi');
      } else {
        dongNguonTuongChuQ33 = trace.dong;
        if (deXuat.mucDich === 'KICH_HOAT') {
          loi.push(
            'Bảng Q33 đã đối chiếu cặp Việt–Hán; vẫn thiếu oracle Q10/Q11 và ngoại lệ Q33 để luận ngày',
          );
        }
      }
    }
  }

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

  return {
    duocKichHoat: deXuat.mucDich === 'KICH_HOAT' && loi.length === 0,
    lyDoChan: loi,
    ...(dongNguonTuongChuQ33 ? { dongNguonTuongChuQ33 } : {}),
    ...(menhDeMoBangQ33 ? { menhDeMoBangQ33 } : {}),
  };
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
  /** Q33 source-table coverage axes, never one blended percentage. */
  soCapTuongChuQ33DaDocViet: number;
  /** The same independent Han character pair located on the pinned folio. */
  soCapTuongChuQ33DaDoiChieuHan: number;
  /** Source comparisons still blocked (can be non-zero even with 60 Vietnamese rows). */
  soCapTuongChuQ33ChuaDoiChieuHan: number;
  /** Actual whole-day oracle admission, not a text-coverage count. */
  soCapTuongChuQ33DuocPhepKetLuanNgay: number;
  /** Q33 three contextual premises + one Hán/Viet scope discrepancy. */
  soMenhDeMoBangQ33DaDoiChieu: number;
  soMenhDeMoBangQ33DuocPhepKetLuanNgay: number;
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
    soCapTuongChuQ33DaDocViet: BANG_60_CAP_TUONG_CHU_Q33.length,
    soCapTuongChuQ33DaDoiChieuHan: BANG_60_CAP_TUONG_CHU_Q33.filter(
      (row) => row.doiChieuHan !== null && row.thamChieuHan?.daXacMinh === true,
    ).length,
    soCapTuongChuQ33ChuaDoiChieuHan: BANG_60_CAP_TUONG_CHU_Q33.filter(
      (row) => row.doiChieuHan === null || row.thamChieuHan?.daXacMinh !== true,
    ).length,
    soCapTuongChuQ33DuocPhepKetLuanNgay: BANG_60_CAP_TUONG_CHU_Q33.filter(
      (row) => row.duocPhepKetLuanNgay !== false,
    ).length,
    soMenhDeMoBangQ33DaDoiChieu: MENH_DE_MO_BANG_TUONG_CHU_Q33.length,
    soMenhDeMoBangQ33DuocPhepKetLuanNgay: MENH_DE_MO_BANG_TUONG_CHU_Q33.filter(
      (row) => row.duocPhepKetLuanNgay !== false,
    ).length,
    loi: [
      ...kiemTraCauTrucHiepKy(),
      ...kiemTraMaTranPhoChuQ10(),
      ...kiemTraLienKetPhoChuCanonical(),
      ...kiemTraDanhMuc73Q11(),
      ...kiemTraDanhMucBienNguyQ36(),
      ...kiemTraBang60CapQ33(),
      ...kiemTraMenhDeMoBangQ33(),
    ],
  };
}

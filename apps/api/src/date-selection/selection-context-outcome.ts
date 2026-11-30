import {
  BoiCanhTuyenTrach,
  HoSoNhuCauTuyenTrach,
  YeuCauBoiCanh,
  kiemTraBoiCanhTuyenTrach,
} from './selection-context';
import {
  KetQuaLuanHiepKy,
  ketQuaChuaDuCanCu,
  kiemTraKetQuaLuanHiepKyTruocCongBo,
} from './selection-outcome';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';

/**
 * D1.5 + D1.6 + D1.7 bridge for candidate-date context.
 * Input errors are not an astrology verdict; missing inputs are not a Kị.
 * The 31 original Q10 paragraphs lack independent complete day oracles.
 */
export type DanhGiaBoiCanhNgayHiepKy =
  | {
      loai: 'LOI_DAU_VAO';
      loiCauTruc: readonly string[];
    }
  | {
      loai: 'THIEU_DAU_VAO' | 'BI_CHAN_NGUON';
      thieuYeuCau: readonly YeuCauBoiCanh[];
      /** Independently validated canonical three-axis book result. */
      ketQua: KetQuaLuanHiepKy;
    };

function ngayIsoTonTai(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

function ruleRevisionHiepKy(): string {
  const q10 = HAN_CORPUS_MANIFEST.find((q) => q.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((q) => q.quyen === 11);
  if (!q10 || !q11 || !/^[0-9a-f]{64}$/.test(q10.sha256) || !/^[0-9a-f]{64}$/.test(q11.sha256)) {
    throw new Error('Thiếu manifest nguồn gốc Q10/Q11 đã ghim');
  }
  return 'Q10:' + q10.sha256 + ';Q11:' + q11.sha256;
}

/**
 * A reusable readiness boundary for searchCandidates(date, activity, context).
 * Does not call factors or Q10 evaluator; source-only and personal profiles
 * all remain explicitly undecided. No logic chooses a "good" day.
 */
export function danhGiaBoiCanhNgayHiepKy(
  maMucNguonQ11: string,
  ngayIso: string,
  hoSo: HoSoNhuCauTuyenTrach,
  boiCanh: BoiCanhTuyenTrach,
): DanhGiaBoiCanhNgayHiepKy {
  const kiemTra = kiemTraBoiCanhTuyenTrach(hoSo, boiCanh);
  const loiCauTruc = [...kiemTra.loiCauTruc];
  const coMuc = DANH_MUC_73_DUNG_SU_Q11.some((x) => x.maMucNguon === maMucNguonQ11);
  if (!coMuc) loiCauTruc.push('Mã Dụng sự không thuộc 73 mục Q11 canonical');
  const ngayHopLe = ngayIsoTonTai(ngayIso);
  if (!ngayHopLe) loiCauTruc.push('Ngày xét phải tồn tại và ở dạng YYYY-MM-DD');
  if (
    ngayHopLe &&
    boiCanh.khoang &&
    ngayIsoTonTai(boiCanh.khoang.tuNgay) &&
    ngayIsoTonTai(boiCanh.khoang.denNgay) &&
    (ngayIso < boiCanh.khoang.tuNgay || ngayIso > boiCanh.khoang.denNgay)
  ) {
    loiCauTruc.push('Ngày xét nằm ngoài khoảng tuyển trạch đã yêu cầu');
  }
  if (hoSo.luong === 'XEM_LICH') {
    loiCauTruc.push('Xem lịch không cần hồ sơ tuyển trạch theo một Dụng sự Q11');
  }
  if (loiCauTruc.length) return { loai: 'LOI_DAU_VAO', loiCauTruc };

  const thieuYeuCau = kiemTra.thieuYeuCau;
  const thieu = thieuYeuCau.length > 0;
  const ketQua = ketQuaChuaDuCanCu(
    maMucNguonQ11,
    ngayIso,
    ruleRevisionHiepKy(),
    thieu ? 'THIEU_NGU_CANH' : 'CHUA_KHOA_NGUON',
    thieuYeuCau,
    [
      'CONTEXT_PROFILE:' + hoSo.ma,
      'Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE',
      'Q11_CHUA_CO_CHUNG_NHAN_KET_LUAN_SAU_CÂN',
      hoSo.daDuNguonDeKetLuan
        ? 'PROFILE_DU_NGUON_KHAI_BAO_KHONG_THAY_ORACLE_Q10'
        : 'PROFILE_CHUA_DU_NGUON',
    ].join('; '),
  );
  const loiCongBo = kiemTraKetQuaLuanHiepKyTruocCongBo(ketQua);
  if (loiCongBo.length) {
    throw new Error('Cổng phát hành Hiệp Kỷ từ chối: ' + loiCongBo.join('; '));
  }
  return {
    loai: thieu ? 'THIEU_DAU_VAO' : 'BI_CHAN_NGUON',
    thieuYeuCau,
    ketQua,
  };
}

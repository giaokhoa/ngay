import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';

/**
 * Book-led expression algebra shared by ORIGINAL Q10 and Q11 sections.
 * This is a SOURCE PREDICATE engine, not a recommendation/day evaluator.
 * False means only "this one predicate is not matched" — NEVER "not Ji".
 */
export type BieuThucDieuKienNguon =
  | { loai: 'CAN_NGAY'; can: ThienCan }
  | { loai: 'CHI_NGAY'; chi: DiaChi }
  | { loai: 'TRUC'; truc: ThapNhiTruc }
  | { loai: 'YEU_TO'; ma: MaYeuTo }
  | { loai: 'VA'; cac: readonly BieuThucDieuKienNguon[] }
  | { loai: 'HOAC'; cac: readonly BieuThucDieuKienNguon[] }
  | { loai: 'CHUA_KHOA'; maDieuKienNguon: string };

export type KetQuaDieuKienNguon = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';

export interface BoiCanhDieuKienNguon {
  canChiNgay?: Readonly<CanChi>;
  trucNgay?: ThapNhiTruc;
  /** Includes verified FALSE only when an independent source table disproves the factor. */
  daKhoaYeuTo?: Readonly<Partial<Record<MaYeuTo, boolean>>>;
}

/** Three-valued strong Kleene logic; UNKNOWN cannot be cast to true. */
export function docBieuThucDieuKienNguon(
  expr: Readonly<BieuThucDieuKienNguon>,
  context: Readonly<BoiCanhDieuKienNguon>,
): KetQuaDieuKienNguon {
  switch (expr.loai) {
    case 'CAN_NGAY':
      return !context.canChiNgay
        ? 'CHUA_DU_CHUNG_CU'
        : context.canChiNgay.can === expr.can
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    case 'CHI_NGAY':
      return !context.canChiNgay
        ? 'CHUA_DU_CHUNG_CU'
        : context.canChiNgay.chi === expr.chi
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    case 'TRUC':
      return !context.trucNgay
        ? 'CHUA_DU_CHUNG_CU'
        : context.trucNgay === expr.truc
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    case 'YEU_TO': {
      const value = context.daKhoaYeuTo?.[expr.ma];
      return value === undefined
        ? 'CHUA_DU_CHUNG_CU'
        : value
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    }
    case 'CHUA_KHOA':
      if (!expr.maDieuKienNguon.trim()) {
        throw new Error('Biểu thức chưa khóa nguồn thiếu mã định danh');
      }
      return 'CHUA_DU_CHUNG_CU';
    case 'VA':
    case 'HOAC': {
      if (!expr.cac.length) throw new Error('Biểu thức nguồn không thể ghép tập rỗng');
      const values = expr.cac.map((child) => docBieuThucDieuKienNguon(child, context));
      if (expr.loai === 'VA') {
        if (values.includes('KHONG_KHOP_DIEU_KIEN')) return 'KHONG_KHOP_DIEU_KIEN';
        if (values.every((x) => x === 'KHOP_DIEU_KIEN')) return 'KHOP_DIEU_KIEN';
        return 'CHUA_DU_CHUNG_CU';
      }
      if (values.includes('KHOP_DIEU_KIEN')) return 'KHOP_DIEU_KIEN';
      if (values.every((x) => x === 'KHONG_KHOP_DIEU_KIEN')) return 'KHONG_KHOP_DIEU_KIEN';
      return 'CHUA_DU_CHUNG_CU';
    }
  }
}

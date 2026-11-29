import { MaYeuTo } from '../factors/domain/factor-code';

/**
 * Explicit source/algorithm blockers for ORIGINAL Q11 rules already coded
 * but not yet admitted as complete per-factor Q11 positive witnesses.
 *
 * This is NOT an exhaustive source-book coverage table: 35 Q11 headings
 * have no crosswalk and all Q10 balancing is separately unverified.
 */
export type MaChanNguonRuleQ11 =
  | 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA'
  | 'Q5_Q10_VO_LOC_THIEU_NGOAI_LE_NAM_THANG'
  | 'Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM'
  | 'Q12_PHUC_XA_HAI_XA_CHUA_GIAI_NGAY_TIE'
  | 'Q10_SOC_HUYEN_VONG_CHUA_ORACLE_PHA_NGAY';

export interface KhoanChanNguonPhepDocQ11 {
  maChan: MaChanNguonRuleQ11;
  yeuTo: MaYeuTo;
  /** Source location, not proof that this one factor applies to a given day. */
  quyenNguon: readonly number[];
  trangViet?: number;
  lyDo: string;
}

/**
 * Fixed, source-grounded reason identities. New source methods may only
 * remove a blocker after independent date/edge-case oracle testing.
 * Do NOT add a full-coverage flag by counting these entries.
 */
export const CAC_NGUON_RULE_Q11_CHUA_DU_PHEP_DOC: Readonly<
  Partial<Record<MaYeuTo, KhoanChanNguonPhepDocQ11>>
> = Object.freeze({
  [MaYeuTo.MAU_THUONG]: {
    maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
    yeuTo: MaYeuTo.MAU_THUONG,
    quyenNguon: [5],
    trangViet: 415,
    lyDo: 'Q5 母倉 / Việt trang 415 ghi sau Thổ vượng (土王後); code legacy thay bảng ngay khi dangThoVuong=true. Chưa khóa nghĩa ranh “sau” theo Q1.',
  },
  [MaYeuTo.VO_LOC]: {
    maChan: 'Q5_Q10_VO_LOC_THIEU_NGOAI_LE_NAM_THANG',
    yeuTo: MaYeuTo.VO_LOC,
    quyenNguon: [5, 10],
    trangViet: 455,
    lyDo: 'Q5 無禄 có 10 candidate; Q10 cho nhiều cách điền thực theo Đức, năm, tháng và trung khí. Chưa có oracle đầy đủ trên cùng ngữ cảnh ngày.',
  },
  [MaYeuTo.THUONG_SOC]: {
    maChan: 'Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM',
    yeuTo: MaYeuTo.THUONG_SOC,
    quyenNguon: [6],
    trangViet: 556,
    lyDo: 'Q6 上朔 phải lấy Can năm rồi mới suy Can Chi ngày; chưa có phép chứng minh Can năm + ngày từ một source bundle duy nhất.',
  },
  [MaYeuTo.PHUC_XA]: {
    maChan: 'Q12_PHUC_XA_HAI_XA_CHUA_GIAI_NGAY_TIE',
    yeuTo: MaYeuTo.PHUC_XA,
    quyenNguon: [10, 11, 12],
    trangViet: 870,
    lyDo: 'Q12 二社 yêu cầu Mậu gần Xuân/Thu phân, khác thuật toán Mậu thứ năm sau Lập; có năm hai Mậu cùng cách phân và sách chưa chốt tie-break.',
  },
  [MaYeuTo.SOC_HUYEN_VONG]: {
    maChan: 'Q10_SOC_HUYEN_VONG_CHUA_ORACLE_PHA_NGAY',
    yeuTo: MaYeuTo.SOC_HUYEN_VONG,
    quyenNguon: [10],
    trangViet: 829,
    lyDo: 'Q10 朔弦朢 dùng pha nhật-nguyệt theo ngày; chưa có oracle độc lập đủ bốn pha và ranh ngày để coi factor Q10 là điều kiện Q11 đã đọc.',
  },
});

export function layKhoanChanNguonPhepDocQ11(ma: MaYeuTo): KhoanChanNguonPhepDocQ11 | null {
  return CAC_NGUON_RULE_Q11_CHUA_DU_PHEP_DOC[ma] ?? null;
}

import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { NAM_DONG_DAU_NHAT_BIEU_Q32 } from './q32-first-five-hour-rows-source';
import { NAM_DONG_TIEP_NHAT_BIEU_Q32 } from './q32-next-five-hour-rows-source';
import { NAM_DONG_11_15_Q32 } from './q32-hours-11-15-source';
import { NAM_DONG_16_20_Q32 } from './q32-hours-16-20-source';
import { NAM_DONG_21_25_Q32 } from './q32-hours-21-25-source';
import { NAM_DONG_26_30_Q32 } from './q32-hours-26-30-source';
import { NAM_DONG_31_35_Q32 } from './q32-hours-31-35-source';
import { NAM_DONG_37_40_Q32 } from './q32-hours-37-40-source';
import { NAM_DONG_41_45_Q32 } from './q32-hours-41-45-source';
import { NAM_DONG_46_50_Q32 } from './q32-hours-46-50-source';
import { NAM_DONG_51_55_Q32 } from './q32-hours-51-55-source';
import { NAM_DONG_56_60_Q32 } from './q32-hours-56-60-source';
import { HAI_DONG_12_GIO_NGUON_Q32 } from './q32-two-hour-rows-original-proof';

/** Only the two *narrow* original facts: hour-god identity and 五不遇.
 * This testable coverage certificate DOES NOT grant a day/hour selection verdict. */
export interface DongPhuQ32 {
  ngay: Readonly<CanChi>;
  soOGio: number;
  duocKetLuanGio: false;
  duocKetLuanNgay: false;
}

export function lay60DongQ32PhuNguon(): readonly DongPhuQ32[] {
  const longRows = [
    ...NAM_DONG_DAU_NHAT_BIEU_Q32,
    ...NAM_DONG_TIEP_NHAT_BIEU_Q32,
    ...NAM_DONG_11_15_Q32,
    ...NAM_DONG_16_20_Q32,
    ...NAM_DONG_21_25_Q32,
    ...NAM_DONG_26_30_Q32,
    ...NAM_DONG_31_35_Q32,
    ...NAM_DONG_37_40_Q32,
    ...NAM_DONG_41_45_Q32,
    ...NAM_DONG_46_50_Q32,
    ...NAM_DONG_51_55_Q32,
    ...NAM_DONG_56_60_Q32,
  ];
  return [
    ...longRows.map((row) => ({
      ngay: row.canChiNgay,
      soOGio: row.oGio.length,
      duocKetLuanGio: false as const,
      duocKetLuanNgay: false as const,
    })),
    ...HAI_DONG_12_GIO_NGUON_Q32.map((row) => ({
      ngay: row.ngayCanChi,
      soOGio: row.oGio.length,
      duocKetLuanGio: row.duocKetLuanGio,
      duocKetLuanNgay: row.duocKetLuanNgay,
    })),
  ];
}

/** Cross-batch gate: checks all sixty actual sexagenary pairs and 720 cells,
 * including the separately attested Kỷ Hợi and Nhâm Tý rows exactly ONCE. */
export function kiemTraPhu60DongQ32(
  rows: readonly DongPhuQ32[] = lay60DongQ32PhuNguon(),
): readonly string[] {
  const failures: string[] = [];
  if (rows.length !== 60) failures.push('Q32 source chỉ được có 60 hàng duy nhất');
  const pairs = new Set<string>();
  let cells = 0;
  for (const row of rows) {
    const pair = `${row.ngay.can}:${row.ngay.chi}`;
    if (pairs.has(pair)) failures.push(`Q32 trùng hàng ${pair}`);
    pairs.add(pair);
    if (row.soOGio !== 12) failures.push(`Q32 ${pair} không đủ 12 giờ`);
    if (row.duocKetLuanGio !== false || row.duocKetLuanNgay !== false)
      failures.push(`Q32 ${pair} không được nâng nguồn hẹp thành kết luận`);
    cells += row.soOGio;
  }
  if (cells !== 720) failures.push('Q32 chưa đủ đúng 720 ô nguồn hẹp');
  for (let i = 0; i < 60; i++) {
    const expected = `${THIEN_CAN_THEO_THU_TU[i % 10]}:${DIA_CHI_THEO_THU_TU[i % 12]}`;
    if (!pairs.has(expected)) failures.push(`Q32 thiếu Can-Chi chuẩn ${expected}`);
  }
  return failures;
}

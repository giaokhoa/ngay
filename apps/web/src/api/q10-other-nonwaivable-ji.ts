/** Q10 original other special Ji, never an entire-day or all-subactivities veto. */
export interface VetChuyenKyKhacQ10Api {
  maMucNguonQ11: string;
  tenHan: string;
  nhanToKy: '歸忌' | '土符' | '地囊' | '往亡';
  ketQuaMenhDeQ11: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  trangVietQ10: 821 | 822 | 823;
  folioHanQ10: '62a..62b' | '63a' | '63b..64a';
  viecConHan: '補垣' | null;
  phamVi: 'KY_NGUON_CHUYEN_BIET_CHI_THEO_VIEC_CHUA_PHO_CHU';
  gapDucHopXaNguyenVanKy: true;
  duocPhepBoKy: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const SECTIONS_WITH_WANG_WANG = new Set([
  4, 5, 6, 9, 12, 19, 20, 21, 22, 23, 24, 27, 28, 29, 36, 64, 65, 66,
]);
const SECTIONS_WITH_EARTH_JI = new Set([
  40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71,
]);

/** Exact per-heading source factors, not generic "one bad day" inference. */
export function kiemTraKyChuyenBietBoSungQ10TheoViec(
  value: readonly VetChuyenKyKhacQ10Api[],
  maMucNguonQ11: string,
): boolean {
  if (!Array.isArray(value)) return false;
  const match = /^Q11:SECTION_(0[1-9]|[1-6][0-9]|7[0-3])$/.exec(maMucNguonQ11);
  if (!match) return false;
  const section = Number(match[1]);
  const original: readonly VetChuyenKyKhacQ10Api['nhanToKy'][] = [
    ...(section === 29 || section === 30 ? ['歸忌' as const] : []),
    ...(SECTIONS_WITH_EARTH_JI.has(section) ? ['土符' as const, '地囊' as const] : []),
    ...(SECTIONS_WITH_WANG_WANG.has(section) ? ['往亡' as const] : []),
  ];
  if (value.length !== original.length) return false;
  return original.every((factor, i) => {
    const v = value[i];
    const earth = factor === '土符' || factor === '地囊';
    const wang = factor === '往亡';
    return Boolean(
      v &&
      v.maMucNguonQ11 === maMucNguonQ11 &&
      typeof v.tenHan === 'string' &&
      v.tenHan.length > 0 &&
      v.nhanToKy === factor &&
      ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(v.ketQuaMenhDeQ11) &&
      v.trangVietQ10 === (earth ? 821 : 822) &&
      v.folioHanQ10 === (earth ? '62a..62b' : wang ? '63b..64a' : '63a') &&
      v.viecConHan === (section === 58 ? '補垣' : null) &&
      v.phamVi === 'KY_NGUON_CHUYEN_BIET_CHI_THEO_VIEC_CHUA_PHO_CHU' &&
      v.gapDucHopXaNguyenVanKy === true &&
      v.duocPhepBoKy === false &&
      v.duocPhepPhoChu === false &&
      v.duocKetLuanNgay === false,
    );
  });
}

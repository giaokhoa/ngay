import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  lapChungCuPhuChuCauPhucA2,
  type ChungCuPhuChuCauPhucA2,
} from './q11-section-02-marginal-proof';
import { lapManifest73MenhDeNguonA2, type ManifestQ11A2 } from './q11-a2-clause-manifest';
import {
  phuDinhToHopThienAnCuaMuc6Va12A2,
  phuDinhToHopNamYeuToMuc9A2,
  type ChungCuAmTinhToHopThienAnA2,
  type ChungCuAmTinhToHopNamYeuToMuc9A2,
} from './q11-a2-compound-necessary-negative';

/**
 * Single-entry, same-bundle A2 adapter for the existing book source kernel.
 *
 * This is the M4 INTEGRATION CONTRACT that an integrator may explicitly
 * connect to the shared reader after review. It does NOT modify the
 * production source bundle, readiness gate, Q10 evaluator or public API.
 * A caller must first build ONE independently checked Q10/Q11 source bundle;
 * A2 neither constructs calendar facts nor evaluates any final Yi/Ji.
 */
export interface ChungCuNguonQ11A2QuaKernelChung {
  maChungCu: 'A2_Q11_73_SOURCE_SUBSET';
  ngayDanSu: string;
  muiGio: string;
  soLanTinhYeuToNgay: 1;
  manifest73: Readonly<ManifestQ11A2>;
  phuChuCauPhucMuc02: Readonly<ChungCuPhuChuCauPhucA2>;
  toHopThienAnMuc06Muc12: readonly Readonly<ChungCuAmTinhToHopThienAnA2>[];
  toHopNamYeuToMuc09: Readonly<ChungCuAmTinhToHopNamYeuToMuc9A2>;
  khoNguon: 'MOT_TAC_PHAM_Q11_KHONG_MO_VERTICAL';
  ketQuaPhoChuQ10: 'CHUA_DU_CHUNG_CU';
  phamVi: 'CHI_CHUNG_CU_NGUON_DAY_BUNDLE_CHUNG_CHUA_QUYET_DINH_NGAY';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function lapChungCuA2TuKernelQ10Q11(
  bundle: Readonly<BoChungCuQ10Q11TheoNgay>,
): Readonly<ChungCuNguonQ11A2QuaKernelChung> {
  const manifest73 = lapManifest73MenhDeNguonA2(bundle);
  const phuChuCauPhucMuc02 = lapChungCuPhuChuCauPhucA2(bundle);
  const toHopThienAnMuc06Muc12 = phuDinhToHopThienAnCuaMuc6Va12A2(bundle);
  const toHopNamYeuToMuc09 = phuDinhToHopNamYeuToMuc9A2(bundle);
  const ngayDanSu = bundle.q10.ngay.ngayDanSu;
  const muiGio = bundle.q10.ngay.muiGio;
  if (
    bundle.soLanTinhYeuToNgay !== 1 ||
    manifest73.ngayDanSu !== ngayDanSu ||
    phuChuCauPhucMuc02.ngayDanSu !== ngayDanSu ||
    toHopNamYeuToMuc09.ngayDanSu !== ngayDanSu ||
    manifest73.muiGio !== muiGio ||
    phuChuCauPhucMuc02.muiGio !== muiGio ||
    toHopNamYeuToMuc09.muiGio !== muiGio ||
    toHopThienAnMuc06Muc12.length !== 2 ||
    toHopThienAnMuc06Muc12[0]?.maMucNguon !== 'Q11:SECTION_06' ||
    toHopThienAnMuc06Muc12[1]?.maMucNguon !== 'Q11:SECTION_12' ||
    toHopThienAnMuc06Muc12.some(
      (x) => x.ngayDanSu !== ngayDanSu || x.muiGio !== muiGio || x.duocKetLuanNgay,
    ) ||
    manifest73.soMuc !== 73 ||
    manifest73.soMucCoCrosswalk !== 38 ||
    manifest73.soMucChuaCrosswalk !== 35 ||
    manifest73.duocKetLuanNgay !== false ||
    manifest73.duocPhepPhoChu !== false ||
    phuChuCauPhucMuc02.trangThaiToanPhuChu !== 'CHUA_DU_CHUNG_CU' ||
    phuChuCauPhucMuc02.duocKetLuanNgay !== false ||
    phuChuCauPhucMuc02.duocPhepPhoChu !== false ||
    toHopNamYeuToMuc09.duocKetLuanNgay !== false ||
    toHopNamYeuToMuc09.duocPhepPhoChu !== false
  ) {
    throw new Error('A2 M4: thiếu một bộ chứng cứ 73 Q11 trên cùng ngày và cùng kernel');
  }
  return Object.freeze({
    maChungCu: 'A2_Q11_73_SOURCE_SUBSET' as const,
    ngayDanSu,
    muiGio,
    soLanTinhYeuToNgay: 1 as const,
    manifest73,
    phuChuCauPhucMuc02,
    toHopThienAnMuc06Muc12,
    toHopNamYeuToMuc09,
    khoNguon: 'MOT_TAC_PHAM_Q11_KHONG_MO_VERTICAL' as const,
    ketQuaPhoChuQ10: 'CHUA_DU_CHUNG_CU' as const,
    phamVi: 'CHI_CHUNG_CU_NGUON_DAY_BUNDLE_CHUNG_CHUA_QUYET_DINH_NGAY' as const,
    duocPhepPhoChu: false as const,
    duocKetLuanNgay: false as const,
  });
}
